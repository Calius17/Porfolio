# Taturag Portfolio

A static one-page portfolio for **Tanvin Adnan Turag**, set against a Japanese sea shrine.
Built with Astro and deployed to GitHub Pages at [taturag.me](https://taturag.me).

## Highlights

- One-page flow: **Hero → Selected work → About → Journey → Skills → Contact → Resume → Footer**.
- Approved sea-shrine design from `design/taturag-sea-shrine.html`: ink `#060b15`
  background, warm `#f4efe6` body text, editorial rows, Shippori Mincho headings, and a
  time-of-day accent palette (Night `#a9c4ff`, Dawn `#f4b8b4`, Day `#a8e1ee`, Dusk
  `#ff9b73`) applied to labels, buttons, borders, focus rings and link underlines.
- One fixed `<canvas>` renders the approved WebGL shader scene: day/night cycle with colour
  keyframes, sun and moon paths, mountain haze, rippling sea reflections, shooting stars,
  and a torii gate in calm water.
- Time-of-day pill (Dawn, Day, Dusk, Night, Auto) fixed at the lower right and centred on
  small screens, with a small pause-motion button above it. The selected button uses the
  current accent fill with dark text; accent colours change smoothly with the scene
  keyframes. A chosen time is remembered in `localStorage`; with no saved choice, Auto
  starts from the visitor's local clock time.
- Phone navigation (≤700px) collapses into a small menu with 44px targets; desktop keeps
  the inline link row, and no-JS keeps compact inline links.
- Bilingual hover/focus labels: navigation, section headings, the hero name and
  availability, and the Dawn/Day/Dusk/Night buttons fade between English and Japanese
  without layout shift; touch links work on the first tap.
- Scene pauses when the tab is hidden, the canvas is covered, or the pause-motion button is
  pressed, then resumes. Reduced motion draws a still frame that still updates when a time
  button is pressed and disables the pause button.
- CSS gradient fallback when WebGL is unavailable or JavaScript is off.
- Strict TypeScript, plain CSS (no UI kit or CSS framework), self-hosted subset fonts.
- Contact rows for email, LinkedIn, and GitHub, plus a copy-email button.
- About portrait in a thin-lined frame (`public/portrait.jpg`).
- Resume section with a View resume link to `/resume/cv.pdf` in a new tab and a
  Download link (`public/resume/cv.pdf`).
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

- **Hero:** Tanvin Adnan Turag, Backend Engineer, Dhaka, open to remote work; rotating
  hero roles (Full Stack Engineer, AI Engineer, Backend Engineer).
- Navigation: T · A · T, Work, About, Contact, Resume, GitHub
  (`https://github.com/Calius17`).
- **Projects:** EWU AI Assistant (answers university questions in Bengali, Banglish, and
  English; React, TypeScript, Gemini API), DualKey (payment authorization prototype,
  `github.com/Calius17/Dualkey`), NeedsAI (coming next; compares simple rules with an AI
  model and advises whether to replace, keep, or combine both), and Kanji Sky (coming next;
  every kanji learned becomes a star, with stroke order, review cards, and spaced
  repetition). The first two have detail pages; NeedsAI and Kanji Sky have no links or
  detail pages yet.
- **About:** BSc. in Computer Science & Engineering at East West University; Software
  Engineering major, AI minor; expected graduation Sep 2027; studying for JLPT N3.
- **Journey:** four roles, newest first, each with month/year dates.
- **Skills:** current groups in `src/data/site.ts` (Backend, Web); Payments was removed,
  and Study and Operations are dropped pending the owner's confirmation of which
  technologies belong in Skills (no proficiency ratings or extra tools).
- **About portrait:** `public/portrait.jpg` in a simple thin-lined frame.
- **Contact:** email (`turag17@gmail.com`) with a copy-email button, LinkedIn
  (`linkedin.com/in/taturag`), and GitHub (`github.com/Calius17`).
- **Resume:** fixed path `/resume/cv.pdf` (`public/resume/cv.pdf`), with View resume
  (new tab) and Download links.

Only owner-supplied facts belong here. See `AGENTS.md` for content rules, the design source
of truth, and the font-subsetting caveat.

## Deployment

Pushing to `main` (or manually running the workflow) builds and deploys via GitHub Actions
using `withastro/action@v6` and `actions/deploy-pages@v5`. The custom domain is configured
through `public/CNAME` (`taturag.me`) and `site` in `astro.config.mjs` with no `base`.

Repository setting required once: **Settings → Pages → Source: GitHub Actions**, with DNS
for `taturag.me` pointing to GitHub Pages.

## Project layout

```
src/data/site.ts          facts, projects, milestones, skills, contact, resume path, label pairs
src/components/           Backdrop + Hero, SwapLabel, Projects, About, Journey, Skills, Contact, Resume, Footer
src/scripts/scene.ts      WebGL sea-shrine shader, time controls, persistence, pause/resume
src/scripts/menu.ts       Phone navigation menu
src/layouts/              HTML shell, meta, font preloads, skip link
src/pages/index.astro     page composition
src/styles/               plain CSS, design tokens, scene, sections, responsive rules
design/                   approved sea-shrine design source of truth
public/                   CNAME, favicon, portrait.jpg, resume/cv.pdf, subset fonts + OFL licenses
```

## Fonts

Shippori Mincho and Zen Kaku Gothic New are self-hosted as subset woff2 files under
`public/fonts/` with their SIL Open Font License texts. The current subsets include the
bilingual label glyphs; new Japanese copy may require regenerating the subsets (see
`AGENTS.md`).
