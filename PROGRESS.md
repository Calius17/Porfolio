# Progress

Last updated: 2026-12-23

## Current state

The portfolio is built and builds cleanly.

- **Project scaffold**: `package.json` (Astro 7.5.3, GSAP 3.15.1, Lenis 1.3.32, TypeScript
  6.0.3, `@astrojs/check` 0.9.12), `astro.config.mjs` (`site: https://taturag.me`, no `base`,
  `trailingSlash: "ignore"`, directory build format), strict `tsconfig.json`,
  `.gitignore` (covers `.env`, `.env.*`, `node_modules/`, `dist/`, `.astro/`), `package-lock.json`.
- **GitHub Pages**: `CNAME` moved from root to `public/CNAME` (`taturag.me`);
  `.github/workflows/deploy.yml` runs `actions/checkout@v7`, `withastro/action@v6`, and
  `actions/deploy-pages@v5` on `main` pushes and manual dispatch.
- **Page**: single static page (`src/pages/index.astro`) with `BaseLayout`, `Header`,
  `Hero`, `Work`, `Colophon`, `Footer`, `site.ts` data, and `public/favicon.svg`.
- **Theme and type**: self-hosted subset woff2 files in `public/fonts/` (Shippori Mincho
  500/600, Zen Kaku Gothic New 400/500/700) with OFL license texts. Plain CSS split into
  `src/styles/{global,fonts,base,header,hero,work,colophon,footer,responsive,motion}.css`.
  Palette tokens follow the specified night/violet/moon/frost/lavender values.
- **Hero scene**: layered SVG ridges, torii on the near ridge, moon and halo, drifting
  cloud bands, mist, scrim for text contrast, vertical `作品集` + `月` seal on desktop,
  scroll cue on wide viewports.
- **Motion**: GSAP entrance timeline, scroll reveals/stagger groups, hero parallax on layer
  wrappers, pointer drift, cloud drift, Lenis smooth scrolling synced through
  `gsap.ticker`, anchor scrolling for in-page links, header scroll state, active nav state.
- **Night sky canvas**: stars, fireflies, occasional shooting stars, DPR capped at 1.75,
  paused when the tab is hidden, single static frame for reduced motion.
- **Content**: facts limited to repository-authoritative values (name from git author,
  domain, GitHub handle/repo). `projects` is an empty typed array; Work renders an honest
  empty state ("Nothing on display yet."). No projects, bio, email, clients, or metrics
  were invented.
- **Docs**: `AGENTS.md` (workflow, content, motion/a11y, deployment, font-subset caveat)
  and rewritten `README.md`.

## Verified

- `npm run check`: 0 errors, 0 warnings, 0 hints.
- `npm run build`: succeeds, one static page written to `dist/`.
- Headless Chromium QA against `npm run preview` (`127.0.0.1:4321`, local only):
  - No horizontal overflow or mispositioned header content at widths 320, 360, 390, 420,
    480, 640, 768, 900, 960, 1024, 1100, 1101, 1200, 1280, 1440, 1920.
  - Hero torii fully in frame and clear of the scroll cue at all tested widths (scroll cue
    hidden at ≤1100px; near ridge scaled at ≤420px so the torii stays inside narrow screens).
  - 320px header fits brand + Work + Colophon after the compact header rules.
  - Hero entrance timeline completes with the title lines at their resting position;
    scroll reveals/stagger items all reach opacity 1 after scrolling.
  - In-page nav click ("01 Work") glides via Lenis to `#work`, sets `#work` hash, marks the
    link `is-active` with `aria-current="location"`, and applies header `is-scrolled`.
  - Keyboard: first Tab focuses "Skip to content" (visible immediately above the fold),
    Enter jumps to `#main`; tab order runs skip link → brand → Work → Colophon → GitHub →
    hero actions → scroll cue → Back to top.
  - Reduced motion: `motion-reduced` class, no Lenis/GSAP classes, all content and header
    visible at opacity 1, scroll cue animation disabled; full-page screenshots verified at
    desktop and mobile widths.
  - JavaScript disabled (CDP): static hero and page render fully without hidden content.
  - Canvas pause: draw count stopped while `document.hidden` was simulated (80 → 80 over
    ~900 ms) and resumed when visible again (→ 122).
  - Visual review of screenshots at desktop 1440/1920 and mobile 320/390: hero, Work empty
    state, Colophon panels/type specimens, palette swatches, footer wordmark.
- Fonts loaded (`document.fonts.status === "loaded"`): Shippori Mincho 500/600, Zen Kaku
  Gothic New 400/500; Japanese specimens render from the subset files.

## Still broken / blocked / open

- **No projects supplied yet.** Work stays in its empty state until the owner provides
  project facts. Add them to `projects` in `src/data/site.ts` using only supplied details;
  card markup/styles already exist (`Work.astro`, `work.css`).
- **GitHub Pages source needs owner configuration.** Failed run `51299940928` ran
  `actions/jekyll-build-pages@v1` against the repository root and treated Astro component
  frontmatter as YAML, failing on `BaseLayout.astro`, `Work.astro`, and `Hero.astro`.
  The repository's Astro Actions deployment (`51299943144`) successfully built and
  deployed the same revision, so the failing Jekyll job is from Pages still using
  branch-based publishing. Set GitHub Pages Source to **GitHub Actions** in repository
  Settings → Pages; adding `.nojekyll` to the source would only bypass the build and
  publish the unbuilt repository. The owner must also point `taturag.me` DNS at GitHub
  Pages and enable HTTPS. `public/CNAME`, `site`, and the workflow are ready.
- **Font subset coverage.** The woff2 files contain ASCII plus punctuation and only the
  Japanese glyphs currently used. New Japanese copy or special symbols need regenerated
  subsets or replacement files (keep OFL texts).
- **npm audit advisories.** 5 advisories (3 moderate, 2 high) in transitive Astro tooling
  (`svgo`, `css-select`, `css-what`, `domutils`). The only automated fix is a breaking
  downgrade to Astro 5.15.9; left unchanged and documented in `AGENTS.md`.
- **Hero colour-scheme edge cases not separately tested** beyond dark scheme (the site is
  dark-only by design: `color-scheme: dark`, fixed palette).
- **WebKit/Firefox not tested.** QA was performed in Chromium only; visual/scroll polish in
  Safari/Firefox (especially `backdrop-filter` and `overflow: clip`) should be spot-checked
  when possible.
