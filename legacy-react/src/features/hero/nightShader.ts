/**
 * The night scene's light and motion, as one WebGL fragment shader drawn over
 * the video loop (the loop already carries the breaking waves).
 *
 * Inputs, all built by `scripts/hero-night-masks.py`:
 *
 *   uScene   the current video frame
 *   uMasks   R foliage sway · G point lights (stars, windows) · B moon path
 *   uLight   R foreground occluder (palms, resort) · G bloom around lights ·
 *            B window reflections, or (uSurf = 1) the surf's weight
 *   uClouds  the cloud strip, RGBA, wrapping horizontally
 *
 * With a video the waves are filmed; with a still (uSurf = 1) the shader runs
 * the foam up and down the sand itself, as the day scene does.
 *
 * uRealism scales the photographic light: 1 for painted artwork (halo,
 * bloom, glints, vignette); 0 for flat poster artwork, where glow would
 * clash with the hard shapes and the moon's path instead wobbles sideways
 * as a band of gold dashes, the way a screen print would show it.
 *
 * What it adds, back to front: palms swaying in the wind; clouds crossing the
 * sky, billowing as they go, behind the palms and lit silver near the moon; a
 * moon halo that dims when a cloud covers it; gently twinkling stars; a
 * steady glow around every light; the odd glint on the moon's path.
 *
 * Restraint is the point: lights that pulse or swell read as a heat-haze
 * mirage, not as a night by the sea. Only the stars and the glints change
 * brightness, and only a little.
 */

export const NIGHT_FRAGMENT_SHADER = `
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
