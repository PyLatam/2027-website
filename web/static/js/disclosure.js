/*
 * Disclosure menus: the header's menus and the edition chip. Port of
 * legacy-react/src/components/ui/useDisclosure.ts and the click handlers in
 * NavMenu.tsx / EditionSwitcher.tsx.
 *
 * Each `[data-disclosure]` button toggles the panel its `aria-controls` names.
 * An open panel closes on Escape (handing focus back to its button), on a
 * pointer press outside the button's parent, and when one of its links is
 * followed. The server renders every panel closed (`hidden`), as React does.
 */
(() => {
  const buttons = document.querySelectorAll('button[data-disclosure]');

  buttons.forEach((button) => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const root = button.parentElement;
    if (!panel || !root) return;

    const onPointerDown = (event) => {
      if (!root.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        button.focus();
      }
    };

    function setOpen(open) {
      button.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      if (open) {
        document.addEventListener('pointerdown', onPointerDown);
        document.addEventListener('keydown', onKeyDown);
      } else {
        document.removeEventListener('pointerdown', onPointerDown);
        document.removeEventListener('keydown', onKeyDown);
      }
    }

    button.addEventListener('click', () => {
      setOpen(button.getAttribute('aria-expanded') !== 'true');
    });
    panel.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
  });
})();
