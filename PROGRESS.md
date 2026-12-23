# Progress

Last updated: 2026-12-23

## Current state

The portfolio is a static, single-page layout with no animation or runtime JavaScript.

- **Page composition**: `src/pages/index.astro` renders `Hero`, `Projects`, `About`,
  `Journey`, `Skills`, `Contact`, and `Footer` in that order. Removed `Header`, `Work`,
  `Colophon`, the night-sky canvas, and the motion scripts for this phase.
- **Content (`src/data/site.ts`)**:
  - Hero: Tanvin Adnan Turag, Backend developer, Dhaka, open to remote work, "See my
    projects" CTA to `#projects`.
  - Projects: DualKey (Python/Flask payment authorization prototype, link to
    `https://github.com/Calius17/Dualkey`) and PayGuard (payment ledger, "In progress"
    status badge).
  - About: CSE at East West University; Software Engineering major; AI minor; expected
    Sep 2027; currently studying for JLPT N3.
  - Journey: four roles in newest-first order with month/year `<time>` dates —
    TechOps Specialist (Lead), Doin Tech (Jan 2026 – Dec 2026); Tech Support, Doin Tech
    (Jan 2025 – Dec 2025); Full Stack Web Developer, Freelance on Fiverr
    (Mar 2021 – Dec 2024); Frontend Developer, CZX Inc. (Jan 2018 – Mar 2019).
  - Skills: grouped strictly from the supplied facts — Backend (Python, Flask), Payments
    (Payment authorization, Payment ledger), Web (Full Stack Web Development, Frontend
    Development), Operations (TechOps, Tech Support), Study (CSE, Software Engineering,
    AI). No ratings or unstated tools.
  - Contact: GitHub link (`github.com/Calius17`) plus visually marked "Placeholder" cards
    for Email and LinkedIn ("To be added", with explanatory hints). No fake addresses,
    `mailto:` links, or profile URLs.
  - Footer: "Taturag" gradient wordmark, © 2026 Tanvin Adnan Turag, "Dhaka · Open to remote
    work", and "Back to top".
- **Section subtitles**: each content section has a small Japanese subtitle in its eyebrow
  (`作品` Projects, `自己紹介` About, `経歴` Journey, `技術` Skills, `連絡先` Contact) with
  `lang="ja"`; English `h2` headings sit below.
- **Static-only / no animation**: zero `<script>` tags, zero runtime scripts, no GSAP or
  Lenis (removed from `package.json` / lockfile), no canvas, and no CSS animations or
  transitions. The moon, clouds, layered ridge SVGs, torii, halo, and CSS star dots are
  static. Hover and focus states change instantly.
- **Styles**: plain CSS in `src/styles/` — `fonts.css`, `base.css`, `hero.css`,
  `projects.css`, `about.css`, `journey.css`, `skills.css`, `contact.css`, `footer.css`,
  `responsive.css`, imported by `global.css`.
- **Fonts**: regenerated all five woff2 subsets (`Shippori Mincho` 500/600, `Zen Kaku
  Gothic New` 400/500/700) from the OFL originals so the new Japanese glyphs
  `自己紹介経歴技術連絡先` are covered alongside all previously included characters. OFL
  license files remain in `public/fonts/`.
- **Docs**: `AGENTS.md` and `README.md` updated for the static phase, content rules,
  placeholder rules, responsive breakpoints, and font-subset caveat.
- **Deployment fixed (2026-12-23)**: GitHub Pages was still on legacy branch publishing
  with no custom domain. Repository Pages settings were updated via API to
  `build_type: workflow` and `cname: taturag.me` (HTTPS enforced, certificate approved for
  `taturag.me` and `www.taturag.me`). The static rewrite was committed and pushed to
  `main`; workflow run `51305598031` built and deployed it successfully. The stale
  Copilot draft PR #1 was closed as resolved.

## Verified

- `npm run check`: 0 errors, 0 warnings, 0 hints.
- `npm run build`: succeeds; one static page written to `dist/`.
- Font coverage via `fontTools`: all five woff2 files contain every previous glyph plus
  `自己紹介経歴技術連絡先` (Shippori 153/153 glyphs, Zen Kaku 152/152).
- Headless Chromium (Playwright Core + local Playwright Chromium) against
  `npm run preview` at `127.0.0.1:4321`:
  - Zero console errors, zero page errors.
  - Zero `<script>` tags, `document.getAnimations().length === 0`, and zero elements with
    non-zero transition durations or CSS animation names.
  - No horizontal overflow and no off-screen content at widths 320, 360, 390, 420, 480,
    640, 680, 760, 768, 840, 860, 900, 920, 960, 1024, 1100, 1280, 1440, 1920.
  - Fonts report `loaded`; all five Japanese subtitles and hero decorative text render
    with the self-hosted subsets.
  - "See my projects" click sets `#projects` and lands the section top at the viewport top.
  - Tab order: Skip to content → See my projects → DualKey GitHub link → GitHub contact
    card → Back to top. Focus-visible outline (2px, solid) is present on each.
  - First Tab reveals the skip link above the fold; Enter moves focus to `main#main`.
  - External links carry `target="_blank"`, `rel="noopener noreferrer"`, and labels noting
    "(opens in a new tab)"; external link hrefs match the supplied URLs.
  - Content checks confirmed all required facts, headings, dates, and placeholder text.
  - Visual review of full-page and per-section screenshots at 1440, 1024, 768, 390, and
    320 widths; mobile hero, cards, timeline, skills, contact placeholders, and footer
    wordmark all checked.
- Live deployment verified against `https://taturag.me/`:
  - `https://taturag.me/` returns `200` with title `Tanvin Adnan Turag — Backend developer`;
    both `http://taturag.me/` and `https://www.taturag.me/` return `301` to
    `https://taturag.me/`; `https://calius17.github.io/Porfolio/` redirects to the custom
    domain.
  - Live Chromium check at 1440px and 390px: zero console/page errors, zero failed requests,
    CSS/fonts/favicon all `200`, fonts `loaded` including the Japanese subtitle glyphs, no
    horizontal overflow, zero scripts/animations, and all sections, subtitles, placeholders,
    and links render as expected.

## Still broken / blocked / open

- **Email and LinkedIn details not supplied.** Both contact cards intentionally show
  "Placeholder / To be added" with hints. Replace them in `src/data/site.ts` /
  `Contact.astro` once the owner provides the real address and profile URL.
- **Skills list has no separate owner-supplied inventory.** The five groups are derived
  from the supplied projects, roles, and education. If the owner wants a specific skills
  list, add only those facts.
- **Live hosting verified (2026-12-23).** GitHub Pages source is **GitHub Actions** and the
  custom domain `taturag.me` is configured with HTTPS enforced; DNS A records and `www`
  CNAME already point to GitHub Pages. Workflow run `51305598031` on commit `95283fc`
  completed successfully. Future pushes to `main` deploy automatically.
- **Font subset coverage.** Any new Japanese or special glyph beyond the current subset
  needs regenerated woff2 files (keep OFL licenses). See `AGENTS.md`.
- **npm audit advisories.** 5 advisories (3 moderate, 2 high) remain in transitive Astro
  tooling (`svgo`, `css-select`, `css-what`, `domutils`); the only automated fix is a
  breaking downgrade to Astro 5.15.9, so it was left unchanged.
- **WebKit/Firefox not tested.** QA was Chromium-only; visual checks in Safari/Firefox
  (especially `backdrop-filter` on glass panels) remain.
