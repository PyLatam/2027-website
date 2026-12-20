"""Build the night hero scene's still, masks and cloud layer.

Usage (repo root):

    uv run --with pillow --with numpy python legacy-react/scripts/hero-night-masks.py \\
        POSTER.png legacy-react/src/assets/hero/night \\
        [--clouds CLOUDS_ON_MAGENTA.png] [--surf] [--resort-right 0.93] [--debug DEBUG.png]

POSTER.png is the first frame of the night video loop, or the still itself
when there is no loop yet. Options:

    --clouds        key this magenta-backed cloud strip into clouds.png
                    (the portrait scene reuses the landscape strip, so it
                    omits this)
    --surf          a still with no video: put a surf weight in light.png B
                    instead of window reflections, for the shader to move
    --resort-right  where the resort ends, as a fraction of the width; keeps
                    palm trunks to its right from passing for windows

Writes to the output folder:

    poster.webp  the still: first paint, reduced motion, no WebGL
    masks.png    R  foliage sway weight (crown moves, trunk base stays)
                 G  stars, to twinkle
                 B  the moon's path on the water, to sparkle
    light.png    R  foreground occluder (palms, resort): clouds pass behind it
                 G  bloom: a tight glow around each window, and a faint lift
                    of the sky above the resort
                 B  window reflections on the water, for the shader to ripple
                    (with --surf: the surf's weight, for the shader to run
                    up and down the sand)
    clouds.png   (with --clouds) the cloud strip, keyed out of magenta, edges
                 feathered so it can wrap around the sky

It prints the facts `scenes.ts` needs: size, horizon, moon, cloud band.

At night the palms are nearly the sky's colour, so colour alone cannot find
them. Instead every pixel is compared with the clear sky of its own row,
sampled down the middle of the frame where nothing stands in front of it.
"""

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


def field(mask: np.ndarray, grow: int = 0, blur: float = 0, shrink: int = 0) -> np.ndarray:
    img = Image.fromarray((np.clip(mask, 0, 1) * 255).astype(np.uint8))
    if shrink:
        img = img.filter(ImageFilter.MinFilter(shrink * 2 + 1))
    if grow:
        img = img.filter(ImageFilter.MaxFilter(grow * 2 + 1))
    if blur:
        img = img.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(img).astype(float) / 255


def ramp(v, lo, hi):
    t = np.clip((v - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def main(
    poster: str,
    out_dir: str,
    clouds_src: str | None,
    surf_still: bool,
    resort_right: float,
    debug_path: str | None,
) -> None:
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)

    src = Image.open(poster).convert("RGB")
    rgb = np.asarray(src).astype(float)
    h, w, _ = rgb.shape
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
    ys, xs = np.mgrid[0:h, 0:w]

    # Horizon: the sharp step from the pale band of sky to the dark sea.
    centre = lum[:, w // 2]
    step = centre[:-1] - centre[1:]
    band = (np.arange(h - 1) > h * 0.3) & (np.arange(h - 1) < h * 0.7)
    horizon = int(np.argmax(np.where(band, step, -1)) + 1)
    above, below = ys < horizon, ys >= horizon

    # Moon: the large bright disc above the horizon.
    disc = above & (lum > 200)
    disc = field(disc, shrink=3) > 0.5
    my, mx = np.where(disc)
    moon_x, moon_y = mx.mean(), my.mean()
    moon_r = max(mx.max() - mx.min(), my.max() - my.min()) / 2 + 3

    # Foreground: anything that differs clearly from the clear sky of its row.
    sky_row = np.median(rgb[:, int(w * 0.45) : int(w * 0.62)], axis=1)
    diff = np.abs(rgb - sky_row[:, None, :]).sum(-1)
    # The halo fades smoothly into the sky, so it would read as "different";
    # keep the whole glow out of the foreground test.
    moon_zone = np.hypot(xs - moon_x, ys - moon_y) < moon_r * 5
    fore_raw = above & (diff > 26) & ~moon_zone
    fore = fore_raw
    # Stars are a few pixels wide: opening removes them, keeps fronds.
    fore = field(fore, shrink=2, grow=2) > 0.5
    occluder = field(fore, grow=1, blur=1.2)

    # R: foliage sway.
    # Sway reaches zero well above the horizon: the trunks stand in front of
    # the resort, and any wobble there makes its lights shimmer like a mirage.
    height = ramp(ys, horizon - 0.08 * h, 0.1 * h) ** 1.4
    low_green = below & (g > b + 12) & (g > r + 25)
    low_flower = below & (r > g + 60)
    foliage = field(fore, 6, 14) * height
    foliage = np.maximum(foliage, field(low_green | low_flower, 4, 10) * 0.3)

    # G: point lights. Stars are small bright dots in open sky; resort windows
    # are warm bright pixels on the far shore.
    # Thin frond tips are lost to the opening above, so test against the raw
    # mask, keeping only blobs larger than a star.
    big = field(fore_raw, shrink=1, grow=7) > 0.5
    clear = ~big & ~(field(fore, grow=10) > 0.5)
    star = above & ~moon_zone & clear & (lum > sky_row.mean(-1)[:, None] + 45)
    # Windows: warm, bright, small, on the far shore and above the waterline.
    # Their reflections are already painted into the water below.
    # The resort ends before the right-hand palm trunks, whose warm rim light
    # would otherwise pass for a column of windows.
    shore = (ys > horizon - 0.06 * h) & (ys < horizon) & (xs > w * 0.6) & (xs < w * resort_right)
    windows = shore & (r > 140) & (r > b + 50) & (lum > 110)
    points = field(star, grow=1, blur=0.8)

    # B: the moon's path, bright water in the moon's column.
    column = ramp(np.abs(xs - moon_x), moon_r * 3.6, moon_r * 2.2)
    path = below & (lum > 150) & (column > 0) & (ys < h * 0.86)
    sparkle = field(path, grow=3, blur=6) * column

    # Bloom. Light scattered by air and lens falls off steeply from its
    # source, so a real lamp is a small hot core with a short halo, not a
    # wide haze: a tight blur carries most of the energy, a wider one a
    # little. The moon has its own halo in the shader, so it is left out;
    # sand and foam are pale but lit, not lights.
    lamps = windows.astype(float) * np.clip((lum - 90) / 120, 0, 1)
    bloom = field(lamps, blur=2.2) * 2.4 + field(lamps, blur=7) * 1.1
    bloom += field(path.astype(float), blur=5) * 0.25
    # Sky glow: the resort lifts the sky just above it, very faintly. Window
    # density across the shore, blurred very wide, fading upwards.
    density = field(lamps, blur=40)
    lift = ramp(ys, horizon - 0.2 * h, horizon - 0.01 * h) * above
    bloom += np.clip(density * 6, 0, 1) * lift * 0.35
    bloom = np.clip(bloom, 0, 1)

    # Reflections. Each window mirrored about the waterline, stretched down
    # (water elongates a reflection vertically) and softened, so the shader
    # can ripple it sideways. The painted reflections give the colour; this
    # adds the glitter on top of them.
    mirror = np.zeros_like(lamps)
    wy, wx = np.where(windows)
    for y, x in zip(wy, wx):
        for k in range(1, 6):
            ry = int(horizon + (horizon - y) * 1.8 + k * 3)
            if ry < h:
                mirror[ry, x] = max(mirror[ry, x], lamps[y, x] * (1 - k / 7))
    img = Image.fromarray((np.clip(mirror, 0, 1) * 255).astype(np.uint8))
    img = img.filter(ImageFilter.BoxBlur(1)).resize((w, h))
    reflect = np.asarray(img.filter(ImageFilter.GaussianBlur(1.5))).astype(float) / 255
    reflect = np.clip(reflect * 2.5, 0, 1) * below

    if surf_still:
        # No video to carry the waves: mark the foam and the wet margin it
        # leaves, so the shader can run them up and down the sand.
        foam = below & (b > 165) & (g > 195) & (ys > horizon + 0.12 * (h - horizon))
        third = field(foam, 6, 14) * (1 - field(low_green | low_flower, 6, 6))
    else:
        third = reflect

    masks = np.stack([foliage, points, sparkle], -1)
    light = np.stack([occluder, bloom, third], -1)
    as8 = lambda a: (np.clip(a, 0, 1) * 255).astype(np.uint8)  # noqa: E731
    src.save(out / "poster.webp", quality=88, method=6)
    Image.fromarray(as8(masks)).save(out / "masks.png", optimize=True)
    Image.fromarray(as8(light)).save(out / "light.png", optimize=True)

    print(f"size {w}x{h}, horizon {horizon / h:.4f}")
    print(f"moon x {moon_x / w:.4f} y {moon_y / h:.4f} r {moon_r / h:.4f}")
    if not clouds_src:
        return

    # Clouds: key out the magenta, undo its spill, feather the strip's ends so
    # it can wrap.
    c = np.asarray(Image.open(clouds_src).convert("RGB").resize((w, h))).astype(float)
    cr, cg, cb = c[..., 0], c[..., 1], c[..., 2]
    alpha = np.clip(1 - (np.minimum(cr, cb) - cg - 40) / 140, 0, 1)
    alpha = field(alpha, shrink=2, blur=0.8)
    magenta = np.array([255.0, 0.0, 255.0])
    a = np.maximum(alpha, 1e-3)[..., None]
    colour = np.clip((c - (1 - a) * magenta) / a, 0, 255)
    # Unmixing magenta from a soft edge overshoots into green. Night clouds
    # are blue-grey, never greener than they are blue, so clamp that spill.
    colour[..., 1] = np.minimum(colour[..., 1], colour[..., 2])
    # Leftover magenta (red and blue both well above green) turns grey.
    spill = np.clip(np.minimum(colour[..., 0], colour[..., 2]) - colour[..., 1], 0, None)
    colour[..., 0] -= spill
    colour[..., 2] -= spill
    # The moonlit rims were gold; on a soft edge the key underestimates their
    # alpha and leaves them salmon. Anything redder than it is green is a rim:
    # repaint it moonlight cream, keeping its brightness.
    warm = np.clip((colour[..., 0] - colour[..., 1] - 8) / 40, 0, 1)[..., None]
    bright = colour.max(-1, keepdims=True)
    cream = np.array([1.0, 0.95, 0.82]) * bright
    colour = colour * (1 - warm) + cream * warm
    rows = np.where(alpha.max(1) > 0.2)[0]
    top, bottom = max(rows.min() - 6, 0), min(rows.max() + 4, horizon)
    # A wide, eased fade at both ends, so the wrap seam dissolves instead of
    # showing as a straight vertical cut.
    feather = 0.2 * w
    edge = ramp(np.minimum(xs, w - 1 - xs), 0, feather)
    alpha = alpha * edge * (ys < horizon)
    strip = np.dstack([colour, alpha[..., None] * 255])[top:bottom].astype(np.uint8)
    Image.fromarray(strip, "RGBA").save(out / "clouds.png", optimize=True)

    if debug_path:
        dbg = rgb * 0.3 + np.stack([foliage, points, sparkle], -1) * 170
        dbg[..., 0] += occluder * 60
        dbg[..., 1] += bloom * 50
        dbg[top:bottom] = dbg[top:bottom] * (1 - alpha[top:bottom, :, None] * 0.6) + np.array(
            [255, 255, 255]
        ) * alpha[top:bottom, :, None] * 0.6
        Image.fromarray(np.clip(dbg, 0, 255).astype(np.uint8)).save(debug_path)

    print(f"clouds top {top / h:.4f} height {(bottom - top) / h:.4f}")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    cli.add_argument("poster")
    cli.add_argument("out_dir")
    cli.add_argument("--clouds")
    cli.add_argument("--surf", action="store_true")
    cli.add_argument("--resort-right", type=float, default=0.93)
    cli.add_argument("--debug")
    a = cli.parse_args()
    main(a.poster, a.out_dir, a.clouds, a.surf, a.resort_right, a.debug)
