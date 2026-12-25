const TIDE_FLAG = "taturag-tide";
const TIDE_MS = 380;
const HOME = (path: string): boolean => path === "/" || path === "/index.html";
const PROJECT = (path: string): boolean => path.startsWith("/projects/");

/**
 * Tide transition between the home page and project detail pages. A click
 * raises the wave, then navigates; the next page's head script marks the
 * arrival so the wave falls away. Reduced motion keeps the layer inert.
 */
export function initTide(): void {
  const root = document.documentElement;
  const wave = document.querySelector<HTMLElement>(".tide__water");
  const clear = (): void => {
    root.removeAttribute("data-tide");
  };

  if (root.dataset.tide === "arrive") {
    let cleared = false;
    const finish = (): void => {
      if (cleared) return;
      cleared = true;
      clear();
    };
    wave?.addEventListener("animationend", finish, { once: true });
    window.setTimeout(finish, TIDE_MS + 120);
  }

  // Never leave a cached departure page covered when browsing back/forward.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) clear();
  });
  window.addEventListener("pagehide", clear);

  let navigating = false;
  document.addEventListener(
    "click",
    (event) => {
      if (
        event.defaultPrevented ||
        navigating ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const target = event.target;
      const anchor =
        target instanceof Element ? target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, location.href);
      } catch {
        return;
      }
      if (url.origin !== location.origin) return;
      const path = location.pathname;
      const between =
        (HOME(path) && PROJECT(url.pathname)) ||
        (PROJECT(path) && HOME(url.pathname));
      if (!between) return;

      event.preventDefault();
      navigating = true;
      root.dataset.tide = "depart";
      try {
        sessionStorage.setItem(TIDE_FLAG, "1");
      } catch {
        // Storage can be unavailable; the page still navigates.
      }
      window.setTimeout(() => {
        location.href = url.href;
      }, TIDE_MS);
    },
    true,
  );
}
