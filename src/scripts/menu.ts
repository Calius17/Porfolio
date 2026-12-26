/**
 * Phone navigation disclosure menu. Desktop keeps the inline link row; below
 * 700px CSS shows the 44px toggle and hides the links until it opens.
 */
export function initMenu(): void {
  const nav = document.querySelector<HTMLElement>("nav[aria-label='Primary']");
  const toggle = nav?.querySelector<HTMLButtonElement>(".nav-toggle");
  const links = nav?.querySelector<HTMLElement>(".nav-links");
  if (!nav || !toggle || !links) return;

  const phone = matchMedia("(max-width: 700px)");
  const isOpen = (): boolean => nav.classList.contains("nav--open");

  const setOpen = (open: boolean, restoreFocus = false): void => {
    nav.classList.toggle("nav--open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu",
    );
    if (!open && restoreFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    setOpen(!isOpen());
  });

  links.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      event.preventDefault();
      setOpen(false, true);
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (
      isOpen() &&
      event.target instanceof Node &&
      !nav.contains(event.target)
    ) {
      setOpen(false);
    }
  });

  const onBreakpointChange = (): void => {
    if (!phone.matches) setOpen(false);
  };
  phone.addEventListener("change", onBreakpointChange);
}
