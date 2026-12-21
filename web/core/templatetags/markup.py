"""`{% compact %}…{% endcompact %}`: drop template indentation between tags.

React never renders whitespace-only text nodes between elements, and between
inline elements such a node is a visible space. Wrapping a page body in
`compact` gives the DOM React builds, so templates can stay indented.

Unlike `{% spaceless %}` it leaves `<svg>` elements alone: the supplied
artwork is inlined verbatim, whitespace included, exactly as React inlines it.
Text is never touched, only runs of whitespace with a tag on both sides.
"""

import re

from django import template
from django.utils.safestring import SafeString, mark_safe

register = template.Library()

_SVG = re.compile(r"<svg\b.*?</svg>", re.S)
_BETWEEN_TAGS = re.compile(r">\s+<")
# Stands in for each <svg> while the rest is compacted. It is a tag itself, so
# whitespace between an <svg> and its neighbours goes too. NUL never occurs in
# rendered HTML.
_PLACEHOLDER = re.compile(r"<\x00(\d+)>")


def compact_markup(markup: str) -> str:
    svgs: list[str] = []

    def stash(match: re.Match[str]) -> str:
        svgs.append(match.group())
        return f"<\x00{len(svgs) - 1}>"

    compacted = _BETWEEN_TAGS.sub("><", _SVG.sub(stash, markup.strip()))
    return _PLACEHOLDER.sub(lambda m: svgs[int(m.group(1))], compacted)


class CompactNode(template.Node):
    def __init__(self, nodelist: template.NodeList) -> None:
        self.nodelist = nodelist

    def render(self, context: template.Context) -> SafeString:
        # The content is already-rendered template output, escaped where needed.
        return mark_safe(compact_markup(self.nodelist.render(context)))  # noqa: S308


@register.tag
def compact(parser: template.base.Parser, token: template.base.Token) -> CompactNode:
    nodelist = parser.parse(("endcompact",))
    parser.delete_first_token()
    return CompactNode(nodelist)
