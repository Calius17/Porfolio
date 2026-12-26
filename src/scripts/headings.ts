const STICKY_TOP = 28;

function headingTarget(heading: HTMLElement): HTMLElement | null {
  const swapEn = heading.querySelector<HTMLElement>(".swap__en");
  if (swapEn) return swapEn;
  // Only split plain headings; structured headings stay untouched.
  if (heading.children.length > 0) return null;
  return heading;
}

function splitLines(target: HTMLElement): number {
  const source =
    target.dataset.headingText ?? (target.textContent ?? "").trim().replace(/\s+/g, " ");
  const text = source.trim();
  if (!text) return 0;
  target.dataset.headingText = text;
  const words = text.split(" ");
  target.textContent = "";
  const wordEls: HTMLElement[] = [];
  for (let i = 0; i < words.length; i++) {
    if (i > 0) target.append(document.createTextNode(" "));
    const word = document.createElement("span");
    word.className = "heading-word";
    word.textContent = words[i] ?? "";
    target.append(word);
    wordEls.push(word);
  }

  const lines: string[][] = [];
  let lineTop: number | null = null;
  let lineWords: string[] = [];
  for (let i = 0; i < wordEls.length; i++) {
    const el = wordEls[i];
    if (!el) continue;
    const top = el.getBoundingClientRect().top;
    if (lineTop === null || Math.abs(top - lineTop) <= 4) {
      if (lineTop === null) lineTop = top;
      lineWords.push(words[i] ?? "");
    } else {
      lines.push(lineWords);
      lineWords = [words[i] ?? ""];
      lineTop = top;
    }
  }
  if (lineWords.length > 0) lines.push(lineWords);

  target.textContent = "";
  target.classList.add("heading-lines");
  lines.forEach((wordsInLine, index) => {
    const line = document.createElement("span");
    line.className = "heading-line";
    const inner = document.createElement("span");
    inner.className = "heading-line__inner";
    inner.textContent = wordsInLine.join(" ");
    inner.style.setProperty("--line-delay", `${index * 90}ms`);
    line.append(inner);
    target.append(line);
  });
  return lines.length;
}

/**
 * Section headings reveal line by line once they enter view; desktop
 * headings also stick while their section scrolls. Reduced motion opts out.
 */
export function initHeadings(): void {
  const headings = Array.from(
    document.querySelectorAll<HTMLElement>(".section > h2"),
  );
  if (headings.length === 0) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
  );

  const targets = new Set<HTMLElement>();
  const prepare = (): void => {
    for (const heading of headings) {
      const target = headingTarget(heading);
      if (!target) continue;
      const keepVisible = target.classList.contains("is-visible");
      target.classList.remove("is-visible", "heading-lines");
      if (splitLines(target) > 0) {
        target.dataset.headingPrepared = "1";
        if (keepVisible) target.classList.add("is-visible");
        if (!targets.has(target)) {
          targets.add(target);
          observer.observe(target);
        }
      }
    }
  };

  prepare();

  const fonts = document.fonts;
  if (fonts) {
    void fonts.ready.then(() => {
      prepare();
    });
  }

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(prepare, 180);
  });

  const stickyHeadings = headings.filter(
    (heading) => !heading.closest(".closing-panel"),
  );
  const desktop = matchMedia("(min-width: 900px)");
  let queued = false;
  const update = (): void => {
    queued = false;
    const active = desktop.matches;
    for (const heading of stickyHeadings) {
      if (!active) {
        heading.classList.remove("is-stuck");
        continue;
      }
      const section = heading.closest("section");
      if (!section) continue;
      const rect = heading.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      const stuck =
        Math.abs(rect.top - STICKY_TOP) <= 1 &&
        sectionRect.bottom > rect.bottom + 1;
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
