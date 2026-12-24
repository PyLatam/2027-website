"""The hero's painted backdrop: the flat, screen-print night scene.

The React site kept every backdrop it had built (`svg`, `day`, `night`,
`poster`) one edit away behind an `ACTIVE_SCENE` switch; this module ports
only the live one, `poster`: the flat, screen-print night with the designer's
fronds in front. If the committee ever wants a different backdrop, build its
files with `scripts/hero-night-masks.py`, port the numbers here and update
the frozen `golden/hero.json` snapshot; `landing.test_hero` fails until they
agree.

Every number comes from `scripts/hero-night-masks.py`. Files live under
`static/img/hero/`, copied verbatim.
"""

import json
from dataclasses import asdict, dataclass

from django.templatetags.static import static

from core.svg.numbers import js_str

ACTIVE_SCENE = "poster"

HERO_TONE = "dark"
"""`light` type over a bright scene, `dark` over a night one. The home page's
sections read it too, so the whole page stays at night with the hero."""

PORTRAIT_QUERY = "(max-aspect-ratio: 4/5)"
"""Screens at least this much taller than wide get the portrait variant."""


@dataclass(frozen=True)
class NightScene:
    poster: str
    masks: str
    light: str
    clouds: str | None
    width: int
    height: int
    horizon: float
    focus_x: float
    moon: tuple[float, float, float]  # centre x, y (0–1) and radius (of height)
    cloud_band: tuple[float, float]  # top and height (0–1)
    cloud_repeat: float
    realism: float  # 1 painted artwork, 0 flat poster art

    @property
    def object_position(self) -> str:
        """The same `object-position` React writes inline on the still."""
        return f"{js_str(self.focus_x * 100)}% 100%"

    def as_json(self) -> dict[str, object]:
        """What `static/js/hero-scene.js` reads, with served file URLs."""
        data = asdict(self)
        for key in ("poster", "masks", "light", "clouds"):
            if data[key] is not None:
                data[key] = static(f"img/hero/{data[key]}")
        return data


@dataclass(frozen=True)
class SceneSet:
    tone: str
    landscape: NightScene
    portrait: NightScene | None
    foreground: bool


POSTER = SceneSet(
    tone="dark",
    landscape=NightScene(
        poster="poster/poster.webp",
        masks="poster/masks.png",
        light="poster/light.png",
        clouds="poster/clouds.png",
        width=1536,
        height=1024,
        horizon=0.6523,
        focus_x=0.3,
        moon=(0.1281, 0.5609, 0.0605),
        cloud_band=(0.457, 0.0703),
        cloud_repeat=1,
        realism=0,
    ),
    portrait=NightScene(
        poster="poster-portrait/poster.webp",
        masks="poster-portrait/masks.png",
        light="poster-portrait/light.png",
        # The landscape strip at its own scale, level with the emblem
        # as on wide screens; at the horizon it would sit behind the headline.
        clouds="poster/clouds.png",
        width=941,
        height=1672,
        horizon=0.5993,
        focus_x=0.5,
        moon=(0.7634, 0.1264, 0.023),
        cloud_band=(0.41, 0.0431),
        cloud_repeat=0.6126,
        realism=0,
    ),
    foreground=True,
)


def scene_context() -> dict[str, object]:
    """The template context `landing/hero.html` and the home page need."""
    scene = POSTER
    config: dict[str, object] = {
        "portraitQuery": PORTRAIT_QUERY,
        "landscape": scene.landscape.as_json(),
        "portrait": scene.portrait.as_json() if scene.portrait else None,
    }
    return {
        "hero_tone": HERO_TONE,
        "hero_scene": scene,
        "hero_scene_config": config,
        "hero_scene_json": json.dumps(config, separators=(",", ":")),
    }
