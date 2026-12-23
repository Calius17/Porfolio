# Taturag Portfolio

A quiet portfolio for **Tanvin Adnan Turag**, set beneath a moonlit Japanese night. Built
with Astro as a static site and deployed to GitHub Pages at [taturag.me](https://taturag.me).

## Highlights

- Moonlit scene with layered SVG ridges, a torii silhouette, drifting clouds, and a canvas
  night sky (twinkling stars, fireflies, occasional shooting stars).
- GSAP + ScrollTrigger entrance, scroll reveals, parallax, and nav state.
- Lenis smooth scrolling synced to GSAP's ticker.
- Strict TypeScript, plain CSS (no UI kits), self-hosted subset fonts.
- Respects `prefers-reduced-motion`, works without JavaScript, pauses canvas when the tab
  is hidden, and keeps keyboard focus states.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server |
| `npm run check` | Run `astro check` (types + diagnostics) |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the production build |

## Content

Site facts live in `src/data/site.ts`. The `projects` list is **intentionally empty**:
only projects supplied by the owner are added, and until then the Work section shows an
honest empty state ("Nothing on display yet."). No projects, bio details, or links are
invented. See `AGENTS.md` for content rules and typography-font caveats.

## Deployment

Pushing to `main` (or manually running the workflow) builds and deploys via GitHub Actions
using `withastro/action@v6` and `actions/deploy-pages@v5`. The custom domain is configured
through `public/CNAME` (`taturag.me`) and `site` in `astro.config.mjs` with no `base`.

Repository setting required once: **Settings → Pages → Source: GitHub Actions**, with DNS
for `taturag.me` pointing to GitHub Pages.

## Project layout

```
src/data/site.ts        site facts + projects (empty by design)
src/components/         Header, Hero, Work, Colophon, Footer
src/layouts/            HTML shell, meta, font preloads, skip link
src/pages/index.astro   page composition
src/scripts/            night-sky canvas, GSAP/Lenis motion
src/styles/             plain CSS, tokens, sections, reduced-motion states
public/                 CNAME, favicon, subset fonts + OFL licenses
```

## Fonts

Shippori Mincho and Zen Kaku Gothic New are self-hosted as subset woff2 files under
`public/fonts/` with their SIL Open Font License texts. New Japanese copy may require
regenerating the subsets (see `AGENTS.md`).
