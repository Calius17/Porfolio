const prefersReducedMotion = (): boolean =>
  matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Arms content reveals and fades items up with a small stagger as they enter
 * view. Without JavaScript or with reduced motion nothing is hidden.
 */
export function initReveal(): void {
  if (prefersReducedMotion()) return;
  if (!("IntersectionObserver" in window)) return;

  const items = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]"),
  );
  if (items.length === 0) return;

  const counters = new Map<Element | null, number>();
  for (const item of items) {
    const parent = item.parentElement;
    const index = counters.get(parent) ?? 0;
    counters.set(parent, index + 1);
    item.style.setProperty(
      "--reveal-delay",
      `${Math.min(index, 6) * 70}ms`,
    );
    item.classList.add("reveal-ready");
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );

  for (const item of items) observer.observe(item);
}

/**
 * Journey timeline: the accent line fills with scroll progress and each date
 * lights up as its entry enters the reading band.
 */
export function initJourney(): void {
  const wrap = document.querySelector<HTMLElement>("[data-journey-wrap]");
  const list = document.querySelector<HTMLElement>("[data-journey-list]");
  if (!wrap || !list) return;
  if (prefersReducedMotion()) return;
  if (!("IntersectionObserver" in window)) return;

  const items = Array.from(
    list.querySelectorAll<HTMLElement>("[data-journey-item]"),
  );
  if (items.length === 0) return;

  wrap.classList.add("journey-wrap--animated");

  let queued = false;
  const update = (): void => {
    queued = false;
    const rect = list.getBoundingClientRect();
    const trigger = window.innerHeight * 0.58;
    const progress = Math.min(
      1,
      Math.max(0, (trigger - rect.top) / Math.max(1, rect.height)),
    );
    wrap.style.setProperty("--journey-progress", String(progress));
  };
  const queue = (): void => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  update();

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-lit");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "-32% 0px -42% 0px", threshold: 0 },
  );
  for (const item of items) observer.observe(item);
}
