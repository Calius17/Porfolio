import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const TAU = Math.PI * 2;
const COMPACT_QUERY = "(max-width: 640px)";
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0: number, edge1: number, value: number): number {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)] ?? items[0]!;
}

/* ------------------------------------------------------------------ */
/* Single-canvas particle field: stars, motes, shooting stars, feathers */
/* ------------------------------------------------------------------ */

interface Star {
  x: number;
  y: number;
  r: number;
  base: number;
  speed: number;
  phase: number;
  color: string;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  sway: number;
  phase: number;
  alpha: number;
  color: string;
}

interface Feather {
  x: number;
  y: number;
  len: number;
  width: number;
  vy: number;
  drift: number;
  sway: number;
  freq: number;
  phase: number;
  rot: number;
  rotAmp: number;
  rotFreq: number;
  alpha: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
}

const STAR_COLORS = [
  "243, 241, 255",
  "243, 241, 255",
  "180, 196, 255",
  "220, 200, 255",
] as const;

const MOTE_COLORS = ["220, 200, 255", "180, 196, 255", "243, 241, 255"] as const;

class ParticleField {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly reduced: boolean;

  private w = 0;
  private h = 0;
  private dpr = 1;
  private compact = false;

  private stars: Star[] = [];
  private motes: Mote[] = [];
  private feathers: Feather[] = [];
  private shooting: ShootingStar[] = [];

  private elapsed = 0;
  private nextShootingAt = 4;
  private pointerX = 0;
  private pointerY = 0;
  private targetPointerX = 0;
  private targetPointerY = 0;
  private started = false;

  constructor(canvas: HTMLCanvasElement, reduced: boolean) {
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) {
      throw new Error("Canvas 2D context unavailable");
    }
    this.canvas = canvas;
    this.ctx = ctx;
    this.reduced = reduced;
    this.resize();
  }

  start(): void {
    if (this.started) return;
    this.started = true;
    window.addEventListener("resize", this.handleResize, { passive: true });
    if (this.reduced) {
      this.drawStatic();
      return;
    }
    window.addEventListener("pointermove", this.handlePointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", this.handlePointerLeave);
    window.addEventListener("blur", this.handlePointerLeave);
    gsap.ticker.add(this.tick);
  }

  private handleResize = (): void => {
    this.resize();
  };

  private handlePointer = (event: PointerEvent): void => {
    if (event.pointerType !== "mouse") return;
    this.targetPointerX = (event.clientX / Math.max(1, this.w) - 0.5) * 2;
    this.targetPointerY = (event.clientY / Math.max(1, this.h) - 0.5) * 2;
  };

  private handlePointerLeave = (): void => {
    this.targetPointerX = 0;
    this.targetPointerY = 0;
  };

  private resize(): void {
    this.compact = window.matchMedia(COMPACT_QUERY).matches;
    this.w = Math.max(1, window.innerWidth);
    this.h = Math.max(1, window.innerHeight);
    this.dpr = Math.min(window.devicePixelRatio || 1, this.compact ? 1.5 : 2);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.build();
    if (this.reduced) {
      this.drawStatic();
    }
  }

  private build(): void {
    const { w, h, compact } = this;
    const counts = compact
      ? { stars: 64, motes: 10, feathers: 4 }
      : { stars: 150, motes: 26, feathers: 9 };

    this.stars = Array.from({ length: counts.stars }, () => {
      const bright = Math.random() < 0.07;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: bright ? rand(1.7, 2.3) : rand(0.45, 1.35),
        base: bright ? rand(0.75, 0.95) : rand(0.25, 0.72),
        speed: rand(0.35, 1.9),
        phase: Math.random() * TAU,
        color: pick(STAR_COLORS),
      };
    });

    if (this.reduced) {
      this.motes = [];
      this.feathers = [];
      this.shooting = [];
      return;
    }

    this.motes = Array.from({ length: counts.motes }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: rand(0.9, 2.3),
      vx: rand(-4, 4),
      vy: rand(-11, -3),
      sway: rand(6, 18),
      phase: Math.random() * TAU,
      alpha: rand(0.14, 0.4),
      color: pick(MOTE_COLORS),
    }));

    this.feathers = Array.from({ length: counts.feathers }, () => {
      const len = rand(9, 17);
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        len,
        width: len * rand(0.28, 0.36),
        vy: rand(10, 22),
        drift: rand(-4, 7),
        sway: rand(14, 34),
        freq: rand(0.35, 0.75),
        phase: Math.random() * TAU,
        rot: rand(-0.7, 0.7),
        rotAmp: rand(0.3, 0.7),
        rotFreq: rand(0.3, 0.65),
        alpha: rand(0.2, 0.4),
      };
    });

    this.shooting = [];
    this.nextShootingAt = this.elapsed + rand(3.5, 8);
  }

  private drawStatic(): void {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const star of this.stars) {
      const twinkle = 0.7 + 0.3 * Math.sin(star.phase);
      ctx.fillStyle = `rgb(${star.color})`;
      ctx.globalAlpha = star.base * twinkle;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  private tick = (_time: number, deltaTime: number): void => {
    if (document.hidden) return;
    const dt = Math.min(deltaTime / 1000, 0.05);
    this.elapsed += dt;

    const ease = Math.min(1, dt * 4);
    this.pointerX += (this.targetPointerX - this.pointerX) * ease;
    this.pointerY += (this.targetPointerY - this.pointerY) * ease;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    this.drawStars(ctx);
    this.drawMotes(ctx, dt);
    this.drawShooting(ctx, dt);
    this.drawFeathers(ctx, dt);
  };

  private drawStars(ctx: CanvasRenderingContext2D): void {
    const { elapsed, pointerX, pointerY } = this;
    const ox = pointerX * 7;
    const oy = pointerY * 5;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const star of this.stars) {
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * star.speed + star.phase);
      const alpha = star.base * (0.32 + 0.68 * pulse);
      const x = star.x + ox;
      const y = star.y + oy;
      ctx.fillStyle = `rgb(${star.color})`;
      if (star.r > 1.5) {
        ctx.globalAlpha = alpha * 0.16;
        ctx.beginPath();
        ctx.arc(x, y, star.r * 3.4, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x, y, star.r, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawMotes(ctx: CanvasRenderingContext2D, dt: number): void {
    const { w, h, elapsed, pointerX, pointerY } = this;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const mote of this.motes) {
      mote.x += (mote.vx + Math.sin(elapsed * 0.45 + mote.phase) * mote.sway * 0.22) * dt;
      mote.y += mote.vy * dt;
      if (mote.y < -24) {
        mote.y = h + 24;
        mote.x = Math.random() * w;
      }
      if (mote.x < -30) mote.x = w + 20;
      if (mote.x > w + 30) mote.x = -20;

      const x = mote.x + pointerX * 13 + Math.sin(elapsed * 0.5 + mote.phase) * mote.sway;
      const y = mote.y + pointerY * 9;
      const pulse = 0.62 + 0.38 * Math.sin(elapsed * 0.85 + mote.phase * 1.6);
      const alpha = mote.alpha * pulse;
      ctx.fillStyle = `rgb(${mote.color})`;
      ctx.globalAlpha = alpha * 0.22;
      ctx.beginPath();
      ctx.arc(x, y, mote.r * 3.8, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x, y, mote.r, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawShooting(ctx: CanvasRenderingContext2D, dt: number): void {
    const { w, h, elapsed } = this;
    if (elapsed >= this.nextShootingAt) {
      this.nextShootingAt = elapsed + (this.compact ? rand(9, 16) : rand(5.5, 12));
      const fromRight = Math.random() > 0.3;
      const speed = rand(520, 760);
      const dir = fromRight ? -1 : 1;
      this.shooting.push({
        x: (fromRight ? rand(0.42, 0.95) : rand(0.05, 0.58)) * w,
        y: rand(0.04, 0.3) * h,
        vx: dir * speed * rand(0.86, 1),
        vy: speed * rand(0.3, 0.46),
        age: 0,
        life: rand(0.85, 1.3),
      });
    }

    if (this.shooting.length === 0) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for (let i = this.shooting.length - 1; i >= 0; i -= 1) {
      const star = this.shooting[i];
      if (!star) continue;
      star.age += dt;
      star.x += star.vx * dt;
      star.y += star.vy * dt;
      const progress = star.age / star.life;
      if (progress >= 1) {
        this.shooting.splice(i, 1);
        continue;
      }
      const fade = Math.sin(Math.PI * progress);
      const speed = Math.hypot(star.vx, star.vy) || 1;
      const tail = 120 + 90 * Math.abs(star.vx / 700);
      const tx = star.x - (star.vx / speed) * tail;
      const ty = star.y - (star.vy / speed) * tail;
      const gradient = ctx.createLinearGradient(star.x, star.y, tx, ty);
      gradient.addColorStop(0, `rgba(255, 255, 255, ${0.95 * fade})`);
      gradient.addColorStop(0.25, `rgba(200, 212, 255, ${0.6 * fade})`);
      gradient.addColorStop(1, "rgba(180, 196, 255, 0)");
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(star.x, star.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      ctx.fillStyle = `rgba(243, 241, 255, ${0.28 * fade})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, 5.5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 255, 255, ${0.95 * fade})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, 1.7, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawFeathers(ctx: CanvasRenderingContext2D, dt: number): void {
    const { w, h, elapsed, pointerX, pointerY } = this;
    ctx.save();
    for (const feather of this.feathers) {
      feather.y += feather.vy * dt;
      feather.x += (feather.drift + Math.sin(elapsed * feather.freq + feather.phase) * 6) * dt;
      if (feather.y > h + 46) {
        feather.y = rand(-110, -30);
        feather.x = Math.random() * w;
      }
      if (feather.x < -60) feather.x = w + 40;
      if (feather.x > w + 60) feather.x = -40;

      const x = feather.x + Math.sin(elapsed * feather.freq + feather.phase) * feather.sway + pointerX * 18;
      const y = feather.y + pointerY * 11;
      const rotation = feather.rot + Math.sin(elapsed * feather.rotFreq + feather.phase * 1.7) * feather.rotAmp;
      const L = feather.len;
      const W = feather.width;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = "rgb(214, 220, 255)";
      ctx.globalAlpha = feather.alpha;
      ctx.beginPath();
      ctx.moveTo(0, -L);
      ctx.bezierCurveTo(W * 1.15, -L * 0.42, W * 0.88, L * 0.34, 0, L * 0.62);
      ctx.bezierCurveTo(-W * 0.92, L * 0.3, -W * 0.72, -L * 0.4, 0, -L);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgb(243, 241, 255)";
      ctx.globalAlpha = feather.alpha * 0.85;
      ctx.lineWidth = Math.max(0.55, L * 0.055);
      ctx.beginPath();
      ctx.moveTo(0, -L * 0.98);
      ctx.quadraticCurveTo(L * 0.09, -L * 0.08, 0, L * 0.82);
      ctx.stroke();

      ctx.globalAlpha = feather.alpha * 0.45;
      ctx.lineWidth = Math.max(0.45, L * 0.04);
      ctx.beginPath();
      ctx.moveTo(0, -L * 0.92);
      ctx.strokeStyle = "rgb(255, 255, 255)";
      ctx.lineTo(0, L * 0.6);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
}

/* ------------------------------------------------------------------ */
/* Moon shatter                                                        */
/* ------------------------------------------------------------------ */

interface ShardState {
  el: SVGGElement;
  floatEl: SVGGElement;
  edgeEl: SVGPathElement | null;
  compact: boolean;
  x: number;
  y: number;
  rot: number;
  scale: number;
  cx: number;
  cy: number;
  phase: number;
  speed: number;
  amp: number;
  rotAmp: number;
}

function num(value: string | undefined, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function initMoon(root: HTMLElement): void {
  const base = root.querySelector<SVGGElement>("[data-moon-base]");
  const shardsGroup = root.querySelector<SVGGElement>("[data-moon-shards]");
  const halo = root.querySelector<HTMLElement>("[data-moon-halo]");
  if (!base || !shardsGroup) return;

  const shards: ShardState[] = Array.from(
    root.querySelectorAll<SVGGElement>("[data-shard]"),
  ).map((el) => {
    const floatEl = el.querySelector<SVGGElement>(".moon-shard__float");
    return {
      el,
      floatEl: floatEl ?? el,
      edgeEl: el.querySelector<SVGPathElement>(".moon-shard__edge"),
      compact: el.dataset.compact === "hide",
      x: num(el.dataset.x),
      y: num(el.dataset.y),
      rot: num(el.dataset.rot),
      scale: num(el.dataset.scale, 1),
      cx: num(el.dataset.cx, 300),
      cy: num(el.dataset.cy, 300),
      phase: num(el.dataset.phase),
      speed: num(el.dataset.speed, 0.3),
      amp: num(el.dataset.amp, 6),
      rotAmp: num(el.dataset.rotamp, 2),
    };
  });
  if (shards.length === 0) return;

  let activeShards: ShardState[] = shards;
  let progress = 0;
  let floatsSettled = false;

  const mm = gsap.matchMedia();
  mm.add(
    {
      compact: COMPACT_QUERY,
      desktop: "(min-width: 641px)",
    },
    (context) => {
      const conditions = context.conditions as
        | { compact?: boolean; desktop?: boolean }
        | undefined;
      const isCompact = conditions?.compact === true;
      activeShards = isCompact ? shards.filter((shard) => !shard.compact) : shards;
      floatsSettled = false;
      progress = 0;

      const targets = activeShards.map((shard) => shard.el);
      const edges = activeShards
        .map((shard) => shard.edgeEl)
        .filter((edge): edge is SVGPathElement => edge !== null);

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progress = self.progress;
          },
        },
      });

      timeline
        .to(base, { opacity: 0, duration: 0.07 }, 0)
        .to(
          shardsGroup,
          { opacity: 0.44, duration: 0.62, ease: "sine.inOut" },
          0.24,
        )
        .to(
          edges,
          { opacity: 1, duration: 0.3, stagger: 0.006 },
          0.08,
        )
        .fromTo(
          targets,
          { x: 0, y: 0, rotation: 0, scale: 1 },
          {
            x: (index: number) => activeShards[index]?.x ?? 0,
            y: (index: number) => activeShards[index]?.y ?? 0,
            rotation: (index: number) => activeShards[index]?.rot ?? 0,
            scale: (index: number) => activeShards[index]?.scale ?? 1,
            duration: 1,
            ease: "power1.out",
            stagger: { each: 0.008, from: "start" },
          },
          0,
        );

      if (halo) {
        timeline.to(
          halo,
          { scale: 1.24, opacity: 0.42, duration: 0.95, ease: "sine.out" },
          0,
        );
      }

      gsap.set(base, { opacity: 1 });
      gsap.set(shardsGroup, { opacity: 1 });
      gsap.set(edges, { opacity: 0 });
      gsap.set(targets, { x: 0, y: 0, rotation: 0, scale: 1 });
      if (halo) gsap.set(halo, { scale: 1, opacity: 1 });

      ScrollTrigger.refresh();
    },
  );

  gsap.ticker.add((time) => {
    const weight = smoothstep(0.52, 0.88, progress);
    if (weight <= 0.0001) {
      if (!floatsSettled) {
        for (const shard of shards) {
          shard.floatEl.removeAttribute("transform");
        }
        floatsSettled = true;
      }
      return;
    }
    floatsSettled = false;
    for (const shard of activeShards) {
      const fx = Math.sin(time * shard.speed + shard.phase) * shard.amp * weight;
      const fy =
        Math.cos(time * shard.speed * 0.82 + shard.phase * 1.3) *
        shard.amp *
        0.8 *
        weight;
      const fr =
        Math.sin(time * shard.speed * 0.7 + shard.phase * 0.7) *
        shard.rotAmp *
        weight;
      shard.floatEl.setAttribute(
        "transform",
        `translate(${fx.toFixed(2)} ${fy.toFixed(2)}) rotate(${fr.toFixed(2)} ${shard.cx} ${shard.cy})`,
      );
    }
  });
}

/* ------------------------------------------------------------------ */
/* Scroll + mouse parallax                                             */
/* ------------------------------------------------------------------ */

function initParallax(root: HTMLElement): void {
  const layers = Array.from(
    root.querySelectorAll<HTMLElement>("[data-scroll-depth]"),
  );
  const isCompact = window.matchMedia(COMPACT_QUERY).matches;
  const scrollScale = isCompact ? 0.55 : 1;

  for (const layer of layers) {
    const depth = num(layer.dataset.scrollDepth, 0);
    if (depth === 0) continue;
    gsap.fromTo(
      layer,
      { y: 0 },
      {
        y: depth * scrollScale,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
  }

  const mouseLayers = Array.from(
    root.querySelectorAll<HTMLElement>("[data-mouse-layer]"),
  ).map((el) => ({
    xTo: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3" }),
    yTo: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3" }),
    factor: num(el.dataset.mouseLayer, 0) * (isCompact ? 0.4 : 1),
  }));
  if (mouseLayers.length === 0) return;

  const handleMove = (event: PointerEvent): void => {
    if (event.pointerType !== "mouse") return;
    const nx = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    const ny = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    for (const layer of mouseLayers) {
      layer.xTo(-nx * layer.factor);
      layer.yTo(-ny * layer.factor * 0.7);
    }
  };
  const handleLeave = (): void => {
    for (const layer of mouseLayers) {
      layer.xTo(0);
      layer.yTo(0);
    }
  };

  window.addEventListener("pointermove", handleMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", handleLeave);
  window.addEventListener("blur", handleLeave);
}

/* ------------------------------------------------------------------ */
/* Smooth scroll (Lenis) synced with GSAP ScrollTrigger                */
/* ------------------------------------------------------------------ */

function initSmoothScroll(): void {
  const lenis = new Lenis({
    autoRaf: false,
    smoothWheel: true,
    syncTouch: false,
    wheelMultiplier: 0.9,
    lerp: 0.09,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // In-page anchors: resolve the absolute document position from layout and
  // hand an explicit pixel target to Lenis, so clicks mid-scroll stay exact.
  document.addEventListener("click", (event) => {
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
    const targetEl = event.target instanceof Element ? event.target : null;
    const anchor = targetEl?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href === "#" || href === "#main") return;

    let target: Element | null = null;
    try {
      target = document.querySelector(href);
    } catch {
      return;
    }
    if (!target) return;

    event.preventDefault();
    const destination =
      href === "#top"
        ? 0
        : Math.max(0, target.getBoundingClientRect().top + window.scrollY);
    lenis.scrollTo(destination, {
      duration: 1.1,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
    });
    if (window.location.hash !== href) {
      window.history.pushState(null, "", href);
    }
  });

  const skipLink = document.querySelector<HTMLAnchorElement>(".skip-link");
  skipLink?.addEventListener(
    "click",
    (event) => {
      const main = document.getElementById("main");
      if (!main) return;
      event.preventDefault();
      event.stopPropagation();
      main.focus();
    },
    true,
  );

  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });
}

/* ------------------------------------------------------------------ */
/* Entry point                                                         */
/* ------------------------------------------------------------------ */

let booted = false;

export function initBackdrop(): void {
  if (booted) return;
  const root = document.querySelector<HTMLElement>("[data-backdrop]");
  if (!root) return;
  booted = true;

  const reduced = window.matchMedia(REDUCE_QUERY).matches;
  root.dataset.motion = reduced ? "reduced" : "full";

  const canvas = root.querySelector<HTMLCanvasElement>("[data-particles]");
  if (canvas) {
    try {
      const field = new ParticleField(canvas, reduced);
      field.start();
    } catch {
      /* Canvas unavailable: CSS backdrop still carries the scene. */
    }
  }

  if (reduced) return;

  initSmoothScroll();
  initMoon(root);
  initParallax(root);

  ScrollTrigger.refresh();
}
