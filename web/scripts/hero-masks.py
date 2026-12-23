"""Build the hero scene and its motion masks from the generated artwork.

Usage (repo root):

    uv run --with pillow --with numpy python web/scripts/hero-masks.py \
        SOURCE.png web/static/img/hero/day [DEBUG.png]

Writes two files to the output folder (one folder per scene, as named in
`landing/hero_scene.py`):

    scene.webp  the artwork itself, as shipped
    masks.png   where and how strongly the shader may move each pixel:
                R  foliage: palms sway, weighted from the trunk base upwards
                G  open sea: a gentle shimmer, zero at the horizon line
                B  drift: clouds slide sideways above the horizon; the surf
                   runs up and down the sand below it

The masks are smooth fields rather than cut-outs: the shader warps the one
image in place, so nothing is ever revealed behind a moving shape. Every mask
is blurred wider than the largest displacement the shader applies, which is
what lets a frond move into the sky next to it.

The thresholds and regions below are tuned to the daytime artwork; a new
scene (the night one, say) needs its own pass over them. When the
artwork changes, re-run this with a DEBUG path and look at that preview (the
masks tinted over the scene) before trusting the result.
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

MASK_SCALE = 2  # masks are smooth, so half resolution is plenty


def field(mask: np.ndarray, grow: int, blur: float) -> np.ndarray:
    """Grow a boolean mask by `grow` px, then feather it by `blur` px."""
    img = Image.fromarray((mask * 255).astype(np.uint8))
    if grow:
        img = img.filter(ImageFilter.MaxFilter(grow * 2 + 1))
    if blur:
        img = img.filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(img).astype(float) / 255


def ramp(v: np.ndarray, lo: float, hi: float) -> np.ndarray:
    """0 at `lo`, 1 at `hi`, smoothstepped, for either direction."""
    t = np.clip((v - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def main(source: str, out_dir: str, debug_path: str | None = None) -> None:
    out = Path(out_dir)
    src = Image.open(source).convert("RGB")
    rgb = np.asarray(src).astype(int)
    h, w, _ = rgb.shape
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    ys, xs = np.mgrid[0:h, 0:w]

    # The horizon is the first row, scanning down the centre, where the pale
    # sky turns into saturated sea.
    centre = rgb[:, w // 2]
    horizon = int(np.argmax((centre[:, 0] < 150) & (np.arange(h) > h * 0.3)))
    above, below = ys < horizon, ys >= horizon

    # --- R: foliage -------------------------------------------------------
    # Leaves are green (g above both r and b); trunks and coconuts are warm
    # (r well above b). Above the horizon nothing else is, so the test is
    # safe there; below it the sand is warm too, so only green counts.
    green = (g >= r - 5) & (g > b + 30)
    warm = (r > b + 45) & (r > 120)
    plant_sky = above & (green | warm)
    plant_low = below & green & (g < 235)

    # Sway grows from the trunk base (bottom corners) to the crown.
    height = ramp(ys, horizon + 0.08 * h, 0.12 * h) ** 1.4
    foliage = field(plant_sky, 6, 14) * height
    foliage = np.maximum(foliage, field(plant_low, 4, 10) * 0.3)

    # --- G: open sea ------------------------------------------------------
    # Teal leaves are blue-green too, but much darker than the water.
    sea = below & (b > r + 40) & (g > r + 40) & (g > 190)
    # Fades in below the horizon (which must stay a straight line) and out
    # before the shore, where the surf takes over and the leaves begin.
    shimmer = (
        field(sea, 0, 6) * ramp(ys, horizon + 4, horizon + 0.08 * h) * ramp(ys, 0.88 * h, 0.8 * h)
    )

    # --- B: drift ---------------------------------------------------------
    # Clouds sit in the two lower sky corners. The central glow is as pale as
    # they are, so colour finds the white and a soft horizontal fade keeps the
    # glow out; a hard box edge would pinch the sky as it drifts.
    corners = np.maximum(ramp(xs, 0.34 * w, 0.2 * w), ramp(xs, 0.66 * w, 0.8 * w))
    white = above & (ys > horizon - 0.33 * h) & (r > 205)
    clouds = field(white, 8, 18) * corners * (1 - field(plant_sky, 10, 8))

    # The surf: foam and the wet margin it leaves on the sand.
    foam = below & (r > 225) & (g > 235) & (b > 225) & (ys > horizon + 0.08 * h)
    coral = below & (r > g + 60)
    surf = field(foam, 6, 14) * (1 - field(plant_low | coral, 6, 6))
    drift = np.where(above, clouds, surf)

    masks = np.stack([foliage, shimmer, drift], axis=-1)
    masks = (np.clip(masks, 0, 1) * 255).astype(np.uint8)
    small = (w // MASK_SCALE, h // MASK_SCALE)

    out.mkdir(parents=True, exist_ok=True)
    src.save(out / "scene.webp", quality=88, method=6)
    Image.fromarray(masks).resize(small, Image.LANCZOS).save(out / "masks.png", optimize=True)

    if debug_path:
        debug = (rgb * 0.35 + masks * 0.65).astype(np.uint8)
        Image.fromarray(debug).save(debug_path)
    print(f"size {w}x{h}, horizon at y={horizon} ({horizon / h:.4f})")


if __name__ == "__main__":
    main(*sys.argv[1:4])
