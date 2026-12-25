const STICKY_TOP = 28;

/**
 * Desktop section headings stick while their section scrolls, gain a subtle
 * backing once stuck, and reveal with a masked line rise when they enter view.
 * Reduced motion opts out completely.
 */
export function initHeadings(): void {
  const headings = Array.from(
    document.querySelectorAll<HTMLElement>(".section > h2"),
  );
  if (headings.length === 0) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const desktop = matchMedia("(min-width: 900px)");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const heading = entry.target as HTMLElement;
          heading.classList.add("is-visible");
          observer.unobserve(heading);
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );
    for (const heading of headings) {
      heading.classList.add("heading-reveal");
      observer.observe(heading);
    }
  } else {
    for (const heading of headings) {
      heading.classList.add("heading-reveal", "is-visible");
    }
  }

  for (const heading of headings) {
    heading.addEventListener("animationend", (event) => {
      if (event.animationName === "heading-reveal") {
        heading.classList.add("is-revealed");
      }
    });
  }

  let queued = false;
  const update = (): void => {
    queued = false;
    const active = desktop.matches;
    for (const heading of headings) {
      if (!active) {
        heading.classList.remove("is-stuck");
        continue;
      }
      const section = heading.closest("section");
      if (!section) continue;
      const rect = heading.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      const stuck =
        rect.top <= STICKY_TOP + 1 && sectionRect.bottom > rect.bottom + 1;
      heading.classList.toggle("is-stuck", stuck);
    }
  };
  const queue = (): void => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  desktop.addEventListener("change", queue);
  update();
}
