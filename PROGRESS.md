# Progress

Last updated: 2026-12-25

## Current state

The portfolio was redesigned around the approved sea-shrine design in
`design/taturag-sea-shrine.html`. The old backdrop, motion script, their styles, and the
GSAP/Lenis dependencies were removed.

- **Design source of truth**: `design/taturag-sea-shrine.html` (`AGENTS.md` references the
  approved design and requires matching it exactly).
- **Scene (`src/components/Backdrop.astro`, `src/scripts/scene.ts`, `src/styles/scene.css`)**:
  - One fixed `<canvas>` inside an `aria-hidden`, `pointer-events: none` backdrop, plus an
    explicit CSS gradient fallback layer.
  - WebGL fragment shader copied verbatim from the approved design (verified byte-for-byte
    equal to the design's shader string), including colour keyframes, sun/moon paths,
    shooting stars, and torii geometry values.
  - Time-of-day controls (Dawn, Day, Dusk, Night, Auto) match the design and update the
    scene; Auto is off under reduced motion.
  - Drawing stops when the document is hidden, when the canvas is not intersecting, or when
    the canvas is fully covered by opaque content (checked with viewport samples on scroll
    and resize). It resumes automatically.
  - WebGL failure or missing context marks the backdrop as fallback, hides the canvas, and
    leaves the CSS gradient visible.
  - Reduced motion draws one still frame and redraws it on time-button presses and resize.
- **Page styling (`src/styles/base.css`, section CSS, `src/components/*`)**:
  - Tokens and layout match the design: `#060b15` ink, `#f4efe6` text, `#f4efe633` lines,
    `#e9a178` accent, `7vw` inline padding, `88vh` hero, editorial rows with the `700px`
    breakpoint, Shippori Mincho headings, and the fixed time pill.
  - Navigation (`T · A · T`, Work, GitHub), hero copy, and Selected work rows match the
    approved design. EWU AI Assistant from the design was added to `src/data/site.ts`;
    existing About, Journey, Skills, Contact, and Footer content was retained and restyled
    in the same editorial language.
  - Content rules remain in place: newest-first Journey with `<time datetime="YYYY-MM">`,
    derived Skills, and intentional "Placeholder / To be added" email and LinkedIn cards.
  - Removed `src/scripts/motion.ts` and `src/styles/backdrop.css`; `package.json` and
    `package-lock.json` no longer include `gsap` or `lenis`.
- **Fonts**: existing self-hosted subset woff2 files and OFL licenses remain; `fonts.css`
  aliases the 400/300 display weights to the available 500/400 subset files.
- **Docs**: `AGENTS.md` rewritten for the sea-shrine design (content, accessibility, and
  deployment rules kept; old visual direction rules removed); README updated.

## Verified

- `npm run check`: 0 errors, 0 warnings, 0 hints.
- `npm run build`: succeeds; static output in `dist/`.
- Shader string equality confirmed with a script against `design/taturag-sea-shrine.html`.
- `package.json` / `package-lock.json` contain no `gsap` or `lenis` entries.

## Still broken / blocked / open

- **Browser QA not yet run for the new sea-shrine scene.** Verify WebGL rendering, time
  buttons, hidden-tab pause/resume, covered-canvas pause/resume, WebGL fallback, reduced
  motion still frames, 320px+ horizontal overflow, contrast, and keyboard navigation in
  Chromium at minimum.
- **Live deployment not yet updated.** The previous moonlit redesign is still what is live;
  the new design has not been committed/pushed or deployed.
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
