"""The "Sponsors" menu: its own group, with the prospectus once there is one."""

from dataclasses import replace
from unittest.mock import patch

from django.test import SimpleTestCase

from core.content import EVENT
from core.navigation import header_groups


class SponsorsMenuTests(SimpleTestCase):
    def labels(self) -> list[str]:
        group = header_groups("sponsor", "en")[-1]
        self.assertEqual(group.label, "Sponsors")
        self.assertTrue(group.is_current)
        return [item.label for item in group.items]

    def test_prospectus_is_left_out_until_supplied(self) -> None:
        with patch("core.navigation.EVENT", replace(EVENT, sponsor_prospectus_url=None)):
            self.assertEqual(self.labels(), ["Become a Sponsor"])

    def test_prospectus_links_straight_to_the_pdf(self) -> None:
        url = "https://example.org/prospectus.pdf"
        with patch("core.navigation.EVENT", replace(EVENT, sponsor_prospectus_url=url)):
            self.assertEqual(self.labels(), ["Become a Sponsor", "Sponsorship prospectus"])
            self.assertEqual(header_groups("home", "es")[-1].items[-1].href, url)
