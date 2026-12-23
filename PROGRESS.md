# Progress

Last updated: 2026-12-23

## Current state

The portfolio is an animated, single-page site over a fixed moonlit backdrop. Content
stays fully visible without JavaScript, and reduced motion keeps the scene still with the
moon whole.

- **Page composition**: `src/pages/index.astro` renders `<Backdrop />` (fixed,
  `aria-hidden`) followed by `.site`, whose `<main>` contains `Hero`, `Projects`, `About`,
  `Journey`, `Skills`, `Contact`, then `Footer`.
- **Fixed backdrop (`src/components/Backdrop.astro`, `src/styles/backdrop.css`)**:
  - Base gradient sky with sparse static CSS star dots (fallback without JS) under one
    particle `<canvas>`.
  - Inline SVG full moon built from 24 deterministic Voronoi shards (largest-first) that
    tile the 600×600 moon disc exactly. Craters live in one shared `<g id="moonBody">`
    clipped per shard via `clipPath`, so they continue seamlessly across pieces. A whole
    base moon underlay sits under the shards to hide hairline seams while intact. Phones
    (≤640px) keep the 14 largest shards; the rest are `display: none`.
  - Existing mist-softened clouds, three ridge SVG layers, and torii silhouette moved from
    `Hero.astro` into the fixed scene. Ridges stay anchored to the viewport bottom; near
    ridge scales to `27vw` at ≤420px as before so the torii stays in frame.
  - Two drifting mist bands and cloud bands use slow CSS keyframes (`cloud-drift`,
    `mist-drift-far`, `mist-drift-near`); the scrim and responsive gradients moved from
    `hero.css`.
- **Motion (`src/scripts/motion.ts`, GSAP 3.15.1 + ScrollTrigger + Lenis 1.3.32)**:
  - **Moon shatter**: a GSAP timeline tied to ScrollTrigger `trigger: "#top"`,
    `start: "top top"`, `end: "bottom top"`, `scrub: true` (direct, no smoothing). Base
    moon fades out in the first 7% of scroll; shards get per-shard `x`, `y`, `rotation`,
    `scale` (deterministic drift data computed in frontmatter), edge glow fades in, shard
    group dims to `opacity: 0.44` so fragments stay faint behind content, and the halo
    expands/fades. Scrolling back to the top returns every shard to the exact identity
    transform.
  - **Idle float**: once apart, a GSAP ticker updates each shard's inner `.moon-shard__float`
    group with a gentle `translate`/`rotate` weighted by `smoothstep(0.52, 0.88, progress)`,
    so floats fade to zero and reset when the moon reassembles.
  - **Phones**: `gsap.matchMedia()` builds the shard timeline for 14 shards below 641px
    and all 24 above; CSS hides the compact-hidden shards.
  - **Particles**: one canvas, one loop on `gsap.ticker` (skips when `document.hidden`).
    Draws twinkling stars, drifting light motes, slowly falling swaying feathers, and an
    occasional shooting star. Counts: desktop 150 stars / 26 motes / 9 feathers; phones
    (≤640px) 64 / 10 / 4. DPR capped at 2 (1.5 on phones). Pointer drives subtle internal
    particle parallax.
  - **Parallax**: mouse parallax via `gsap.quickTo` on each layer's `.backdrop__inner`
    (pointer type mouse only); scroll parallax on `.backdrop__layer` via ScrollTrigger
    `scrub` (clouds, moon, ridges, mist at different depths; depths reduced on phones).
  - **Smooth scroll**: Lenis (`smoothWheel`, lerp 0.09, `autoRaf: false`) driven by the GSAP
    ticker and synced to `ScrollTrigger.update`. In-page anchors are handled manually with
    absolute pixel targets and `history.pushState` (works mid-scroll too, no overshoot);
    `.skip-link` focuses `main#main` directly.
  - **Reduced motion**: `[data-motion="reduced"]`, no Lenis, no shatter/float/parallax
    tweens, no CSS fog/cloud drift, canvas renders one static star frame, shards are
    hidden and the base moon stays whole. Content stays readable at every scroll position;
    `.section-intro` got a subtle dark glass plate so it remains legible over the whole
    reduced-motion moon.
- **Hero**: `Hero.astro` now only renders the hero copy/footer over the fixed backdrop;
  `hero.css` keeps hero layout/copy and drops scene styles. `base.css` keeps `.site` above
  the backdrop (`z-index: 2`, `isolation: isolate`). `.section-intro` has a translucent
  dark backing for legibility.
- **Content (`src/data/site.ts`)**: unchanged (hero facts, DualKey, PayGuard, education,
  four newest-first roles, five skill groups, GitHub link, email/LinkedIn placeholders).
- **Fonts**: unchanged hand-subsetted woff2 files (five weights, OFL licenses present).
- **Docs**: `AGENTS.md` updated to remove the static-only / no-animation rules and the
  note banning reintroducing the canvas/motion scripts, now allowing GSAP, ScrollTrigger,
  and Lenis with reduced-motion and accessibility rules; `README.md` highlights/layout
  updated. `package.json` / lockfile now include `gsap` and `lenis`.

## Verified

- `npm run check`: 0 errors, 0 warnings, 0 hints.
- `npm run build`: succeeds; static output in `dist/`.
- Playwright (Chromium, local preview `http://127.0.0.1:4321`):
  - Desktop 1440×900: zero console/page errors; 24 shards; mouse parallax moves ridge
    layers; wheel scroll (Lenis active) fades base moon to `0`, shards to `0.44`, edges to
    `1`, halo scales to `1.24`, float transform updates; wheel back to top returns all 24
    shards to `matrix(1, 0, 0, 1, 0, 0)`, base `1`, edge `0`, float attribute removed.
  - Mobile 390×844: zero errors; 14 shards visible; no horizontal overflow.
  - Anchors: "See my projects" lands `#projects` top at `0px` with hash `#projects` (fresh
    load, after wheel scrolling, and after programmatic scroll); "Back to top" returns to
    `y = 0`, hash `#top`, moon whole. CTA also worked in reduced motion via native jump.
  - Skip link: first Tab focuses `.skip-link`; Enter focuses `main#main` at top. Tab order:
    skip link → See my projects → DualKey link → GitHub contact card → Back to top.
  - Reduced motion (1440×900): `data-motion="reduced"`, zero CSS animations, shards
    hidden, base moon whole (`opacity 1`), no Lenis class, no parallax transforms;
    canvas data URL identical across 500ms (static stars).
  - Overflow sweep at 320, 360, 390, 420, 480, 640, 641, 760, 820, 860, 960, 1024, 1280,
    1440, 1920: `scrollWidth <= innerWidth` at every width; shards 14 at ≤640 and 24 at
    ≥641.
  - Visual review of screenshots at 1440, 390, 320, and intermediate scroll positions
    (~126/324/576/810px): seamless whole moon, cracking/shattering progression, glowing
    faint fragments behind Projects/Contact/Footer, readable section intros, fixed ridges
    and torii, mist/cloud bands, reduced-motion whole moon behind content.

## Still broken / blocked / open

- **Live deployment verified (2026-12-23).** Motion change commit `13564db` was pushed to
  `main`; GitHub Actions run `51343076597` completed successfully (build + deploy) and
  `https://taturag.me/` returns `200` with the new backdrop markup (`backdrop__canvas`,
  `moon-shard`).
- **Email and LinkedIn details not supplied.** Both contact cards intentionally show
  "Placeholder / To be added" with hints. Replace them in `src/data/site.ts` /
  `Contact.astro` once the owner provides the real address and profile URL.
- **Skills list has no separate owner-supplied inventory.** The five groups are derived
  from the supplied projects, roles, and education. If the owner wants a specific skills
  list, add only those facts.
- **Font subset coverage.** Any new Japanese or special glyph beyond the current subset
  needs regenerated woff2 files (keep OFL licenses). See `AGENTS.md`.
- **npm audit advisories.** 5 advisories (3 moderate, 2 high) remain in transitive Astro
  tooling (`svgo`, `css-select`, `css-what`, `domutils`); the only automated fix is a
  breaking downgrade to Astro 5.15.9, so it was left unchanged.
- **WebKit/Firefox not tested.** QA was Chromium-only; visual and motion checks in
  Safari/Firefox (SVG shard rendering, `backdrop-filter`, Lenis behavior) remain.
