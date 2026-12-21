/**
 * The hero scene's motion, as one WebGL fragment shader.
 *
 * The artwork is a single painted image, so nothing is cut out and moved: the
 * shader warps the picture in place, reading how far each pixel may move from
 * `masks.png` (see `scripts/hero-masks.py` for what each channel means):
 *
 *   R  palms and foliage sway in the wind, more at the crown than the trunk
 *   G  the open sea shimmers
 *   B  clouds slide along the horizon; the surf runs up and down the sand
 *
 * Amplitudes are in pixels of the source image, so the motion keeps its
 * proportions at every viewport. Periods come from the motion tokens.
 */

export const VERTEX_SHADER = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const DAY_FRAGMENT_SHADER = `
precision mediump float;

uniform sampler2D uScene;
uniform sampler2D uMasks;
uniform vec2 uView;      // drawing-buffer size, px
uniform vec2 uImage;     // source image size, px
uniform float uFocusX;   // horizontal crop anchor, 0 (left) to 1 (right)
uniform float uTime;     // seconds
uniform float uHorizon;  // horizon height, 0 (top) to 1 (bottom)
uniform vec3 uPeriods;   // palm sway, cloud drift, surf wash (s)

const float TAU = 6.2831853;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

// Peak displacements, in source-image pixels.
const float PALM_SWAY = 7.0;
const float PALM_FLUTTER = 2.2;
const float SEA_RIPPLE = 1.1;
const float CLOUD_DRIFT = 16.0;
const float SURF_RUN = 6.0;

void main() {
  // object-fit: cover, anchored at (focusX, bottom): the same fit as the
  // static <img> underneath, so the two line up exactly.
  vec2 frag = vec2(gl_FragCoord.x, uView.y - gl_FragCoord.y);
  float scale = max(uView.x / uImage.x, uView.y / uImage.y);
  vec2 drawn = uImage * scale;
  vec2 offset = vec2((uView.x - drawn.x) * uFocusX, uView.y - drawn.y);
  vec2 uv = (frag - offset) / drawn;

  vec3 m = texture2D(uMasks, uv).rgb;
  vec2 px = 1.0 / uImage;
  vec2 d = vec2(0.0);

  // Wind: one slow push shared by every palm (the wind comes from one side),
  // plus a faster flutter that travels up each frond.
  float side = step(0.5, uv.x);
  float push = sin(TAU * uTime / uPeriods.x + side * 0.6);
  float gust = 0.5 + 0.5 * sin(TAU * uTime / (uPeriods.x * 3.1));
  float flutter = sin(TAU * uTime / (uPeriods.x * 0.23) + uv.y * 38.0 + uv.x * 21.0);
  d.x += m.r * (PALM_SWAY * push * (0.6 + 0.4 * gust) + PALM_FLUTTER * flutter);
  d.y += m.r * PALM_FLUTTER * 0.5 * cos(TAU * uTime / (uPeriods.x * 0.31) + uv.x * 30.0);

  // Sea: two crossing ripples, small enough to read as light on the water.
  d.x += m.g * SEA_RIPPLE * sin(uv.y * 420.0 + uTime * 1.7);
  d.y += m.g * SEA_RIPPLE * 0.7 * sin(uv.x * 140.0 + uv.y * 260.0 - uTime * 1.2);

  // Above the horizon B is cloud: a slow sideways slide. Below it B is surf:
  // the foam runs up the sand and back, the swell travelling along the shore.
  if (uv.y < uHorizon) {
    d.x += m.b * CLOUD_DRIFT * sin(TAU * uTime / uPeriods.y);
  } else {
    float run = sin(TAU * uTime / uPeriods.z - uv.x * 3.5);
    d.y -= m.b * SURF_RUN * run;
    d.x += m.b * SURF_RUN * 0.4 * run;
  }

  vec2 sampleAt = clamp(uv - d * px, px * 0.5, 1.0 - px * 0.5);
  vec3 colour = texture2D(uScene, sampleAt).rgb;

  // Sun glints: sparse, brief highlights on the open sea, each in its own
  // random cell and on its own clock (a sine grid reads as a dot pattern).
  vec2 cell = floor(uv * uImage / vec2(6.0, 3.0));
  float h = hash(cell);
  float glint = smoothstep(0.9, 1.0, 0.5 + 0.5 * sin(uTime * (1.0 + 2.5 * h) + h * 6.2831853));
  colour += m.g * glint * step(0.7, h) * 0.22;

  gl_FragColor = vec4(colour, 1.0);
}
`;
