"""One mote of sun-dust or a glint on the water. Port of `Particle.tsx`.

A dot filled with `currentColor`, so the parent picks its tone along with its
place.
"""

from core.decor._markup import DECORATIVE, attrs, element

_INNER = element("circle", ("cx", "4"), ("cy", "4"), ("r", "3"), ("fill", "currentColor"))


def particle(*, class_name: str | None = None) -> str:
    opening = attrs(("viewBox", "0 0 8 8"), ("class", class_name), *DECORATIVE)
    return f"<svg{opening}>{_INNER}</svg>"
