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

type FeatherDepth = 0 | 1 | 2;

interface Feather {
  x: number;
  y: number;
  len: number;
  halfWidth: number;
  depth: FeatherDepth;
  vy: number;
  drift: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  tilt: number;
  spin: number;
  rockAmp: number;
  rockFreq: number;
  curl: number;
  alpha: number;
  notchA: number;
  notchB: number;
  tint: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
}

interface MoonDisc {
  x: number;
  y: number;
  r: number;
}

const STAR_COLORS = [
  "255, 253, 255",
  "255, 253, 255",
  "206, 224, 255",
  "235, 224, 255",
] as const;

const MOTE_COLORS = ["228, 212, 255", "192, 210, 255", "255, 253, 255"] as const;

const FEATHER_TINTS = [
  "242, 246, 255",
  "226, 238, 255",
  "252, 250, 255",
] as const;

const FEATHER_DEPTHS: Record<FeatherDepth, { lenMin: number; lenSpan: number; alphaMin: number; alphaSpan: number }> = {
  0: { lenMin: 18, lenSpan: 8, alphaMin: 0.36, alphaSpan: 0.1 },
  1: { lenMin: 27, lenSpan: 10, alphaMin: 0.46, alphaSpan: 0.12 },
  2: { lenMin: 38, lenSpan: 15, alphaMin: 0.56, alphaSpan: 0.12 },
};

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
  private moon: MoonDisc | null = null;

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

    const moonEl = document.querySelector<HTMLElement>(".backdrop__moon");
    if (moonEl) {
      const rect = moonEl.getBoundingClientRect();
      this.moon = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        r: (rect.width / 2) * 1.04,
      };
    } else {
      this.moon = null;
    }

    this.build();
    if (this.reduced) {
      this.drawStatic();
    }
  }

  private build(): void {
    const { w, h, compact } = this;
    const counts = compact
      ? { stars: 58, motes: 8, feathers: 4 }
      : { stars: 128, motes: 20, feathers: 8 };

    this.stars = Array.from({ length: counts.stars }, () => {
      const bright = Math.random() < 0.07;
      return {
        x: Math.random() * w,
        y: Math.random() * h * 0.72,
        r: bright ? rand(1.5, 2.1) : rand(0.4, 1.25),
        base: bright ? rand(0.74, 0.94) : rand(0.24, 0.68),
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
      r: rand(0.8, 2.1),
      vx: rand(-4, 4),
      vy: rand(-11, -3),
      sway: rand(6, 18),
      phase: Math.random() * TAU,
      alpha: rand(0.12, 0.34),
      color: pick(MOTE_COLORS),
    }));

    const depthPool: readonly FeatherDepth[] = compact
      ? [1, 2, 1, 0]
      : [0, 0, 0, 1, 1, 1, 2, 2];

    this.feathers = Array.from({ length: counts.feathers }, (_unused, index) => {
      const depth = depthPool[index] ?? 1;
      const cfg = FEATHER_DEPTHS[depth];
      const len = rand(cfg.lenMin, cfg.lenMin + cfg.lenSpan);
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        len,
        halfWidth: len * rand(0.12, 0.16),
        depth,
        vy:
          depth === 2
            ? rand(25, 34)
            : depth === 1
              ? rand(18, 26)
              : rand(12, 18),
        drift: rand(1.5, 6),
        swayAmp:
          depth === 2
            ? rand(34, 56)
            : depth === 1
              ? rand(24, 42)
              : rand(14, 28),
        swayFreq: rand(0.36, 0.62),
        phase: Math.random() * TAU,
        tilt: rand(-0.5, 0.5),
        spin: rand(-0.1, 0.12),
        rockAmp: rand(0.26, 0.5),
        rockFreq: rand(0.5, 0.85),
        curl: Math.random() < 0.5 ? rand(-1, -0.45) : rand(0.45, 1),
        alpha: rand(cfg.alphaMin, cfg.alphaMin + cfg.alphaSpan),
        notchA: rand(0.26, 0.38),
        notchB: rand(0.52, 0.64),
        tint: pick(FEATHER_TINTS),
      };
    }).sort((a, b) => a.depth - b.depth);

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

  private isInsideMoon(x: number, y: number, margin = 1): boolean {
    const moon = this.moon;
    if (!moon) return false;
    const dx = x - moon.x;
    const dy = y - moon.y;
    const r = moon.r * margin;
    return dx * dx + dy * dy < r * r;
  }

  private drawStars(ctx: CanvasRenderingContext2D): void {
    const { elapsed, pointerX, pointerY } = this;
    const ox = pointerX * 7;
    const oy = pointerY * 5;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const star of this.stars) {
      const x = star.x + ox;
      const y = star.y + oy;
      if (this.isInsideMoon(x, y)) continue;
      const pulse = 0.5 + 0.5 * Math.sin(elapsed * star.speed + star.phase);
      const alpha = star.base * (0.32 + 0.68 * pulse);
      ctx.fillStyle = `rgb(${star.color})`;
      if (star.r > 1.45) {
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
      gradient.addColorStop(0.25, `rgba(214, 228, 255, ${0.6 * fade})`);
      gradient.addColorStop(1, "rgba(192, 210, 255, 0)");
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(star.x, star.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      ctx.fillStyle = `rgba(246, 248, 255, ${0.28 * fade})`;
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
    for (const feather of this.feathers) {
      feather.x += feather.drift * dt;
      feather.y += feather.vy * dt;
      if (feather.y > h + 90) {
        feather.y = rand(-140, -50);
        feather.x = Math.random() * w;
        feather.phase = Math.random() * TAU;
      }
      if (feather.x > w + 110) feather.x = -90;
      if (feather.x < -110) feather.x = w + 90;

      const sway = Math.sin(elapsed * feather.swayFreq + feather.phase);
      const x =
        feather.x +
        sway * feather.swayAmp +
        pointerX * (6 + feather.depth * 3);
      const y = feather.y + pointerY * (4 + feather.depth * 2.5);
      const rotation =
        feather.tilt +
        elapsed * feather.spin +
        Math.sin(elapsed * feather.rockFreq + feather.phase * 1.3) *
          feather.rockAmp;

      this.drawFeather(ctx, x, y, feather, rotation);
    }
  }

  private drawFeather(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    feather: Feather,
    rotation: number,
  ): void {
    const L = feather.len;
    const hw = feather.halfWidth;
    const tStart = 0.03;
    const tEnd = 0.8;
    const samples = feather.depth === 0 ? 14 : 20;
    const curl = feather.curl;

    // Soft luminous halo around the feather.
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalCompositeOperation = "lighter";
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, L * 0.68);
    halo.addColorStop(0, `rgba(${feather.tint}, ${0.22 * feather.alpha})`);
    halo.addColorStop(0.45, `rgba(${feather.tint}, ${0.09 * feather.alpha})`);
    halo.addColorStop(1, `rgba(${feather.tint}, 0)`);
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, L * 0.68, 0, TAU);
    ctx.fill();
    ctx.restore();

    const pointAt = (t: number): [number, number] => {
      const controlX = curl * L * 0.16;
      const endX = -curl * L * 0.04;
      const px = 2 * (1 - t) * t * controlX + t * t * endX;
      const py = L * (t - 0.5);
      return [px, py];
    };
    const tangentAt = (t: number): [number, number] => {
      const controlX = curl * L * 0.16;
      const endX = -curl * L * 0.04;
      const dx = 2 * (1 - 2 * t) * controlX + 2 * t * endX;
      const dy = L;
      const len = Math.hypot(dx, dy) || 1;
      return [dx / len, dy / len];
    };
    const widthAt = (t: number): number => {
      const span = (t - 0.02) / (tEnd - 0.02);
      if (span <= 0 || span >= 1) return 0;
      const base = Math.sin(Math.PI * Math.pow(span, 0.8));
      let w = hw * Math.pow(Math.max(0, base), 0.72) * (0.86 + 0.22 * (1 - span));
      const notch = (center: number): number => {
        const d = Math.abs(t - center);
        return d < 0.032 ? 1 - 0.5 * (1 - d / 0.032) : 1;
      };
      w *= notch(feather.notchA) * notch(feather.notchB);
      return Math.max(0, w);
    };

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    // Vane silhouette: slender, notched, asymmetric soft edges.
    const rightEdge: Array<[number, number]> = [];
    const leftEdge: Array<[number, number]> = [];
    for (let i = 0; i <= samples; i += 1) {
      const t = tStart + ((tEnd - tStart) * i) / samples;
      const [px, py] = pointAt(t);
      const [tx, ty] = tangentAt(t);
      const nx = ty;
      const ny = -tx;
      const w = widthAt(t);
      rightEdge.push([px + nx * w, py + ny * w]);
      leftEdge.push([px - nx * w * 0.86, py - ny * w * 0.86]);
    }

    const traceVane = (): void => {
      const first = rightEdge[0];
      if (!first) return;
      ctx.beginPath();
      ctx.moveTo(first[0], first[1]);
      for (let i = 1; i < rightEdge.length; i += 1) {
        const pt = rightEdge[i];
        if (pt) ctx.lineTo(pt[0], pt[1]);
      }
      for (let i = leftEdge.length - 1; i >= 0; i -= 1) {
        const pt = leftEdge[i];
        if (pt) ctx.lineTo(pt[0], pt[1]);
      }
      ctx.closePath();
    };

    traceVane();
    const vaneGradient = ctx.createLinearGradient(-hw, -L * 0.5, hw, L * 0.5);
    vaneGradient.addColorStop(0, "rgba(255, 255, 255, 0.94)");
    vaneGradient.addColorStop(0.4, `rgba(${feather.tint}, 0.8)`);
    vaneGradient.addColorStop(0.76, "rgba(202, 224, 255, 0.62)");
    vaneGradient.addColorStop(1, "rgba(170, 200, 255, 0.34)");
    ctx.globalAlpha = feather.alpha;
    ctx.fillStyle = vaneGradient;
    ctx.fill();
    ctx.lineWidth = 0.55;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.26)";
    ctx.stroke();

    // Fine soft barbs fanning from the rachis toward the tip.
    const barbPairs = feather.depth === 0 ? 11 : 15;
    ctx.lineCap = "round";
    for (let side = 0; side < 2; side += 1) {
      const sign = side === 0 ? 1 : -1;
      const sideScale = side === 0 ? 1 : 0.86;
      for (let i = 0; i < barbPairs; i += 1) {
        const t = tStart + 0.03 + ((tEnd - tStart - 0.05) * i) / Math.max(1, barbPairs - 1);
        const [px, py] = pointAt(t);
        const [tx, ty] = tangentAt(t);
        const nx = ty;
        const ny = -tx;
        const w = widthAt(t) * sideScale;
        if (w < 0.55) continue;
        const sweep = L * (0.055 + 0.045 * Math.sin(t * Math.PI));
        const ex = px + nx * sign * w * 0.98 - tx * sweep;
        const ey = py + ny * sign * w * 0.98 - ty * sweep;
        const mx = px + nx * sign * w * 0.55 - tx * sweep * 0.25;
        const my = py + ny * sign * w * 0.55 - ty * sweep * 0.25;

        ctx.globalAlpha = feather.alpha * (0.42 + 0.18 * (1 - t));
        ctx.strokeStyle = "rgb(244, 248, 255)";
        ctx.lineWidth = Math.max(0.45, L * 0.011);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.quadraticCurveTo(mx, my, ex, ey);
        ctx.stroke();

        // Shorter inner barb glint for fine texture.
        ctx.globalAlpha = feather.alpha * 0.34;
        ctx.lineWidth = Math.max(0.35, L * 0.007);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px + nx * sign * w * 0.52 - tx * sweep * 0.2, py + ny * sign * w * 0.52 - ty * sweep * 0.2);
        ctx.stroke();
      }
    }

    // Curved rachis and bare quill extending past the vane.
    const traceQuill = (from: number, to: number): void => {
      const steps = 14;
      ctx.beginPath();
      for (let i = 0; i <= steps; i += 1) {
        const t = from + ((to - from) * i) / steps;
        const [px, py] = pointAt(t);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    };

    ctx.globalAlpha = feather.alpha * 0.82;
    ctx.strokeStyle = "rgb(255, 253, 255)";
    ctx.lineWidth = Math.max(0.65, L * 0.018);
    traceQuill(0.02, 0.82);

    ctx.globalAlpha = feather.alpha * 0.92;
    ctx.strokeStyle = "rgb(255, 255, 255)";
    ctx.lineWidth = Math.max(0.75, L * 0.022);
    traceQuill(0.78, 1.01);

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
  sheenEl: SVGPathElement | null;
  compact: boolean;
  depth: number;
  x: number;
  y: number;
  rot: number;
  scale: number;
  opacity: number;
  sheen: number;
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
      sheenEl: el.querySelector<SVGPathElement>(".moon-shard__sheen"),
      compact: el.dataset.compact === "hide",
      depth: num(el.dataset.depth, 1),
      x: num(el.dataset.x),
      y: num(el.dataset.y),
      rot: num(el.dataset.rot),
      scale: num(el.dataset.scale, 1),
      opacity: num(el.dataset.opacity, 0.5),
      sheen: num(el.dataset.sheen, 0.24),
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
      const sheens = activeShards
        .map((shard) => shard.sheenEl)
        .filter((sheen): sheen is SVGPathElement => sheen !== null);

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
        .to(base, { opacity: 0, duration: 0.06 }, 0)
        .to(
          targets,
          {
            x: (index: number) => activeShards[index]?.x ?? 0,
            y: (index: number) => activeShards[index]?.y ?? 0,
            rotation: (index: number) => activeShards[index]?.rot ?? 0,
            scale: (index: number) => activeShards[index]?.scale ?? 1,
            opacity: (index: number) => activeShards[index]?.opacity ?? 0.5,
            duration: 1,
            ease: "power1.out",
            stagger: { each: 0.007, from: "start" },
          },
          0,
        )
        .to(edges, { opacity: 1, duration: 0.28, stagger: 0.006 }, 0.06)
        .to(
          sheens,
          {
            opacity: (index: number) => activeShards[index]?.sheen ?? 0.24,
            duration: 0.58,
            ease: "sine.out",
          },
          0.14,
        );

      if (halo) {
        timeline.to(
          halo,
          { scale: 1.26, opacity: 0.42, duration: 0.95, ease: "sine.out" },
          0,
        );
      }

      gsap.set(base, { opacity: 1 });
      gsap.set(shardsGroup, { opacity: 1 });
      gsap.set(edges, { opacity: 0 });
      gsap.set(sheens, { opacity: 0 });
      gsap.set(targets, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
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
