# AGENTS.md

Guidance for anyone (human or agent) working on this repository.

## Project

Static Astro portfolio for Tanvin Adnan Turag ("Taturag"), deployed to GitHub Pages at
`https://taturag.me`. The visual direction is a moonlit Japanese night: deep indigo sky,
a pale moon over layered ridges, a torii silhouette, drifting clouds, and quiet motion.

## Workflow rules

1. **Read `PROGRESS.md` before starting any task.** It records the current state,
   verification results, and known gaps.
2. **Update `PROGRESS.md` when finished**, covering what was built, what was verified, and
   what is still broken, blocked, or waiting on the owner.
3. **Run `npm run check` and `npm run build` before calling a task done.** Fix all errors,
   warnings, and hints. Do not report success on a failing build.
4. Keep the working tree clean of stray screenshots, scratch scripts, or `.env` files.

## Content integrity (important)

- **Only publish facts the owner explicitly provides.** Do not invent projects, biographies,
  job titles, clients, testimonials, metrics, contact emails, or social links.
- Current facts in `src/data/site.ts` come from repository-authoritative sources only:
  git author name, the custom domain in `CNAME`, and the repo remote.
- `projects` is intentionally an empty typed array. The Work section renders an honest
  empty state ("Nothing on display yet.") instead of placeholder work.
- To add a project, append an entry to `projects` in `src/data/site.ts` using exactly the
  facts supplied: `title`, `year`, `summary`, `role`, `tags`, optional `href` and
  `linkLabel`. `Work.astro` already renders `.project-grid` / `.project-card` markup when
  the array is non-empty.
- The footer copyright year and the hero year ("Portfolio — 2026") are static or build-time
  values; update them when appropriate rather than leaving them stale.

## Stack

- Astro (static output), strict TypeScript (`astro/tsconfigs/strictest`).
- Plain CSS only, split into files under `src/styles/` and imported in order by
  `src/styles/global.css`. **No UI kits, Tailwind, CSS-in-JS, or component libraries.**
- GSAP + ScrollTrigger for entrance, reveal, parallax, and header/nav state.
- Lenis for smooth scrolling, driven by `gsap.ticker` so ScrollTrigger stays in sync.
- No React/Vue/Svelte integrations and no font packages. Fonts are self-hosted static
  assets in `public/fonts/`.

## Structure

```
src/
  data/site.ts            site facts and (currently empty) projects
  layouts/BaseLayout.astro head, font preloads, skip link, no-js -> js swap
  components/             Header, Hero, Work, Colophon, Footer
  pages/index.astro       page composition + script init
  scripts/night-sky.ts    2D canvas stars, fireflies, shooting stars
  scripts/motion.ts       GSAP + Lenis, reveals, parallax, nav state
  styles/                 tokens/reset, sections, motion states
public/
  CNAME                   taturag.me
  favicon.svg
  fonts/                  subset woff2 files + OFL licenses
.github/workflows/deploy.yml
```

## Theme tokens

Defined in `src/styles/base.css`:

| Token | Value | Use |
| --- | --- | --- |
| `--night` | `#121338` | page background |
| `--violet` | `#343a86` | glows, panels, ridges |
| `--moon` | `#b4c4ff` | accents, labels |
| `--frost` | `#f3f1ff` | primary text |
| `--lavender` | `#dcc8ff` | secondary accent, seals |

Fonts: **Shippori Mincho** (500/600) for display/headings and Japanese; **Zen Kaku Gothic
New** (400/500/700) for body. Declared in `src/styles/fonts.css`.

## Motion and accessibility requirements

- Prefer animating `transform` and `opacity` only.
- Respect `prefers-reduced-motion: reduce`: no Lenis, no GSAP tweens, no ambient loops.
  `motion.ts` adds `motion-reduced` and only keeps plain scroll state for the header.
  `motion.css` disables animations/transitions and hero hidden states.
- Hidden initial states are scoped to `.js` inside `@media (prefers-reduced-motion: no-preference)`.
  Keep it that way so content is fully visible without JavaScript or with reduced motion.
- `night-sky.ts` pauses via `visibilitychange` when the tab is hidden and draws a single
  static frame under reduced motion. Keep the canvas `aria-hidden` and out of the layout.
- Keep text readable over the scene: hero copy sits above a scrim; scene text carries dark
  text shadows or opaque-enough surfaces. Check contrast when changing colors.
- Keyboard support: visible `:focus-visible` outlines, skip link to `#main`, in-page anchors
  glide with Lenis, header gains `is-scrolled` on scroll.
- Scene layers use nested wrappers so GSAP entrance targets (`[data-hero-scene]`,
  `[data-hero-line]`, `[data-hero-item]`) never share an element with scroll-parallax
  targets (`[data-scene="..."]`) or cloud drift / pointer drift targets.

Responsive notes (in `hero.css` / `header.css`):

- `scroll-cue` hides at ≤1100px where it would collide with the torii.
- Decorative vertical marks (`作品集` + seal) hide at ≤960px.
- Hero copy goes single-column at ≤960px with the moon at the top and copy below.
- At ≤820px the near ridge is lifted slightly; at ≤420px it scales at `27vw` so the torii
  stays fully inside narrow viewports.
- At ≤380px the header tightens so brand + two nav links fit at 320px.

## Font subsets — caveat

The woff2 files in `public/fonts/` are **hand-subsetted** to the glyphs the site currently
uses (full printable ASCII plus punctuation and only the Japanese characters present in the
copy, e.g. `作品集月夜余白空制作道具色彩書体の静けさ明かり下で、に考える。`). If you add new
Japanese text or special glyphs, either regenerate the subsets from the original OFL fonts
(Google Fonts: Shippori Mincho, Zen Kaku Gothic New) or replace the files. Keep the OFL
license files alongside them.

## Deployment

- `astro.config.mjs`: `site: "https://taturag.me"`, **no `base`** (custom domain serves from
  the root), `trailingSlash: "ignore"`, `build.format: "directory"`.
- `public/CNAME` must contain `taturag.me`.
- `.github/workflows/deploy.yml` uses `actions/checkout@v7`, `withastro/action@v6`, and
  `actions/deploy-pages@v5` on pushes to `main` and manual dispatch.
- Owner setup on GitHub: Settings → Pages → Source = **GitHub Actions**, and DNS for
  `taturag.me` pointing at GitHub Pages. Local builds cannot verify live hosting or DNS.

## Commands

```bash
npm install       # install dependencies
npm run dev       # local dev server
npm run check     # astro check (types + diagnostics)
npm run build     # production build to dist/
npm run preview   # preview dist/
```

## Known advisories

`npm audit` reports 5 advisories (3 moderate, 2 high) in transitive Astro tooling
(`svgo`, `css-select`, `css-what`, `domutils`). The only automated remediation offered is a
breaking downgrade to Astro 5.15.9; do not run `npm audit fix --force` without reviewing it.
