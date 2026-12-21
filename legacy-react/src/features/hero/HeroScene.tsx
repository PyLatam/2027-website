import { useEffect, useRef, useState, type CSSProperties } from 'react';

import { cx } from '@/lib/cx';

import { HeroForeground } from './HeroForeground';
import { NIGHT_FRAGMENT_SHADER } from './nightShader';
import { PORTRAIT_QUERY, type PaintedScene, type SceneSet } from './scenes';
import { DAY_FRAGMENT_SHADER, VERTEX_SHADER } from './sceneShader';
import styles from './HeroScene.module.css';

/** Never draw more pixels than this per CSS pixel: the scene is soft anyway. */
const MAX_PIXEL_RATIO = 1.5;

/** Whether the screen is upright enough for the portrait variant, live. */
function usePortrait(enabled: boolean): boolean {
  const [portrait, setPortrait] = useState(
    () => enabled && window.matchMedia(PORTRAIT_QUERY).matches,
  );
  useEffect(() => {
    if (!enabled) return;
    const query = window.matchMedia(PORTRAIT_QUERY);
    const update = () => setPortrait(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [enabled]);
  return portrait;
}

/**
 * The painted beach behind the headline, brought to life by a shader.
 *
 * The plain element underneath is the scene: an `<img>` for a still, a
 * `<video>` for a loop. It is what reduced-motion visitors, browsers without
 * WebGL and the first paint all see. The canvas is laid exactly over it and
 * fades in once its first frame is drawn, so starting, failing or stopping the
 * animation never changes the picture.
 *
 * Phones held upright get the set's portrait variant when it has one; the
 * choice is made before the first render, so only one variant downloads.
 *
 * The video stays in the page (under the canvas) rather than off-screen:
 * browsers pause muted autoplay video they consider invisible.
 */
export function HeroScene({ set }: { set: SceneSet }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const portrait = usePortrait(set.portrait !== undefined);
  const scene = (portrait && set.portrait) || set.landscape;
  const video = scene.kind === 'night' ? scene.video : undefined;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = videoRef.current;
    if (el) el.play().catch(() => {});
    return startScene(canvas, scene, el);
  }, [scene]);

  const fit = { objectPosition: `${scene.focusX * 100}% 100%` } satisfies CSSProperties;
  const still = scene.kind === 'day' ? scene.image : scene.poster;

  return (
    <div className={styles.scene} aria-hidden="true">
      {video ? (
        <video
          key={video}
          ref={videoRef}
          className={styles.image}
          style={fit}
          src={video}
          poster={still}
          width={scene.width}
          height={scene.height}
          muted
          loop
          playsInline
          preload="auto"
        />
      ) : (
        <img
          key={still}
          className={styles.image}
          style={fit}
          src={still}
          alt=""
          width={scene.width}
          height={scene.height}
          decoding="async"
          fetchPriority="high"
        />
      )}
      {/* A new canvas per scene: a WebGL context cannot be re-initialised. */}
      <canvas key={still} ref={canvasRef} className={styles.canvas} />
      <div className={cx(styles.veil, set.tone === 'dark' && styles.veilDark)} />
      {set.foreground && <HeroForeground />}
    </div>
  );
}

/** Reads a duration token such as `7s` or `650ms` as seconds. */
function durationToken(el: Element, name: string): number {
  const raw = getComputedStyle(el).getPropertyValue(name).trim();
  const value = parseFloat(raw);
  return raw.endsWith('ms') ? value / 1000 : value;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error('createShader failed');
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'shader compile failed');
  }
  return shader;
}

type Source = HTMLImageElement | HTMLVideoElement;

/** Creates a texture on `unit`; WebGL 1 needs clamped edges for odd sizes. */
function texture(gl: WebGLRenderingContext, unit: number, source: Source, alpha = false) {
  const tex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const format = alpha ? gl.RGBA : gl.RGB;
  gl.texImage2D(gl.TEXTURE_2D, 0, format, format, gl.UNSIGNED_BYTE, source);
  return tex;
}

/** Resolves once the video has a frame to draw. */
function videoReady(video: HTMLVideoElement): Promise<HTMLVideoElement> {
  if (video.readyState >= 2) return Promise.resolve(video);
  return new Promise((resolve, reject) => {
    video.addEventListener('loadeddata', () => resolve(video), { once: true });
    video.addEventListener('error', reject, { once: true });
  });
}

/**
 * Runs the animation on `canvas` until the returned cleanup is called. It
 * renders only while the hero is on screen and the tab is visible; any WebGL
 * failure simply leaves the plain image or video showing.
 */
function startScene(
  canvas: HTMLCanvasElement,
  scene: PaintedScene,
  video: HTMLVideoElement | null,
): () => void {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
  if (!gl) return () => {};

  const life = { disposed: false };
  let frame = 0;
  let onScreen = true;
  const started = performance.now();
  const observers: { disconnect(): void }[] = [];

  const night = scene.kind === 'night';
  const periods = night
    ? [
        durationToken(canvas, '--duration-palm-sway'),
        durationToken(canvas, '--duration-cloud-cross'),
        durationToken(canvas, '--duration-star-twinkle'),
      ]
    : [
        durationToken(canvas, '--duration-palm-sway'),
        durationToken(canvas, '--duration-cloud-drift'),
        durationToken(canvas, '--duration-surf-wash'),
      ];

  const sources: Promise<Source>[] =
    scene.kind === 'night'
      ? [
          video ? videoReady(video) : loadImage(scene.poster),
          loadImage(scene.masks),
          loadImage(scene.light),
          ...(scene.clouds ? [loadImage(scene.clouds)] : []),
        ]
      : [loadImage(scene.image), loadImage(scene.masks)];

  Promise.all(sources)
    .then(([base, masks, light, clouds]) => {
      if (life.disposed || !base || !masks) return;

      const program = gl.createProgram();
      gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
      gl.attachShader(
        program,
        compile(
          gl,
          gl.FRAGMENT_SHADER,
          night ? NIGHT_FRAGMENT_SHADER : DAY_FRAGMENT_SHADER,
        ),
      );
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(program) ?? 'program link failed');
      }
      gl.useProgram(program);

      // One triangle that covers the whole viewport.
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );
      const position = gl.getAttribLocation(program, 'aPosition');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      const uniform = (name: string) => gl.getUniformLocation(program, name);
      const baseTexture = texture(gl, 0, base);
      texture(gl, 1, masks);
      gl.uniform1i(uniform('uScene'), 0);
      gl.uniform1i(uniform('uMasks'), 1);
      if (scene.kind === 'night' && light) {
        texture(gl, 2, light);
        if (clouds) {
          texture(gl, 3, clouds, true);
        } else {
          // No strip: one transparent pixel, so the sampler is still valid.
          gl.activeTexture(gl.TEXTURE3);
          gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            1,
            1,
            0,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            new Uint8Array(4),
          );
        }
        gl.uniform1i(uniform('uLight'), 2);
        gl.uniform1i(uniform('uClouds'), 3);
        gl.uniform3f(uniform('uMoon'), scene.moon.x, scene.moon.y, scene.moon.r);
        gl.uniform2f(uniform('uCloudBand'), scene.cloudBand.top, scene.cloudBand.height);
        gl.uniform1f(uniform('uCloudRepeat'), scene.cloudRepeat);
        gl.uniform1f(uniform('uRealism'), scene.realism);
        // No video: the shader moves the surf on the still itself.
        gl.uniform1f(uniform('uSurf'), video ? 0 : 1);
        gl.uniform1f(
          uniform('uSurfPeriod'),
          durationToken(canvas, '--duration-surf-wash'),
        );
      }
      gl.uniform2f(uniform('uImage'), scene.width, scene.height);
      gl.uniform1f(uniform('uFocusX'), scene.focusX);
      gl.uniform1f(uniform('uHorizon'), scene.horizon);
      gl.uniform3f(
        uniform('uPeriods'),
        periods[0] ?? 1,
        periods[1] ?? 1,
        periods[2] ?? 1,
      );
      const uView = uniform('uView');
      const uTime = uniform('uTime');

      const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
        canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
        canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uView, canvas.width, canvas.height);
      };

      const draw = () => {
        frame = 0;
        if (life.disposed || !onScreen || document.hidden) return;
        if (video && video.readyState >= 2) {
          // Push the current video frame into texture unit 0.
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, baseTexture);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
        }
        gl.uniform1f(uTime, (performance.now() - started) / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        canvas.dataset.ready = '';
        frame = requestAnimationFrame(draw);
      };
      const wake = () => {
        if (!frame) frame = requestAnimationFrame(draw);
      };

      const sizeObserver = new ResizeObserver(() => {
        resize();
        wake();
      });
      sizeObserver.observe(canvas);
      const viewObserver = new IntersectionObserver(([entry]) => {
        onScreen = entry?.isIntersecting ?? true;
        wake();
      });
      viewObserver.observe(canvas);
      document.addEventListener('visibilitychange', wake);
      observers.push(sizeObserver, viewObserver, {
        disconnect: () => document.removeEventListener('visibilitychange', wake),
      });

      resize();
      wake();
    })
    .catch(() => {
      // The plain image or video is already showing; nothing to recover.
    });

  return () => {
    life.disposed = true;
    cancelAnimationFrame(frame);
    observers.forEach((o) => o.disconnect());
  };
}
