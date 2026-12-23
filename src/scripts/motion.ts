import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const easeOutQuart = (value: number): number => 1 - Math.pow(1 - value, 4);

/**
 * Page motion: Lenis smooth scrolling, GSAP entrance and scroll reveals,
 * a parallax night scene, and light navigation state. With reduced motion,
 * no Lenis instance or GSAP tween is created; only plain scroll state remains.
 */
export function initMotion(): void {
  const root = document.documentElement;
  const header = document.querySelector<HTMLElement>("[data-header]");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("motion-reduced");

    if (header) {
      const syncHeader = (): void => {
        header.classList.toggle("is-scrolled", window.scrollY > 36);
      };
      syncHeader();
      window.addEventListener("scroll", syncHeader, { passive: true });
    }
    return;
  }

  root.classList.add("motion-ready");

  // Lenis is driven by GSAP's ticker so ScrollTrigger stays in sync.
  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const raf = (time: number): void => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) lenis.stop();
    else lenis.start();
  });

  // In-page anchors glide with Lenis; the skip link keeps its native jump.
  const anchorLinks = document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
  for (const link of anchorLinks) {
    link.addEventListener("click", (event: MouseEvent) => {
      if (link.classList.contains("skip-link")) return;
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const href = link.getAttribute("href");
      if (!href || href.length < 2) return;

      const target = document.getElementById(href.slice(1));
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, { duration: 1.25, easing: easeOutQuart });
      if (window.location.hash !== href) {
        window.history.replaceState(null, "", href);
      }
    });
  }

  // Header gains a translucent backdrop once the page has moved.
  if (header) {
    ScrollTrigger.create({
      start: 36,
      end: "max",
      onToggle: (self) => {
        header.classList.toggle("is-scrolled", self.isActive);
      },
    });
  }

  // Highlight the current section in the primary navigation.
  const navLinks = gsap.utils.toArray<HTMLAnchorElement>("[data-nav-link]");
  const setActiveNav = (id: string): void => {
    for (const link of navLinks) {
      const active = link.hash === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  };

  if (navLinks.length > 0) {
    for (const section of gsap.utils.toArray<HTMLElement>("main section[id]")) {
      ScrollTrigger.create({
        trigger: section,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (self.isActive) setActiveNav(section.id);
        },
      });
    }
  }

  const hero = document.querySelector<HTMLElement>("[data-hero]");

  if (hero) {
    const halo = hero.querySelector<HTMLElement>('[data-hero-scene="halo"]');
    const moon = hero.querySelector<HTMLElement>('[data-hero-scene="moon"]');
    const ridges = gsap.utils.toArray<HTMLElement>('[data-hero-scene="ridge"]', hero);
    const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line]", hero);
    const items = gsap.utils.toArray<HTMLElement>("[data-hero-item]", hero);

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (header) {
      intro.fromTo(
        header,
        { opacity: 0, y: -18 },
        { opacity: 1, y: 0, duration: 0.8 },
        0,
      );
    }
    if (halo) {
      intro.fromTo(
        halo,
        { opacity: 0, scale: 0.82 },
        { opacity: 1, scale: 1, duration: 1.9, ease: "power2.out" },
        0.1,
      );
    }
    if (moon) {
      intro.fromTo(
        moon,
        { opacity: 0, scale: 0.86 },
        { opacity: 1, scale: 1, duration: 1.6 },
        0.15,
      );
    }
    if (ridges.length > 0) {
      intro.fromTo(
        ridges,
        { opacity: 0, yPercent: 12 },
        { opacity: 1, yPercent: 0, duration: 1.3, stagger: 0.1, ease: "power2.out" },
        0.3,
      );
    }
    if (lines.length > 0) {
      intro.fromTo(
        lines,
        // `y: 0` clears the pixel offset GSAP reads from the CSS reveal state.
        { yPercent: 114, y: 0 },
        { yPercent: 0, y: 0, duration: 1.15, stagger: 0.1, ease: "power4.out" },
        0.32,
      );
    }
    if (items.length > 0) {
      intro.fromTo(
        items,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
        0.8,
      );
    }

    // Subtle pointer drift for the whole scene on devices with a fine pointer.
    const sceneRoot = hero.querySelector<HTMLElement>("[data-scene-root]");
    if (sceneRoot && window.matchMedia("(pointer: fine)").matches) {
      const xTo = gsap.quickTo(sceneRoot, "x", { duration: 1.2, ease: "power3.out" });
      const yTo = gsap.quickTo(sceneRoot, "y", { duration: 1.2, ease: "power3.out" });

      hero.addEventListener(
        "pointermove",
        (event: PointerEvent) => {
          const bounds = hero.getBoundingClientRect();
          if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;

          const width = Math.max(bounds.width, 1);
          const height = Math.max(bounds.height, 1);
          xTo((event.clientX / width - 0.5) * -20);
          yTo((event.clientY / height - 0.5) * -14);
        },
        { passive: true },
      );

      hero.addEventListener("pointerleave", () => {
        xTo(0);
        yTo(0);
      });
    }

    // Slow horizontal cloud drift (transform only).
    gsap.utils.toArray<HTMLElement>(".cloud", hero).forEach((cloud, index) => {
      gsap.fromTo(
        cloud,
        { xPercent: -4 },
        {
          xPercent: 4,
          duration: 15 + index * 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.7,
        },
      );
    });

    // Scroll parallax runs on layer wrappers, separate from entrance targets.
    const layer = (name: string): HTMLElement | null =>
      hero.querySelector<HTMLElement>(`[data-scene="${name}"]`);

    const haloLayer = layer("halo-layer");
    const moonLayer = layer("moon-layer");
    const cloudBack = layer("cloud-back");
    const cloudFront = layer("cloud-front");
    const mistFar = layer("mist-far");
    const mistNear = layer("mist-near");
    const ridgeFar = layer("ridge-far");
    const ridgeMid = layer("ridge-mid");
    const ridgeNear = layer("ridge-near");
    const heroInner = hero.querySelector<HTMLElement>(".hero__inner");

    const parallax = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
      },
    });

    if (haloLayer) parallax.to(haloLayer, { yPercent: 38, opacity: 0.25 }, 0);
    if (moonLayer) parallax.to(moonLayer, { yPercent: 24, xPercent: 6 }, 0);
    if (cloudBack) parallax.to(cloudBack, { yPercent: 24, xPercent: -8 }, 0);
    if (cloudFront) parallax.to(cloudFront, { yPercent: 44, xPercent: 10 }, 0);
    if (mistFar) parallax.to(mistFar, { yPercent: 22 }, 0);
    if (mistNear) parallax.to(mistNear, { yPercent: 36 }, 0);
    if (ridgeFar) parallax.to(ridgeFar, { yPercent: 10 }, 0);
    if (ridgeMid) parallax.to(ridgeMid, { yPercent: 19 }, 0);
    if (ridgeNear) parallax.to(ridgeNear, { yPercent: 30 }, 0);
    if (heroInner) parallax.to(heroInner, { y: -44, opacity: 0.1 }, 0);
  }

  // Scroll-triggered reveals: opacity and translate only.
  for (const element of gsap.utils.toArray<HTMLElement>("[data-reveal]")) {
    const parsedDelay = Number.parseFloat(element.dataset.revealDelay ?? "0");
    const delay = Number.isFinite(parsedDelay) ? parsedDelay : 0;

    gsap.fromTo(
      element,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true,
        },
      },
    );
  }

  for (const group of gsap.utils.toArray<HTMLElement>("[data-stagger-group]")) {
    const groupItems = gsap.utils.toArray<HTMLElement>("[data-stagger-item]", group);
    if (groupItems.length === 0) continue;

    gsap.fromTo(
      groupItems,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: group,
          start: "top 88%",
          once: true,
        },
      },
    );
  }

  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  void document.fonts.ready.then(() => ScrollTrigger.refresh());
}
