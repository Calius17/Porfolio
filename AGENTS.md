# AGENTS.md

Guidance for anyone (human or agent) working on this repository.

## Project

Static Astro portfolio for Tanvin Adnan Turag ("Taturag"), deployed to GitHub Pages at
`https://taturag.me`. The visual direction is a luminous moonlit Japanese night: a deep
indigo sky brightening through periwinkle into a soft lavender-white horizon glow, an
original stylised crystal-art moon with layered bloom, soft layered clouds, calm water
with fine shimmer, a torii silhouette in the hero only, sparse soft drifting feathers,
crisp glass panels, and quiet restraint.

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
  particles (twinkling stars, floating motes, soft falling feathers, occasional shooting
  stars) are drawn on one `<canvas>` with one animation loop. Keep runtime scripts
  focused on the backdrop; content must stay fully visible and readable without
  JavaScript. CSS animations/keyframes are allowed for ambient loops such as cloud
  drift, water shimmer, and mist.
- No React/Vue/Svelte integrations and no font packages. Fonts are self-hosted static
  assets in `public/fonts/`.

## Structure

```
src/
  data/site.ts            factual content, typed projects, milestones, skills, placeholders
  layouts/BaseLayout.astro  head, meta, font preloads, skip link
  components/
    Backdrop.astro        fixed background: luminous sky, particle canvas, layered clouds,
                          crystal-art shattering SVG moon, calm water reflection, scrim
    Hero.astro            hero copy + hero-only torii silhouette over the backdrop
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
    base.css              tokens, reset, glass primitives, shared labels/buttons/sections
    backdrop.css          fixed scene layers, sky, clouds, moon shards, water, scrim,
                          reduced motion
    hero.css              hero layout, copy, hero-only torii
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
| `--night` | `#0a1038` | page background, top of sky |
| `--violet` | `#3b4a9e` | glows, panels, mid-sky |
| `--moon` | `#c0d2ff` | accents, labels |
| `--frost` | `#f6f4ff` | primary text |
| `--lavender` | `#e4d4ff` | secondary accent, badges, seals |

Glass panels use `--panel-bg` (deep translucent indigo), `--panel-border`,
`--panel-shadow`, and `--glass-blur` (`blur(16px) saturate(1.15)`), with radius
`--panel-radius` (10px).

Fonts: **Shippori Mincho** (500/600) for display/headings, Japanese subtitles, and seals;
**Zen Kaku Gothic New** (400/500/700) for body. Declared in `src/styles/fonts.css`.

## Visual, motion and accessibility requirements

- **Luminous light:** the sky must read as a bright, glowing night gradient, not a flat
  dark background: deep indigo at the top through periwinkle to a soft lavender-white glow
  near the horizon, with moon bloom and a wide halo. Keep text at WCAG AA contrast over
  the brightened scene using the gentle scrim and crisp dark glass panels on section
  headers, cards, and the journey timeline so shards, clouds, and water never muddy copy.
- **Moon artwork:** original stylised anime-fantasy crystal-art moon rendered with layered
  SVG gradients and painterly shapes (not a photo, spottier craters, or flat circles):
  pearly white to ice blue, faint iridescent sheen, soft painterly swirls, bright rim
  light, layered bloom and wide halo.
- **Moon shatter:** the moon is inline SVG with 24 organic Voronoi shards (14 largest kept
  on phones ≤640px) carrying deterministic shared-edge jitter that tiles the circle
  exactly. The shared `#moonBody` artwork is clipped per shard so every piece is cut from
  the same artwork. Shards form three depth layers (far/mid/near) with different scale,
  scatter, float, and opacity, plus a translucent crystal sheen and thin sharp glowing
  edges. A base moon underlay hides hairline seams while whole. Shard drift/rotation/scale
  is tied directly to scroll position with GSAP ScrollTrigger `scrub` so it reverses
  perfectly. Once apart, shards get a gentle float and glowing seams, stay faint behind
  text, and settle back to the exact whole state when scrolled to the top.
- **Scenery:** no smooth blob hills. Use layered soft clouds (SVG with gradients and blur)
  and a calm water band at the bottom with a moon reflection column and fine shimmer.
  The torii silhouette lives inside the hero section only, so it scrolls away with the
  hero rather than staying fixed.
- **Feathers:** drawn in our own code on the single canvas as realistic soft feathers —
  curved rachis and bare quill, fine soft barbs, slender notched vanes (never leaf-like),
  pale ice-blue/white with a soft glow, several sizes/depths, sparse like the reference,
  rocking and swaying gently as they fall.
- **Canvas particles:** stars, motes, feathers, and shooting stars are drawn on one
  `<canvas>` with one animation loop and fewer particles on phones. Skip bright stars over
  the moon disc. Pause/avoid work when the tab is hidden.
- **Calm layout:** keep the hero name clear of the moon (smaller, calmer heading sizes,
  constrained hero copy width, moon positioned in the top-right), use generous spacing,
  and crisp glass panels so text stays sharp over the shards. Hero torii sits in the
  water at the lower right of the hero, clear of copy.
- **Reduced motion:** honor `prefers-reduced-motion: reduce`. With reduced motion the moon
  stays whole (shards hidden, base visible), the shatter/float/parallax tweens, Lenis
  smooth scrolling, canvas particle loop, shooting stars, feathers, CSS cloud drift, and
  water shimmer/ripple animations are all disabled. Stars may render as a single static
  frame. Content stays fully visible and readable.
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

- Backdrop: moon placement/size is driven by `--moon-size`, `--moon-right`, and
  `--moon-top` on `.backdrop`, which shrink at ≤960px, ≤820px, and ≤420px; the water
  reflection follows the moon variables. At ≤820px the hero copy moves below the fixed
  moon, clouds reposition to the moon/horizon edges, and the scrim switches to a vertical
  gradient. The vertical `作品集`/`月` mark hides at ≤960px. Phones (≤640px) keep fewer
  moon shards and fewer canvas particles.
- Hero torii shrinks at ≤820px and ≤420px, staying clear of the footer note.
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
