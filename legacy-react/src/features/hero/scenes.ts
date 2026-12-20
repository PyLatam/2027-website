import dayMasks from '@/assets/hero/day/masks.png';
import dayImage from '@/assets/hero/day/scene.webp';
import nightClouds from '@/assets/hero/night/clouds.png';
import nightLight from '@/assets/hero/night/light.png';
import nightVideo from '@/assets/hero/night/loop.mp4';
import nightMasks from '@/assets/hero/night/masks.png';
import nightPoster from '@/assets/hero/night/poster.webp';
import portraitLight from '@/assets/hero/night-portrait/light.png';
import portraitMasks from '@/assets/hero/night-portrait/masks.png';
import portraitPoster from '@/assets/hero/night-portrait/poster.webp';
import posterPortraitLight from '@/assets/hero/poster-portrait/light.png';
import posterPortraitMasks from '@/assets/hero/poster-portrait/masks.png';
import posterPortraitImage from '@/assets/hero/poster-portrait/poster.webp';
import posterClouds from '@/assets/hero/poster/clouds.png';
import posterLight from '@/assets/hero/poster/light.png';
import posterMasks from '@/assets/hero/poster/masks.png';
import posterImage from '@/assets/hero/poster/poster.webp';

/**
 * The hero backdrops we have built, and the one switch that picks between
 * them. Nothing is deleted when the committee changes its mind: every scene
 * stays one edit away. Vite emits the files of every scene listed, but a
 * visitor's browser only downloads the one it shows.
 *
 *   'svg'    the original hand-built vector scene (`HeroDecor`): generated
 *            palms, ribbon waves, circuit traces.
 *   'day'    painted daytime beach, animated by `sceneShader.ts`.
 *   'night'  painted moonlit beach: a video loop of the waves, with the
 *            palms, clouds, moon, stars and lights added by `nightShader.ts`.
 *            Phones held upright get their own vertical painting.
 *   'poster' the same night as a flat, screen-print style poster: hard
 *            shapes and a short palette, which hides the tell-tale look of
 *            generated art; the designer's fronds stand in the foreground.
 *
 * Every number below is printed by the script that built the scene's files:
 * `scripts/hero-masks.py` (day) or `scripts/hero-night-masks.py` (night).
 * Re-run it and copy them again whenever the artwork changes.
 */
export type SceneName = 'svg' | keyof typeof SCENES;

/** ← The switch. */
export const ACTIVE_SCENE: SceneName = 'poster';

interface SceneBase {
  width: number;
  height: number;
  /** Horizon height, 0 (top) to 1 (bottom). */
  horizon: number;
  /**
   * Which part of the picture survives when a narrow screen crops it:
   * 0 keeps the left edge, 1 the right, 0.5 the middle.
   */
  focusX: number;
}

export interface DayScene extends SceneBase {
  kind: 'day';
  image: string;
  masks: string;
}

export interface NightScene extends SceneBase {
  kind: 'night';
  /** The still: first paint, reduced motion, no WebGL, and the base when
      there is no video. */
  poster: string;
  /** The wave loop. Without one, the shader moves the surf on the still. */
  video?: string;
  masks: string;
  light: string;
  /** The cloud strip; a scene without one has no clouds. */
  clouds?: string;
  /** Moon centre (0–1 of width and height) and radius (fraction of height). */
  moon: { x: number; y: number; r: number };
  /** Where the cloud strip sits: top and height, fractions of the height. */
  cloudBand: { top: number; height: number };
  /** How many strip widths span the picture; below 1 the clouds keep their
      size on a narrower picture. */
  cloudRepeat: number;
  /** 1 for painted artwork (halo, bloom, glints); 0 for flat poster art. */
  realism: number;
}

export type PaintedScene = DayScene | NightScene;

/** A scene, and optionally the variant drawn for phones held upright. */
export interface SceneSet {
  /** `light` type over a bright scene, or `dark` over a night one. */
  tone: 'light' | 'dark';
  landscape: PaintedScene;
  portrait?: PaintedScene;
  /** Stand the designer's fronds in the bottom corners (`HeroForeground`). */
  foreground?: boolean;
}

/** Screens at least this much taller than wide get the portrait variant. */
export const PORTRAIT_QUERY = '(max-aspect-ratio: 4/5)';

const nightLandscape: NightScene = {
  kind: 'night',
  poster: nightPoster,
  video: nightVideo,
  masks: nightMasks,
  light: nightLight,
  clouds: nightClouds,
  width: 1536,
  height: 1024,
  horizon: 0.5557,
  // Keep the moon and its path in frame when a tablet crops the sides.
  focusX: 0.2,
  moon: { x: 0.2426, y: 0.4794, r: 0.0449 },
  cloudBand: { top: 0.4326, height: 0.1123 },
  cloudRepeat: 1,
  realism: 1,
};

const nightPortrait: NightScene = {
  kind: 'night',
  poster: portraitPoster,
  masks: portraitMasks,
  light: portraitLight,
  // The landscape strip at its own scale: 941 of its 1536 px span the width,
  // and its 115 px height sits just on the horizon.
  clouds: nightClouds,
  width: 941,
  height: 1672,
  horizon: 0.6023,
  focusX: 0.5,
  moon: { x: 0.7691, y: 0.1205, r: 0.0212 },
  cloudBand: { top: 0.532, height: 0.0688 },
  cloudRepeat: 0.6126,
  realism: 1,
};

// Flat poster art: no video (the shader moves the surf), flat clouds with a
// gold rim drawn in, no glow.
const posterLandscape: NightScene = {
  kind: 'night',
  poster: posterImage,
  masks: posterMasks,
  light: posterLight,
  clouds: posterClouds,
  width: 1536,
  height: 1024,
  horizon: 0.6523,
  focusX: 0.3,
  moon: { x: 0.1281, y: 0.5609, r: 0.0605 },
  cloudBand: { top: 0.457, height: 0.0703 },
  cloudRepeat: 1,
  realism: 0,
};

const posterPortrait: NightScene = {
  kind: 'night',
  poster: posterPortraitImage,
  masks: posterPortraitMasks,
  light: posterPortraitLight,
  // The landscape strip at its own scale (72 px tall, 941 of 1536 px wide),
  // resting just above the horizon.
  clouds: posterClouds,
  width: 941,
  height: 1672,
  horizon: 0.5993,
  focusX: 0.5,
  moon: { x: 0.7634, y: 0.1264, r: 0.023 },
  cloudBand: { top: 0.552, height: 0.0431 },
  cloudRepeat: 0.6126,
  realism: 0,
};

export const SCENES = {
  day: {
    tone: 'light',
    landscape: {
      kind: 'day',
      image: dayImage,
      masks: dayMasks,
      width: 1536,
      height: 1024,
      horizon: 0.543,
      focusX: 0.5,
    },
  },
  night: {
    tone: 'dark',
    landscape: nightLandscape,
    portrait: nightPortrait,
  },
  poster: {
    tone: 'dark',
    landscape: posterLandscape,
    portrait: posterPortrait,
    foreground: true,
  },
} satisfies Record<string, SceneSet>;

/**
 * The page's tone, set by the backdrop. The hero and the sections under it
 * read it, so the whole home page stays at night when the hero does.
 */
export const HERO_TONE = toneOf(ACTIVE_SCENE);

function toneOf(name: SceneName): SceneSet['tone'] {
  return name === 'svg' ? 'light' : SCENES[name].tone;
}
