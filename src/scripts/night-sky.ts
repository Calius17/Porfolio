type Tone = "frost" | "moon" | "lavender";

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  tone: Tone;
  glint: boolean;
}

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  bobSpeed: number;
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

const TAU = Math.PI * 2;
const TONES: readonly Tone[] = ["frost", "moon", "lavender"];
const TONE_COLORS: Record<Tone, string> = {
  frost: "243, 241, 255",
  moon: "180, 196, 255",
  lavender: "220, 200, 255",
};

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function pickTone(): Tone {
  return TONES[Math.floor(Math.random() * TONES.length)] ?? "moon";
}

/**
 * Ambient night sky: slowly twinkling stars, drifting fireflies, and the
 * occasional shooting star. Animation is paused while the tab is hidden and
 * replaced with a static star field when reduced motion is requested.
 */
export function initNightSky(): void {
  const canvas = document.querySelector<HTMLCanvasElement>("#night-sky");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  if (!context) return;

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  let reduced = motionQuery.matches;
  let width = 1;
  let height = 1;
  let dpr = 1;
  let rafId: number | null = null;
  let lastFrame = 0;
  let elapsed = 0;
  let resizeTimer: number | undefined;
  let stars: Star[] = [];
  let fireflies: Firefly[] = [];
  let shootingStar: ShootingStar | null = null;
  let nextShootAt = randomBetween(4, 9);

  const rebuild = (): void => {
    const starCount = Math.min(
      170,
      Math.max(46, Math.round((width * height) / 10_000)),
    );

    stars = [];
    for (let index = 0; index < starCount; index += 1) {
      const depth = Math.random();
      stars.push({
        x: Math.random() * width,
        y: Math.pow(Math.random(), 1.35) * height,
        radius: randomBetween(0.45, 1.15) + depth * 0.6,
        baseAlpha: randomBetween(0.26, 0.78) * (0.6 + depth * 0.4),
        speed: randomBetween(0.35, 1.5),
        phase: randomBetween(0, TAU),
        tone: pickTone(),
        glint: depth > 0.93,
      });
    }

    const fireflyCount = Math.min(16, Math.max(6, Math.round(width / 105)));
    fireflies = [];
    for (let index = 0; index < fireflyCount; index += 1) {
      const angle = randomBetween(0, TAU);
      const speed = randomBetween(4, 13);
      fireflies.push({
        x: randomBetween(0, width),
        y: randomBetween(height * 0.28, height * 0.96),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.55,
        radius: randomBetween(1.15, 2.1),
        phase: randomBetween(0, TAU),
        bobSpeed: randomBetween(0.5, 1.15),
        alpha: randomBetween(0.36, 0.72),
      });
    }
  };

  const draw = (): void => {
    context.clearRect(0, 0, width, height);

    for (const star of stars) {
      const pulse = 0.62 + 0.38 * Math.sin(elapsed * star.speed + star.phase);
      const alpha = star.baseAlpha * pulse;
      if (alpha <= 0.01) continue;

      const color = TONE_COLORS[star.tone];
      context.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
      context.beginPath();
      context.arc(star.x, star.y, star.radius, 0, TAU);
      context.fill();

      if (star.glint) {
        const ray = star.radius * (3.4 + 0.5 * pulse);
        context.strokeStyle = `rgba(${color}, ${(alpha * 0.36).toFixed(3)})`;
        context.lineWidth = 0.7;
        context.beginPath();
        context.moveTo(star.x - ray, star.y);
        context.lineTo(star.x + ray, star.y);
        context.moveTo(star.x, star.y - ray);
        context.lineTo(star.x, star.y + ray);
        context.stroke();
      }
    }

    for (const firefly of fireflies) {
      const x = firefly.x + Math.sin(elapsed * 0.55 + firefly.phase) * 16;
      const y = firefly.y + Math.cos(elapsed * 0.45 + firefly.phase * 1.3) * 12;
      const pulse = 0.55 + 0.45 * Math.sin(elapsed * firefly.bobSpeed + firefly.phase);
      const alpha = firefly.alpha * (0.4 + 0.6 * pulse);
      const glowRadius = firefly.radius * 7.5;

      const glow = context.createRadialGradient(x, y, 0, x, y, glowRadius);
      glow.addColorStop(0, `rgba(243, 241, 255, ${(alpha * 0.9).toFixed(3)})`);
      glow.addColorStop(0.22, `rgba(220, 200, 255, ${(alpha * 0.4).toFixed(3)})`);
      glow.addColorStop(0.58, `rgba(180, 196, 255, ${(alpha * 0.12).toFixed(3)})`);
      glow.addColorStop(1, "rgba(180, 196, 255, 0)");

      context.fillStyle = glow;
      context.beginPath();
      context.arc(x, y, glowRadius, 0, TAU);
      context.fill();

      context.fillStyle = `rgba(243, 241, 255, ${Math.min(1, alpha * 1.15).toFixed(3)})`;
      context.beginPath();
      context.arc(x, y, firefly.radius * 0.62, 0, TAU);
      context.fill();
    }

    if (shootingStar) {
      const progress = Math.min(1, shootingStar.age / shootingStar.life);
      const fade = Math.sin(Math.PI * progress);
      const tailX = shootingStar.x - shootingStar.vx * 0.13;
      const tailY = shootingStar.y - shootingStar.vy * 0.13;
      const trail = context.createLinearGradient(
        shootingStar.x,
        shootingStar.y,
        tailX,
        tailY,
      );

      trail.addColorStop(0, `rgba(243, 241, 255, ${(fade * 0.85).toFixed(3)})`);
      trail.addColorStop(0.35, `rgba(180, 196, 255, ${(fade * 0.35).toFixed(3)})`);
      trail.addColorStop(1, "rgba(180, 196, 255, 0)");

      context.strokeStyle = trail;
      context.lineWidth = 1.5;
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(tailX, tailY);
      context.lineTo(shootingStar.x, shootingStar.y);
      context.stroke();
    }
  };

  const update = (delta: number): void => {
    for (const firefly of fireflies) {
      firefly.x += firefly.vx * delta;
      firefly.y += firefly.vy * delta;

      if (firefly.x < -30) firefly.x = width + 30;
      else if (firefly.x > width + 30) firefly.x = -30;
      if (firefly.y < height * 0.12) firefly.y = height * 0.95;
      else if (firefly.y > height + 24) firefly.y = height * 0.25;
    }

    if (shootingStar) {
      shootingStar.age += delta;
      shootingStar.x += shootingStar.vx * delta;
      shootingStar.y += shootingStar.vy * delta;
      if (shootingStar.age >= shootingStar.life) {
        shootingStar = null;
      }
    }

    if (!shootingStar && elapsed >= nextShootAt) {
      const angle = randomBetween(Math.PI * 0.72, Math.PI * 0.82);
      const speed = randomBetween(280, 430);
      shootingStar = {
        x: randomBetween(width * 0.3, width * 0.92),
        y: randomBetween(height * 0.04, Math.max(height * 0.1, height * 0.3)),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        age: 0,
        life: randomBetween(0.7, 1.05),
      };
      nextShootAt = elapsed + randomBetween(9, 18);
    }
  };

  const tick = (now: number): void => {
    if (rafId === null) return;

    const delta = Math.min(Math.max((now - lastFrame) / 1000, 0), 0.05);
    lastFrame = now;
    elapsed += delta;

    update(delta);
    draw();

    rafId = window.requestAnimationFrame(tick);
  };

  const start = (): void => {
    if (rafId !== null || reduced || document.hidden) return;
    lastFrame = performance.now();
    rafId = window.requestAnimationFrame(tick);
  };

  const stop = (): void => {
    if (rafId === null) return;
    window.cancelAnimationFrame(rafId);
    rafId = null;
  };

  const resize = (): void => {
    width = Math.max(window.innerWidth, 1);
    height = Math.max(window.innerHeight, 1);
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    rebuild();
    draw();
  };

  const handleVisibility = (): void => {
    if (document.hidden) stop();
    else start();
  };

  const handleMotionPreference = (event: MediaQueryListEvent): void => {
    reduced = event.matches;
    if (reduced) {
      stop();
      shootingStar = null;
      draw();
    } else {
      start();
    }
  };

  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 120);
  });

  document.addEventListener("visibilitychange", handleVisibility);
  motionQuery.addEventListener("change", handleMotionPreference);

  resize();
  start();
}
