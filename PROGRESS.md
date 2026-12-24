# Progress

Last updated: 2026-12-24

## Current state

The portfolio is an animated, single-page site over a fixed luminous moonlit backdrop.
Content stays fully visible without JavaScript, and reduced motion keeps the scene still
with the moon whole. The visual redesign described below was approved by the owner,
committed as `0cf7960`, pushed to `main`, and deployed live on 2026-12-24.

- **Page composition**: `src/pages/index.astro` renders `<Backdrop />` (fixed,
  `aria-hidden`) followed by `.site`, whose `<main>` contains `Hero`, `Projects`, `About`,
  `Journey`, `Skills`, `Contact`, then `Footer`.
- **Fixed backdrop (`src/components/Backdrop.astro`, `src/styles/backdrop.css`)**:
  - **Luminous sky**: `.backdrop__base` layers a deep-indigo to periwinkle to
    lavender-white horizon gradient with two radial glows (moon-side bloom and horizon
    glow). Sparse static CSS star dots remain as a no-JS fallback under the canvas.
  - **Moon artwork**: one shared `<g id="moonBody">` painted with layered SVG gradients —
    pearly white to ice-blue sphere, soft iridescent washes, painterly swirls, cream and
    prismatic arcs, subtle crystal facets, sheen ellipse, sparkles, limb shading, bright
    rim stroke, and layered CSS drop-shadow bloom with a wide halo. Whole base underlay
    hides hairline seams while intact.
  - **Crystal shards**: 24 organic, deterministic shared-edge-jittered Voronoi shards
    (largest-first ordering). Each shard clips `#moonBody` so the artwork is cut from one
    moon; over it sit a translucent crystal sheen path and a thin glowing edge path. Three
    depth tiers (8 far / 8 mid / 8 near) drive drift distance, scale, opacity
    (`0.28 / 0.4 / 0.52`), sheen (`0.26 / 0.38 / 0.52`), edge weight and glow
    (`1 / 1.35 / 1.75px`), float amplitude, and idle speed. Phones (≤640px) keep the 14
    largest shards.
  - **Clouds**: four soft layered SVG clouds with gradients and blur in back/front groups;
    slow CSS drift keyframes (`cloud-drift-a`, `cloud-drift-b`). No ridge layers remain.
  - **Water**: calm bottom band with a bright top line, horizon glow, a moon-centered
    reflection column with two masked shimmer layers, and repeating fine ripple lines
    (`reflection-shimmer`, `ripple-drift`).
  - **Scrim**: horizontal gradient darkening the copy side while leaving the moon side
    bright; switches to a vertical gradient at ≤820px.
- **Motion (`src/scripts/motion.ts`, GSAP 3.15.1 + ScrollTrigger + Lenis 1.3.32)**:
  - **Moon shatter**: GSAP timeline tied to ScrollTrigger `trigger: "#top"`,
    `start: "top top"`, `end: "bottom top"`, `scrub: true`. Base moon fades out in the first
    6% of scroll; each shard animates to its seeded `x`, `y`, `rotation`, `scale`, and
    tier `opacity`; edges fade to full glow, sheen fades in to its tier value, and the halo
    expands to `scale 1.26`, `opacity 0.42`. Scrolling back restores identity transforms,
    base `1`, edges `0`, sheen `0`, halo `1`.
  - **Idle float**: once apart, a GSAP ticker updates each shard's inner
    `.moon-shard__float` group with a gentle `translate`/`rotate`, weighted by
    `smoothstep(0.52, 0.88, progress)` and removed at rest so the moon reassembles exactly.
  - **Phones**: `gsap.matchMedia()` builds the shard timeline for the 14 visible shards
    below 641px and all 24 above; CSS hides the compact-hidden shards.
  - **Particles (one canvas, one `gsap.ticker` loop, skips when `document.hidden`)**:
    twinkling stars, drifting light motes, shooting stars, and soft falling feathers.
    Counts: desktop 128 stars / 20 motes / 8 feathers; phones (≤640px) 58 / 8 / 4. DPR
    capped at 2 (1.5 on phones). Bright stars are skipped over the moon disc; pointer
    drives subtle internal particle parallax.
  - **Feathers (own canvas code)**: three depth/size tiers (lengths ~18–26, 27–37,
    38–53px; alpha increasing with depth), curved quill with bare tip extending past the
    vane, slender asymmetric notched vanes, fine fanned barb curves and inner glints,
    soft luminous halo, pale ice-blue/white tints, and sideways sway plus rocking rotation
    while falling. Rendered back-to-front by depth.
  - **Parallax**: mouse parallax via `gsap.quickTo` on layer inners (pointer type mouse
    only); scroll parallax on `.backdrop__layer` with ScrollTrigger `scrub` at depths
    back clouds `-14`, moon `-24`, water `4`, front clouds `-8`, particles `0`.
  - **Smooth scroll**: Lenis (`smoothWheel`, lerp 0.09, `autoRaf: false`) driven by the
    GSAP ticker and synced to `ScrollTrigger.update`. In-page anchors use explicit pixel
    targets and `history.pushState`; `.skip-link` focuses `main#main` directly.
  - **Reduced motion**: `[data-motion="reduced"]`, no Lenis, no shatter/float/parallax
    tweens, CSS cloud drift and water shimmer/ripple animations disabled, shards hidden,
    base moon whole, canvas renders one static star frame.
- **Hero (`src/components/Hero.astro`, `src/styles/hero.css`)**: title is smaller and
  calmer (`clamp(2.9rem, 6.6vw, 5.6rem)`, 44.85px at 390px), copy is capped at
  `min(40rem, 54vw)` and sits clear of the top-right moon at all tested widths. The torii
  silhouette now lives in `Hero.astro` (with mirrored water reflection), sits in the water
  at lower right, stays aligned under the moon, and scrolls away with the hero. It shrinks
  at ≤820px and ≤420px and stays clear of copy and the footer note.
- **Glass panels and section styling (`base.css`, section CSS, `responsive.css`)**:
  - Shared tokens: panel gradient from `rgba(31, 42, 101, 0.72)` to
    `rgba(8, 12, 38, 0.82)`, border `rgba(206, 222, 255, 0.24)`, radius `10px`,
    `--glass-blur: blur(16px) saturate(1.15)`.
  - Section headers, project cards, about cards, journey timeline container, skills
    groups, and contact cards all use the same crisp dark glass treatment. Contact
    placeholders use a slightly lighter dashed panel that still passes contrast; footer
    bottom text and placeholder hint/label colours were strengthened for AA.
  - Section rhythm is roomier (`padding-block: clamp(6rem, 13vw, 11rem)`), section titles
    are smaller (`clamp(2.2rem, 4.2vw, 3.6rem)`; ≤640px `clamp(2rem, 9.5vw, 3rem)`),
    intros are left aligned when stacked and lose their left border on phones.
- **Content (`src/data/site.ts`)**: unchanged (hero facts, DualKey, PayGuard, education,
  four newest-first roles, five skill groups, GitHub link, email/LinkedIn placeholders).
- **Fonts**: unchanged hand-subsetted woff2 files (five weights, OFL licenses present).
- **Docs**: `AGENTS.md` rewritten for the new visual direction, tokens, structure, motion,
  accessibility, and responsive rules. `README.md` highlights updated.

## Verified

- `npm run check`: 0 errors, 0 warnings, 0 hints.
- `npm run build`: succeeds; static output in `dist/`.
- Playwright (Chromium, local preview `http://127.0.0.1:4329`):
  - **Errors**: zero page/console errors on desktop and phone runs.
  - **Layout sweep** at 320, 340, 360, 375, 390, 420, 430, 480, 500, 640, 641, 768, 820,
    821, 900, 960, 1024, 1280, 1366, 1440, 1600, 1728, 1920 widths: no horizontal
    overflow anywhere. Actual glyph ranges of the hero name never intersect the moon box
    at 320, 820, 1024, 1440 (or 900). Torii never overlaps copy, meta, actions, or footer
    note at any tested size.
  - **Shatter**: 24 shards (8 per depth tier); after scrolling to 50% of the hero, base
    opacity `0`, all 24 shards moved, first-shard edge `1`, sheen `0.353`, tier opacities
    `0.28/0.4/0.52`; after scrolling to 65% of the page then back to top, every first-shard
    transform returned to `matrix(1, 0, 0, 1, 0, 0)`, base `1`, edge `0`, sheen `0`, halo
    scale/identity and opacity `1`.
  - **Reduced motion (1440×900)**: `data-motion="reduced"`, no Lenis class, shards
    `display: none`, base opacity `1`, cloud/reflection/ripple `animation-name: none`,
    static stars drawn (927 canvas pixels lit); scrolling 500px leaves shards hidden and
    base whole.
  - **Anchors and keyboard**: "See my projects" lands with `#projects` top at 0px
    (`scrollY 900`, hash `#projects`); "Back to top" returns to `scrollY 0` (hash
    `#top`). On a fresh load, first Tab focuses `.skip-link` and Enter moves focus to
    `main#main`. External links keep `target="_blank"`, `rel="noopener noreferrer"`, and
    new-tab `aria-label`s.
  - **No JavaScript (1440×900)**: hero name, all six sections, section headers, and cards
    are visible; no horizontal overflow.
  - **Phone (390×844 @2x)**: 14 shards visible / 10 hidden, canvas 585×1266 (DPR 1.5),
    no overflow, no errors. At 640px 14 shards; at 641px 24 shards.
  - **Contrast**: sampled 27 rendered text styles over the real backdrop/glass background
    at 1440×900 and 390×844 across hero, every section, and footer. All pass WCAG AA
    (4.5:1 small text, 3:1 large text). Lowest measured ratios: desktop 5.35:1
    (`Expected` label), phone 5.07:1 (`Backend developer` eyebrow). Fixed earlier failures:
    placeholder label/hint on lighter cards, footer bottom and meta text on phone.
  - **Visual review**: screenshots at 1440×900, 390×844, 820×1180, 320×640, section
    captures, mid-scroll shatter, and reduced-motion hero reviewed in
    `C:\Users\TURAG\AppData\Local\Temp\opencode\redesign-shots\`.

## Still broken / blocked / open

- **Live deployment verified (2026-12-24).** Redesign commit `0cf7960` was pushed to
  `main`; GitHub Actions run `51604280783` completed successfully (build + deploy) and
  `https://taturag.me/` returns `200` with the redesign markup (`moonPrism`,
  `moon-shard--d2`, `data-depth="2"`, `hero__torii`, `backdrop__reflection`,
  `backdrop__ripples`) and stylesheet.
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
  Safari/Firefox (SVG shard/filter rendering, `backdrop-filter`, Lenis behavior) remain.
