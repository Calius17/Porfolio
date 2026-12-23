# AGENTS.md

Guidance for anyone (human or agent) working on this repository.

## Project

Static Astro portfolio for Tanvin Adnan Turag ("Taturag"), deployed to GitHub Pages at
`https://taturag.me`. The visual direction is a moonlit Japanese night: deep indigo sky,
a pale moon over layered ridges, a torii silhouette, drifting clouds, and quiet restraint.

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
  job titles, organisations, clients, testimonials, metrics, contact addresses, or social
  links.
- Current facts in `src/data/site.ts` come from the owner's brief:
  - Role, location, availability: Backend developer, Dhaka, open to remote work.
  - Projects: DualKey (Python/Flask payment authorization prototype,
    `github.com/Calius17/Dualkey`) and PayGuard (payment ledger, in progress).
  - About: CSE at East West University; Software Engineering major, AI minor; expected
    Sep 2027; studying for JLPT N3.
  - Journey (newest first): four roles with organisations and exact month/year ranges.
  - Contact: `github.com/Calius17`, plus intentionally marked placeholders for email and
    LinkedIn.
- The Skills groups are derived strictly from those facts and must not gain tools,
  proficiency ratings, or unstated experience. Keep them traceable to supplied details.
- **Email and LinkedIn placeholders are intentional.** Keep them visibly marked as
  placeholders ("Placeholder" badge, "To be added", explanatory hint) until the owner
  provides real details. Never create dummy `mailto:` links, addresses, or profile URLs.
- **Journey stays newest first**, and every milestone keeps its dates displayed using
  `<time datetime="YYYY-MM">`.
- To add or change a fact, update `src/data/site.ts` and its TypeScript interfaces; avoid
  hardcoding facts in components.

## Stack

- Astro static output, strict TypeScript (`astro/tsconfigs/strictest`).
- Plain CSS only, split into files under `src/styles/` and imported in order by
  `src/styles/global.css`. **No UI kits, Tailwind, CSS-in-JS, or component libraries.**
- **Motion is allowed:** GSAP, ScrollTrigger, and Lenis are approved for the fixed
  moonlit backdrop, the shattering moon, and scroll/mouse parallax. All backdrop
  particles (twinkling stars, floating motes, falling feathers, occasional shooting
  stars) are drawn on one `<canvas>` with one animation loop. Keep runtime scripts
  focused on the backdrop; content must stay fully visible and readable without
  JavaScript. CSS animations/keyframes are allowed for ambient loops such as mist drift.
- No React/Vue/Svelte integrations and no font packages. Fonts are self-hosted static
  assets in `public/fonts/`.

## Structure

```
src/
  data/site.ts            factual content, typed projects, milestones, skills, placeholders
  layouts/BaseLayout.astro  head, meta, font preloads, skip link
  components/
    Backdrop.astro        fixed background: particle canvas, shattering SVG moon, mist,
                          clouds, ridges, torii, scrim
    Hero.astro            hero copy over the fixed moonlit backdrop
    Projects.astro        DualKey + PayGuard cards
    About.astro           education facts + current JLPT N3 study
    Journey.astro         newest-first timeline with dates
    Skills.astro          grouped skills derived from supplied facts
    Contact.astro         GitHub link + clearly marked email/LinkedIn placeholders
    Footer.astro          wordmark, copyright, meta, back-to-top
  scripts/
    motion.ts             GSAP + ScrollTrigger + Lenis, moon shatter, parallax, canvas
  pages/index.astro       page composition in the required order
  styles/
    global.css            import order
    fonts.css             @font-face declarations
    base.css              tokens, reset, shared labels/buttons/sections
    backdrop.css          fixed scene layers, moon shards, mist, scrim, reduced motion
    hero.css              hero layout and copy
    projects.css, about.css, journey.css, skills.css, contact.css, footer.css
    responsive.css        shared section-head/mobile adjustments
public/
  CNAME                   taturag.me
  favicon.svg
  fonts/                  subset woff2 files + OFL licenses
.github/workflows/deploy.yml
```

## Page composition

`src/pages/index.astro` renders `<Backdrop />` as a fixed aria-hidden scene behind
`<main>`, which contains in order: `Hero`, `Projects`, `About`, `Journey`, `Skills`,
`Contact`, followed by `Footer`. Each content section keeps a small Japanese subtitle in
its eyebrow: `作品` (Projects), `自己紹介` (About), `経歴` (Journey), `技術` (Skills),
`連絡先` (Contact).

## Theme tokens

Defined in `src/styles/base.css`:

| Token | Value | Use |
| --- | --- | --- |
| `--night` | `#121338` | page background |
| `--violet` | `#343a86` | glows, panels, ridges |
| `--moon` | `#b4c4ff` | accents, labels |
| `--frost` | `#f3f1ff` | primary text |
| `--lavender` | `#dcc8ff` | secondary accent, badges, seals |

Fonts: **Shippori Mincho** (500/600) for display/headings, Japanese subtitles, and seals;
**Zen Kaku Gothic New** (400/500/700) for body. Declared in `src/styles/fonts.css`.

## Motion and accessibility requirements

- **Reduced motion:** honor `prefers-reduced-motion: reduce`. With reduced motion the moon
  stays whole (shards hidden, base visible), the shatter/float/parallax tweens, Lenis
  smooth scrolling, canvas particle loop, shooting stars, feathers, and CSS mist/cloud
  drift are all disabled. Stars may render as a single static frame. Content stays fully
  visible and readable.
- **Moon shatter:** the moon is inline SVG with ~24 irregular shards (14 largest kept on
  phones ≤640px) that tile the circle exactly. Craters live in one shared `#moonBody`
  clipped per shard so they continue across shards; a base moon underlay hides hairline
  seams while whole. Shard drift/rotation/scale is tied directly to scroll position with
  GSAP ScrollTrigger `scrub` so it reverses perfectly. Once apart, shards get a gentle
  float and glowing seams, stay faint behind text, and settle back to the exact whole
  state when scrolled to the top.
- **Particles:** stars, motes, feathers, and shooting stars are drawn on one `<canvas>`
  with one animation loop and fewer particles on phones. Pause/avoid work when the tab is
  hidden.
- Fixed backdrop layers (`Backdrop.astro`) are `aria-hidden`, `pointer-events: none`, and
  sit behind a scrim so copy stays readable over the scene.
- Prefer `transform` and `opacity` for motion. Content must remain visible without
  JavaScript, and hidden initial motion states must not hide content.
- Keyboard support: skip link to `#main` is the first focusable element, `:focus-visible`
  outlines are visible, and `main` has `tabindex="-1"` as the skip target. In-page anchor
  links (including skip link) keep working with Lenis enabled.
- External links (`DualKey`, `GitHub`) use `target="_blank"`,
  `rel="noopener noreferrer"`, and accessible labels that mention the new tab.
- Japanese text carries `lang="ja"`.
- Section headings follow `h1` (hero) → `h2` (sections) → `h3` (cards/roles). Sections use
  `aria-labelledby`.

Responsive notes:

- Backdrop: vertical `作品集`/`月` mark hides at ≤960px. At ≤820px the hero copy moves
  below the fixed moon, ridges resize, and the scrim switches to a vertical gradient. At
  ≤420px the moon shrinks/repositions and the near ridge scales to `27vw` so the torii
  stays in frame. Phones (≤640px) keep fewer moon shards and fewer canvas particles.
- Project cards and About cards stack at ≤760px and ≤860px respectively.
- Journey timeline becomes single-column at ≤680px with the date above the role.
- Skills: Backend/Payments/Study go full-width at ≤920px with Web + Operations paired;
  everything is single-column at ≤620px.
- Contact cards stack at ≤840px; footer bottom row stacks at ≤640px.
- Test at 320px and wider for horizontal overflow before finishing.

## Font subsets — caveat

The woff2 files in `public/fonts/` are **hand-subsetted** (generated with `fontTools` /
`pyftsubset` from the Google Fonts OFL originals) to the glyphs the site currently uses:
printable ASCII, punctuation, the kana already present, and the Japanese characters needed
by the current copy, including `自己紹介経歴技術連絡先` and the hero/decoration glyphs
(`作品集月夜` etc.). If you add new Japanese text or special glyphs, either regenerate the
subsets from the original OFL fonts (Google Fonts: Shippori Mincho, Zen Kaku Gothic New)
or replace the files. Keep the OFL license files alongside them and re-verify all five
weights contain the new glyphs.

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
