"""Background texture of thin, tapering veins. Port of `LarimarVeins.tsx`.

The white marks on the mark's ocean coil, which the brand manual names as the
larimar/wave texture. Drawn in `currentColor`; it fills its box (`slice`), so
the parent decides the size and the tint and the veins simply run off the
edges. Seeded: the arithmetic follows the TypeScript operation for operation,
so it renders identically on every request and to the React site.
"""

import math
from collections.abc import Callable

from core.decor._markup import DECORATIVE, attrs, element
from core.svg import SpinePoint, create_random, ribbon_path

WIDTH = 1200
HEIGHT = 800
STEPS = 9


def _build_vein(random: Callable[[], float], index: int, count: int) -> list[list[SpinePoint]]:
    """One long, gently waving ribbon that tapers to nothing at both ends, with
    an optional short branch splitting off it."""
    base_y = ((index + 0.5) / count) * HEIGHT + (random() - 0.5) * 60
    amplitude = 18 + random() * 46
    phase = random() * math.pi * 2
    frequency = 1.1 + random() * 1.2
    slope = (random() - 0.5) * 0.24
    max_radius = 1.4 + random() * 2.6

    spine: list[SpinePoint] = []
    for step in range(STEPS + 1):
        t = step / STEPS
        x = -60 + t * (WIDTH + 120)
        y = (
            base_y
            + math.sin(phase + t * math.pi * frequency) * amplitude
            + (x - WIDTH / 2) * slope
            + (random() - 0.5) * 10
        )
        radius = max_radius * math.sin(math.pi * t) * (0.75 + random() * 0.5)
        spine.append((x, y, radius))

    veins = [spine]

    if random() < 0.55:
        start = 2 + math.floor(random() * 4)
        origin = spine[start]
        direction = -1 if random() < 0.5 else 1
        branch: list[SpinePoint] = [(origin[0], origin[1], 0)]
        for step in range(1, 4):
            branch.append(
                (
                    origin[0] + step * (90 + random() * 30),
                    origin[1] + direction * step * (16 + random() * 14),
                    0 if step == 3 else max_radius * 0.6,
                )
            )
        veins.append(branch)

    return veins


def larimar_veins(*, seed: int = 2027, count: int = 9, class_name: str | None = None) -> str:
    random = create_random(seed)
    paths = "".join(
        element("path", ("d", ribbon_path(spine)))
        for index in range(count)
        for spine in _build_vein(random, index, count)
    )
    opening = attrs(
        ("viewBox", f"0 0 {WIDTH} {HEIGHT}"),
        ("preserveAspectRatio", "xMidYMid slice"),
        ("class", class_name),
        *DECORATIVE,
    )
    return f"<svg{opening}>{element('g', ('fill', 'currentColor'), children=paths)}</svg>"
