/**
 * The hero's painted scene, brought to life by a shader. A port of
 * legacy-react/src/features/hero/HeroScene.tsx (`startScene`) for the night
 * scenes, which is what the live backdrop, `poster`, is; the shaders below are
 * nightShader.ts and sceneShader.ts verbatim (`landing.test_hero` checks them).
 *
 * `landing/hero_scene.html` renders the still, the canvas over it, and the
 * scene's numbers in `data-scene`. This script:
 *
 * - keeps the still's crop on the variant the <picture> shows (React chooses
 *   it in the browser and writes the crop inline; the server cannot know the
 *   screen, so it writes the landscape crop);
 * - draws the shader on the canvas, which fades in once its first frame is
 *   drawn, so starting, failing or stopping never changes the picture;
 * - renders only while the hero is on screen and the tab is visible;
 * - starts over on a fresh canvas when the screen turns between landscape and
 *   portrait (a WebGL context cannot be re-initialised).
 *
 * Reduced motion, no WebGL or any failure simply leaves the still showing.
 */
(() => {
  'use strict';

  /** Never draw more pixels than this per CSS pixel: the scene is soft anyway. */
  const MAX_PIXEL_RATIO = 1.5;

  const VERTEX_SHADER = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

  const NIGHT_FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform sampler2D uScene;
uniform sampler2D uMasks;
uniform sampler2D uLight;
uniform sampler2D uClouds;
uniform vec2 uView;       // drawing-buffer size, px
uniform vec2 uImage;      // source size, px
uniform float uFocusX;    // horizontal crop anchor, 0 (left) to 1 (right)
uniform float uTime;      // seconds
uniform float uHorizon;   // 0 (top) to 1 (bottom)
uniform vec3 uMoon;       // centre x, y (0-1) and radius (fraction of height)
uniform vec2 uCloudBand;  // top and height of the cloud strip (0-1)
uniform vec3 uPeriods;    // palm sway, cloud crossing, star twinkle (s)
uniform float uSurf;      // 1: a still, move the surf; 0: a video, it moves
uniform float uSurfPeriod; // surf running up the sand (s)
uniform float uCloudRepeat; // strip widths across the image (1 = one)
uniform float uRealism;   // 1 painted (glow, glints), 0 flat poster

const float TAU = 6.2831853;
const vec3 MOONLIGHT = vec3(1.0, 0.88, 0.66);
const vec3 LAMPLIGHT = vec3(1.0, 0.74, 0.42);

// 0 on the moon's disc, 1 outside it: the rings sit around the moon.
float outsideDisc(float dist) {
  return smoothstep(0.98, 1.02, dist);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

// The cloud layer at a point of the image: it slides one full width per
// crossing period, wobbles with slow noise so the shapes billow, and swells
// gently upwards from its base so the clouds seem to grow and settle.
vec4 cloudAt(vec2 uv) {
  if (uCloudBand.y <= 0.0) return vec4(0.0);  // a scene without clouds
  float y = (uv.y - uCloudBand.x) / uCloudBand.y;
  if (uv.y >= uHorizon || y < -0.25 || y > 1.0) return vec4(0.0);
  float slide = uTime / uPeriods.y;
  vec2 q = vec2(uv.x * 5.0 - slide * 9.0, y * 2.5 + uTime * 0.02);
  float swell = 1.0 + 0.07 * sin(TAU * uTime / (uPeriods.y * 0.21) + uv.x * 4.0);
  y = 1.0 - (1.0 - y) / swell;
  // Painted clouds billow freely; flat ones keep their hard outline and
  // only breathe a little.
  float wobble = 0.25 + 0.75 * uRealism;
  y += (noise(q * 1.7 + 11.0) - 0.5) * 0.10 * wobble;
  float x = fract(uv.x * uCloudRepeat - slide + (noise(q) - 0.5) * 0.010 * wobble);
  if (y < 0.0 || y > 1.0) return vec4(0.0);
  return texture2D(uClouds, vec2(x, y));
}

void main() {
  vec2 frag = vec2(gl_FragCoord.x, uView.y - gl_FragCoord.y);
  float scale = max(uView.x / uImage.x, uView.y / uImage.y);
  vec2 drawn = uImage * scale;
  vec2 offset = vec2((uView.x - drawn.x) * uFocusX, uView.y - drawn.y);
  vec2 uv = (frag - offset) / drawn;
  vec2 px = 1.0 / uImage;

  // --- wind in the palms ------------------------------------------------
  vec3 m = texture2D(uMasks, uv).rgb;
  float side = step(0.5, uv.x);
  float push = sin(TAU * uTime / uPeriods.x + side * 0.6);
  float gust = 0.5 + 0.5 * sin(TAU * uTime / (uPeriods.x * 3.1));
  float flutter = sin(TAU * uTime / (uPeriods.x * 0.23) + uv.y * 38.0 + uv.x * 21.0);
  vec2 d = vec2(m.r * (6.0 * push * (0.6 + 0.4 * gust) + 2.0 * flutter),
                m.r * cos(TAU * uTime / (uPeriods.x * 0.31) + uv.x * 30.0));
  // Flat artwork: the moon's path of gold dashes wobbles sideways.
  float flatArt = 1.0 - uRealism;
  d.x += m.b * flatArt * 4.0 * sin(TAU * uTime / (uPeriods.z * 0.9) + uv.y * 260.0);

  // Surf, for a still: the foam runs up the sand and back, the swell
  // travelling along the shore.
  if (uSurf > 0.5) {
    float surf = texture2D(uLight, uv).b;
    float run = sin(TAU * uTime / uSurfPeriod - uv.x * 3.5);
    d.y -= surf * 6.0 * run;
    d.x += surf * 2.4 * run;
  }
  vec2 at = clamp(uv - d * px, px * 0.5, 1.0 - px * 0.5);

  vec3 colour = texture2D(uScene, at).rgb;
  vec3 light = texture2D(uLight, at).rgb;
  vec3 mm = texture2D(uMasks, at).rgb;
  float open = 1.0 - light.r;  // 0 where a palm or building stands in front

  // --- moon -------------------------------------------------------------
  vec2 toMoon = (uv - uMoon.xy) * uImage / (uMoon.z * uImage.y);
  float moonDist = length(toMoon);                   // in moon radii
  float cover = cloudAt(uMoon.xy).a;                 // how hidden the moon is

  // --- twinkle: stars only, gently, each on its own phase -----------------
  // Windows on the far shore share the mask but sit at the horizon; real
  // windows do not flicker, so the effect stops well above them.
  float h = hash(floor(uv * uImage / 5.0));
  float tw = 0.5 + 0.5 * sin(TAU * uTime / (uPeriods.z * (0.7 + 0.8 * h)) + h * TAU);
  float highSky = 1.0 - smoothstep(uHorizon - 0.16, uHorizon - 0.09, uv.y);
  colour *= 1.0 + mm.g * highSky * (tw - 0.5) * 0.45;

  // --- flat art: every window glows ----------------------------------------
  // Always on and steady: each little window radiates a short warm halo into
  // the dark around it, like a lit window seen across the water at night.
  // Nothing flashes or pulses.
  if (flatArt > 0.0) {
    float win = mm.g * (1.0 - highSky);
    vec3 radiance = LAMPLIGHT * light.g * 0.85 * flatArt;
    colour = 1.0 - (1.0 - colour) * (1.0 - radiance);
    colour = mix(colour, vec3(1.0, 0.95, 0.8), win * 0.35 * flatArt);
  }

  // --- clouds -------------------------------------------------------------
  vec4 cloud = cloudAt(uv);
  if (cloud.a > 0.0) {
    // Silver lining: the side of a cloud near the moon catches its light,
    // most at the cloud's thin edges.
    float near = exp(-max(moonDist - 1.0, 0.0) * 0.35);
    float rim = 1.0 - smoothstep(0.25, 0.9, cloud.a);
    // (Flat clouds carry their gold rim in the drawing itself.)
    vec3 lit = mix(cloud.rgb, cloud.rgb * 0.82 + MOONLIGHT * near * (0.25 + 0.75 * rim) * 0.55, uRealism);
    colour = mix(colour, lit, cloud.a * open);
  }

  // --- flat art: two hard-edged halo rings, as a screen print shows a glow --
  float ring1 = 1.0 - smoothstep(1.32, 1.36, moonDist);
  float ring2 = 1.0 - smoothstep(1.72, 1.76, moonDist);
  colour = mix(colour, MOONLIGHT, (ring1 * 0.07 + ring2 * 0.05) * outsideDisc(moonDist) * open * flatArt);

  // --- moon halo, dimmed by passing cloud ---------------------------------
  // Only outside the disc: adding light on the disc itself burns out the
  // craters. A tight corona plus a wide, faint scatter, like a real moon.
  float outside = smoothstep(0.95, 1.15, moonDist);
  float halo = exp(-max(moonDist - 1.0, 0.0) * 2.2) * 0.16
             + exp(-max(moonDist - 1.0, 0.0) * 0.28) * 0.06;
  colour += MOONLIGHT * halo * outside * (1.0 - 0.75 * cover) * open * uRealism;

  // --- the resort's lights -------------------------------------------------
  // Bloom: a tight, hot glow around each window and a faint lift of the sky
  // above the resort. Screen-blended, so bright cores saturate softly
  // instead of clipping into flat yellow blocks.
  vec3 glow = LAMPLIGHT * light.g * 0.42 * uRealism;
  colour = 1.0 - (1.0 - colour) * (1.0 - glow);

  // Reflections: each window's streak on the water, rippled sideways by the
  // swell and broken into bands that drift down it. The streak itself stays
  // put and its overall brightness never pulses; only the water moves.
  float waveY = uv.y * uImage.y;
  float ripple = (sin(waveY * 0.55 + uTime * 1.1) + 0.6 * sin(waveY * 1.3 - uTime * 1.7)) * 1.6;
  float streak = texture2D(uLight, at + vec2(ripple * px.x, 0.0)).b * (1.0 - uSurf);
  float bands = 0.6 + 0.4 * sin(waveY * 0.9 - uTime * 0.9);
  colour += LAMPLIGHT * streak * bands * 0.3;

  // --- sparkles on the moon's path ----------------------------------------
  // Each cell may hold one soft, round glint (wider than tall, as light on
  // water is) that flashes briefly on its own clock.
  vec2 grid = uv * uImage / vec2(7.0, 3.0);
  vec2 cell = floor(grid);
  float hs = hash(cell);
  vec2 inCell = fract(grid) - 0.5 - (vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5) * 0.5;
  float spot = 1.0 - smoothstep(0.0, 0.32, length(inCell * vec2(1.0, 1.6)));
  float flash = smoothstep(0.75, 1.0, 0.5 + 0.5 * sin(uTime * (0.5 + 0.9 * hs) + hs * TAU));
  float glint = spot * flash * step(0.82, hs);
  colour += MOONLIGHT * mm.b * glint * 0.22 * (1.0 - 0.7 * cover) * uRealism;
  colour = mix(colour, colour * 0.82, mm.b * cover * 0.6);

  // --- a shooting star, now and then ---------------------------------------
  // One short streak every few twinkle periods, somewhere in the upper sky,
  // gone in under a second; behind the palms, never below the horizon.
  float every = uPeriods.z * 4.3;
  float k = floor(uTime / every);
  float life = fract(uTime / every) / 0.06;  // 0 → 1 over the first 6%
  if (life < 1.0 && uv.y < uHorizon - 0.05) {
    vec2 P = uv * uImage;
    float dirX = hash(vec2(k, 3.0)) > 0.5 ? 1.0 : -1.0;
    vec2 dir = normalize(vec2(dirX, 0.38));
    vec2 start = vec2(0.25 + 0.5 * hash(vec2(k, 1.0)), 0.06 + 0.16 * hash(vec2(k, 2.0))) * uImage;
    vec2 head = start + dir * uImage.y * 0.28 * life;
    float along = dot(head - P, dir);                    // behind the head
    float across = abs(dot(head - P, vec2(-dir.y, dir.x)));
    float tail = uImage.y * 0.09;
    float trail = step(0.0, along) * (1.0 - smoothstep(0.0, tail, along));
    float line = 1.0 - smoothstep(0.6, 1.6, across);
    float fade = sin(3.14159 * life);
    colour = mix(colour, vec3(1.0, 0.97, 0.9), trail * line * fade * open);
  }

  // --- a gentle vignette keeps the eye in the middle ------------------------
  vec2 v = (frag / uView - 0.5) * vec2(1.0, 1.25);
  colour *= 1.0 - 0.22 * uRealism * dot(v, v);

  gl_FragColor = vec4(colour, 1.0);
}
`;

  /**
   * Reads a duration token such as `7s` or `650ms` as seconds. A missing token
   * throws, which leaves the still showing: a made-up period would race.
   */
  function durationToken(el, name) {
    const raw = getComputedStyle(el).getPropertyValue(name).trim();
    const value = parseFloat(raw);
    if (!(value > 0)) throw new Error(`missing duration token ${name}`);
    return raw.endsWith('ms') ? value / 1000 : value;
  }

  /**
   * Resolves once the stylesheets are in. Safari runs deferred scripts without
   * waiting for them, so before `load` the duration tokens may still be empty.
   */
  const pageLoaded = new Promise((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', () => resolve(), { once: true });
  });

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  function compile(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('createShader failed');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || 'shader compile failed');
    }
    return shader;
  }

  /** Creates a texture on `unit`; WebGL 1 needs clamped edges for odd sizes. */
  function texture(gl, unit, source, alpha = false) {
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

  /**
   * Runs the animation on `canvas` until the returned cleanup is called. The
   * scene is a still (no video), so the shader moves the surf itself.
   */
  function startScene(canvas, scene) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
    if (!gl) return () => {};

    const life = { disposed: false };
    let frame = 0;
    let onScreen = true;
    const started = performance.now();
    const observers = [];

    const sources = [
      loadImage(scene.poster),
      loadImage(scene.masks),
      loadImage(scene.light),
      ...(scene.clouds ? [loadImage(scene.clouds)] : []),
    ];

    Promise.all([pageLoaded, ...sources])
      .then(([, base, masks, light, clouds]) => {
        if (life.disposed || !base || !masks) return;

        const periods = [
          durationToken(canvas, '--duration-palm-sway'),
          durationToken(canvas, '--duration-cloud-cross'),
          durationToken(canvas, '--duration-star-twinkle'),
        ];

        const program = gl.createProgram();
        gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
        gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, NIGHT_FRAGMENT_SHADER));
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          throw new Error(gl.getProgramInfoLog(program) || 'program link failed');
        }
        gl.useProgram(program);

        // One triangle that covers the whole viewport.
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const position = gl.getAttribLocation(program, 'aPosition');
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

        const uniform = (name) => gl.getUniformLocation(program, name);
        texture(gl, 0, base);
        texture(gl, 1, masks);
        gl.uniform1i(uniform('uScene'), 0);
        gl.uniform1i(uniform('uMasks'), 1);
        texture(gl, 2, light);
        if (clouds) {
          texture(gl, 3, clouds, true);
        } else {
          // No strip: one transparent pixel, so the sampler is still valid.
          gl.activeTexture(gl.TEXTURE3);
          gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
        }
        gl.uniform1i(uniform('uLight'), 2);
        gl.uniform1i(uniform('uClouds'), 3);
        gl.uniform3f(uniform('uMoon'), scene.moon[0], scene.moon[1], scene.moon[2]);
        gl.uniform2f(uniform('uCloudBand'), scene.cloud_band[0], scene.cloud_band[1]);
        gl.uniform1f(uniform('uCloudRepeat'), scene.cloud_repeat);
        gl.uniform1f(uniform('uRealism'), scene.realism);
        // No video: the shader moves the surf on the still itself.
        gl.uniform1f(uniform('uSurf'), 1);
        gl.uniform1f(uniform('uSurfPeriod'), durationToken(canvas, '--duration-surf-wash'));
        gl.uniform2f(uniform('uImage'), scene.width, scene.height);
        gl.uniform1f(uniform('uFocusX'), scene.focus_x);
        gl.uniform1f(uniform('uHorizon'), scene.horizon);
        gl.uniform3f(uniform('uPeriods'), periods[0], periods[1], periods[2]);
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
          onScreen = entry ? entry.isIntersecting : true;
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
        // The still is already showing; nothing to recover.
      });

    return () => {
      life.disposed = true;
      cancelAnimationFrame(frame);
      observers.forEach((o) => o.disconnect());
    };
  }

  function mount(root) {
    const config = JSON.parse(root.dataset.scene);
    const image = root.querySelector('.hero-scene-image');
    const portraitQuery = config.portrait ? window.matchMedia(config.portraitQuery) : null;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stop = () => {};

    const show = () => {
      const scene = (portraitQuery && portraitQuery.matches && config.portrait) || config.landscape;
      image.style.objectPosition = `${scene.focus_x * 100}% 100%`;
      if (reduced) return;
      stop();
      const old = root.querySelector('.hero-scene-canvas');
      const canvas = old.cloneNode(false);
      delete canvas.dataset.ready;
      old.replaceWith(canvas);
      stop = startScene(canvas, scene);
    };

    show();
    if (portraitQuery) portraitQuery.addEventListener('change', show);
  }

  document.querySelectorAll('.hero-scene[data-scene]').forEach(mount);
})();
