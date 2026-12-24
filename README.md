# Taturag Portfolio

A static one-page portfolio for **Tanvin Adnan Turag**, set beneath a moonlit Japanese
night. Built with Astro and deployed to GitHub Pages at [taturag.me](https://taturag.me).

## Highlights

- One-page flow: **Hero → Projects → About → Journey → Skills → Contact → Footer**.
- Small Japanese subtitle in each content section: 作品, 自己紹介, 経歴, 技術, 連絡先.
- Luminous moonlit backdrop built with CSS and inline SVG: a brightened indigo-to-lavender
  night gradient, layered soft clouds, calm water with a moon reflection and fine shimmer,
  and an original layered crystal-art moon that shatters into 24 organic shards across
  three depth layers. A torii silhouette sits in the hero only.
- One canvas draws twinkling stars, floating motes, sparse soft feathers (curved quill,
  fine barbs, gentle rocking fall), and occasional shooting stars.
- Motion with GSAP, ScrollTrigger, and Lenis: scroll-scrubbed moon shatter that reverses
  perfectly, gentle shard float and glowing seams once apart, and scroll/mouse parallax.
  Reduced motion keeps the moon whole and the scene still.
- Calm, generous spacing, crisp glass panels for readable copy over the scene, and a hero
  name kept clear of the moon.
- Strict TypeScript, plain CSS (no UI kit or CSS framework), self-hosted subset fonts.
- Clearly marked placeholders for email and LinkedIn until real details are supplied.
- Responsive down to 320px with keyboard skip link and visible focus styles.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local dev server |
| `npm run check` | Run `astro check` (types + diagnostics) |
| `npm run build` | Build the static site to `dist/` |
| `npm run preview` | Preview the production build |

## Content

All facts live in `src/data/site.ts`:

- **Hero:** Tanvin Adnan Turag, Backend developer, Dhaka, open to remote work.
- **Projects:** DualKey (Python/Flask payment authorization prototype,
  `github.com/Calius17/Dualkey`) and PayGuard (payment ledger, in progress).
- **About:** CSE at East West University; Software Engineering major, AI minor; expected
  Sep 2027; studying for JLPT N3.
- **Journey:** four roles, newest first, each with month/year dates.
- **Skills:** grouped strictly from the supplied facts (no proficiency ratings or extra tools).
- **Contact:** GitHub profile link, plus email and LinkedIn placeholders marked
  "Placeholder / To be added".

Only owner-supplied facts belong here. See `AGENTS.md` for content rules and the
font-subsetting caveat.

## Deployment

Pushing to `main` (or manually running the workflow) builds and deploys via GitHub Actions
using `withastro/action@v6` and `actions/deploy-pages@v5`. The custom domain is configured
through `public/CNAME` (`taturag.me`) and `site` in `astro.config.mjs` with no `base`.

Repository setting required once: **Settings → Pages → Source: GitHub Actions**, with DNS
for `taturag.me` pointing to GitHub Pages.

## Project layout

```
src/data/site.ts          facts, projects, milestones, skills, placeholders
src/components/           Backdrop + Hero, Projects, About, Journey, Skills, Contact, Footer
src/scripts/motion.ts     GSAP + ScrollTrigger + Lenis, moon shards, parallax, particle canvas
src/layouts/              HTML shell, meta, font preloads, skip link
src/pages/index.astro     page composition
src/styles/               plain CSS, tokens, backdrop scene, sections, responsive rules
public/                   CNAME, favicon, subset fonts + OFL licenses
```

## Fonts

Shippori Mincho (500/600) and Zen Kaku Gothic New (400/500/700) are self-hosted as subset
woff2 files under `public/fonts/` with their SIL Open Font License texts. New Japanese copy
may require regenerating the subsets (see `AGENTS.md`).
