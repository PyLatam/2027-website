"""The hero's painted backdrop against React's `scenes.ts` and shaders.

`web/golden/hero.json` holds React's live scene (`ACTIVE_SCENE`): its numbers,
its files by hash, and the two shaders it draws with. The markup itself is
covered by `core.test_pages` and `core.test_scene.HeroTests`.
"""

import hashlib
import json
from pathlib import Path

from django.conf import settings
from django.test import SimpleTestCase

from core.test_scene import golden
from landing import hero_scene

STATIC = Path(settings.BASE_DIR) / "static"


def as_golden(scene: hero_scene.NightScene) -> dict[str, object]:
    """A Django scene in the shape the frozen golden describes React's in."""
    files = {
        key: getattr(scene, key)
        for key in ("poster", "masks", "light", "clouds")
        if getattr(scene, key) is not None
    }
    return {
        "kind": "night",
        **files,
        "width": scene.width,
        "height": scene.height,
        "horizon": scene.horizon,
        "focusX": scene.focus_x,
        "moon": dict(zip(("x", "y", "r"), scene.moon, strict=True)),
        "cloudBand": dict(zip(("top", "height"), scene.cloud_band, strict=True)),
        "cloudRepeat": scene.cloud_repeat,
        "realism": scene.realism,
    }


def files_only(scene: dict[str, object]) -> dict[str, object]:
    """React's description with each file reduced to its name."""
    return {
        key: value["file"] if isinstance(value, dict) and "sha256" in value else value
        for key, value in scene.items()
    }


class SceneTests(SimpleTestCase):
    def test_the_live_scene_is_reacts(self) -> None:
        hero = golden("hero")
        self.assertEqual(hero_scene.ACTIVE_SCENE, hero["active"])
        self.assertEqual(hero_scene.HERO_TONE, hero["tone"])
        self.assertEqual(hero_scene.PORTRAIT_QUERY, hero["portraitQuery"])

    def test_numbers_match_scenes_ts(self) -> None:
        expected = golden("hero")["set"]
        scene = hero_scene.POSTER
        self.assertEqual(scene.tone, expected["tone"])
        self.assertEqual(scene.foreground, expected["foreground"])
        self.assertEqual(as_golden(scene.landscape), files_only(expected["landscape"]))
        assert scene.portrait is not None
        self.assertEqual(as_golden(scene.portrait), files_only(expected["portrait"]))

    def test_files_are_verbatim_copies(self) -> None:
        expected = golden("hero")["set"]
        for variant in ("landscape", "portrait"):
            for value in expected[variant].values():
                if isinstance(value, dict) and "sha256" in value:
                    with self.subTest(variant=variant, file=value["file"]):
                        data = (STATIC / "img" / "hero" / value["file"]).read_bytes()
                        self.assertEqual(hashlib.sha256(data).hexdigest(), value["sha256"])

    def test_shaders_are_verbatim(self) -> None:
        script = (STATIC / "js" / "hero-scene.js").read_text(encoding="utf-8")
        for name, source in golden("hero")["shaders"].items():
            with self.subTest(shader=name):
                self.assertIn(f"`{source}`", script)


class HomeToneTests(SimpleTestCase):
    def home(self) -> str:
        return self.client.get("/").content.decode()

    def test_hero_and_venue_take_the_scene_tone(self) -> None:
        html = self.home()
        self.assertIn('<section class="hero" id="content" data-tone="dark">', html)
        self.assertIn('class="venue" id="venue" data-tone="dark"', html)

    def test_portrait_variant_is_chosen_by_the_browser(self) -> None:
        html = self.home()
        self.assertIn('<source media="(max-aspect-ratio: 4/5)"', html)
        self.assertIn("/static/img/hero/poster-portrait/poster.webp", html)

    def test_script_gets_the_numbers(self) -> None:
        html = self.home()
        self.assertIn('<script src="/static/js/hero-scene.js" defer></script>', html)
        config = json.loads(hero_scene.scene_context()["hero_scene_json"])  # type: ignore[arg-type]
        self.assertEqual(config["landscape"]["masks"], "/static/img/hero/poster/masks.png")
        self.assertEqual(config["portrait"]["focus_x"], 0.5)
