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
  - Navigation (`T · A · T`, Work, About, Contact, GitHub), hero copy
    (`Dhaka · Open to work`, name, and reduced-motion/all-role markup), and Selected
    work rows match the approved design. Projects is rebuilt as the design's numbered
    editorial rows with thin top rules and no cards, driven by `src/data/site.ts`:
    EWU AI Assistant shows both `Live` and `Code` links plus its full stack and tuition
    fee calculator summary, DualKey shows a visible `Code` link to its repository, and
    PayGuard is an unlinked row marked `In progress`. Works without a live site show a
    labelled repository link instead of a bare arrow. Linked project rows shift with
    `translate` on hover/focus so descriptions never reflow. The rotating role cycles through
    `Full Stack Engineer`, `AI Engineer`, and `Backend Engineer`; all three are available to
    screen readers once and shown together under reduced motion. Existing About, Journey,
    Skills, Contact, and Footer content was retained and restyled in the same editorial
    language.
  - About, Journey, and Skills were restyled to share the Selected work editorial
    language: the same section dark fade, Shippori Mincho headings, thin top rules, and
    generous spacing. Journey is a simple newest-first vertical list with a soft fade-in
    on scroll (`IntersectionObserver`; content stays visible without JavaScript and under
    reduced motion). Skills keeps the five owner-confirmed groups unchanged (the owner
    chose `Keep the current groups`), and `AGENTS.md` records that confirmation.
  - Content rules remain in place: newest-first Journey with `<time datetime="YYYY-MM">`,
    owner-confirmed Skills groups, and direct GitHub, email, and LinkedIn contact links.
    Role is `Backend Engineer`; availability reads "Open to work".
  - **Contact (`Contact.astro`, `contact.css`)**: rebuilt in the editorial row style with
    email (`01`), LinkedIn (`02`), and GitHub (`03`), using the owner-confirmed
    `turag17@gmail.com` and `https://www.linkedin.com/in/taturag/`. The email row keeps a
    `mailto:` link and adds a keyboard-operable copy-email button (Clipboard API with a
    legacy fallback and a polite live status). Generic placeholder copy was removed.
  - **Resume (`Resume.astro`, `resume.css`)**: last section before the footer, added to the
    nav. Data points at the fixed path `/resume/cv.pdf` (`public/resume/cv.pdf`, supplied
    by the owner). `View resume` opens the PDF in a new tab with an accessible label; a
    `Download` link uses the same path with `download`.
  - **About portrait (`About.astro`, `about.css`)**: `public/portrait.jpg` (owner-supplied,
    1280×1280) is shown in a simple thin-lined frame beside the About rows. The owner asked
    to avoid the earlier portrait-moon reveal animation; no moon overlay or animation is
    included.
  - **Docs**: `AGENTS.md` and `README.md` updated for Contact, Resume, the portrait frame,
    the expanded nav, fixed asset paths, and removal of stale placeholder wording.
  - Removed `src/scripts/motion.ts` and `src/styles/backdrop.css`; `package.json` and
    `package-lock.json` no longer include `gsap` or `lenis`.
- **Fonts**: regenerated self-hosted subset woff2 files from the Google Fonts OFL originals
  with real Shippori Mincho 400/500/600 and Zen Kaku Gothic New 300/400/500/700 weights,
  covering the site's ASCII/punctuation, source arrows (`↑←→↓`), and existing Japanese
  decoration glyphs; OFL licenses remain. `fonts.css` and preloads now point at the actual
  400/300 faces used by the design.
- **Docs**: `AGENTS.md` rewritten for the sea-shrine design (content, accessibility, and
  deployment rules kept; old visual direction rules removed); README updated.

## Verified

- `npm run check`: 0 errors, 0 warnings, 0 hints.
- `npm run build`: succeeds; static output in `dist/`, including `dist/portrait.jpg` and
  `dist/resume/cv.pdf` (valid `%PDF-1.4` header).
- Built HTML check after Contact/About/Resume changes: section order is
  `work → about → journey → skills → contact → resume`, followed by the footer; nav
  contains Work, About, Contact, Resume, GitHub; Contact has 01 Email, 02 LinkedIn,
  03 GitHub, the `mailto:` address, copy-email button, and live status; About has
  `/portrait.jpg` and no moon overlay; Resume has two `/resume/cv.pdf` links (`View resume`
  with `target="_blank"`/`rel="noopener noreferrer"` and `Download` with `download`).
- Nav width estimated with the real subset font metrics plus the responsive rules at
  320px–1440px (including the new Resume link): fits with at least ~32px to spare at every
  breakpoint (320px needs ~240px of 275px content; 601px needs ~484px of 517px).
- Placeholder grep: no remaining "Placeholder" / "To be added" copy in source or docs
  (only the AGENTS rule forbidding it).
- Built HTML check after the About/Journey/Skills restyle: Journey has
  `data-journey-list`/`data-journey-item` markup, all four `<time datetime="YYYY-MM">`
  values (`2026-01` through `2019-03`), and the reveal script; Skills still lists the
  five owner-confirmed groups (Backend, Payments, Web, Operations, Study).
- Projects data/HTML check: built `dist/index.html` contains numbered rows `01`–`03` with
  no card markup; EWU AI Assistant has the tuition fee calculator summary, full stack
  (`React` through `Google Gemini API`), and both `Live`
  (`https://ewu-ai-assistant.vercel.app`) and `Code`
  (`https://github.com/Calius17/ewu-ai-assistant`) links; DualKey shows a visible `Code`
  link to `https://github.com/Calius17/Dualkey` (no bare arrow-only row link); PayGuard
  has no link and shows `In progress` with no leading whitespace in its summary.
- Built HTML/browser check: title `Tanvin Adnan Turag — Backend Engineer`, meta description
  `Tanvin Adnan Turag is a backend engineer in Dhaka, open to work.`, nav links
  Work/About/Contact/GitHub, hero `Dhaka · Open to work`, and role list all present.
  Shippori Mincho 400 and Zen Kaku Gothic New 300 loaded; no console errors.
- Nav width measured with the loaded font in-browser (before Resume was added): at 360px
  wide the tightened <=360px rule needed ~264px of the 309.6px content width. After adding
  Resume, the widths were re-estimated from subset font metrics; in-browser re-measurement
  is still pending with the rest of browser QA.
- About facts corrected: BSc. in Computer Science & Engineering at East West University;
  expected graduation Sep 2027 is shown with the degree, and the JLPT N3 row no longer
  shows an expected date.
- Shader string equality confirmed with a script against `design/taturag-sea-shrine.html`.
- `package.json` / `package-lock.json` contain no `gsap` or `lenis` entries.

## Still broken / blocked / open

- **Browser QA not yet run for the new sea-shrine scene or the latest sections.** Verify
  WebGL rendering, time buttons, hidden-tab pause/resume, covered-canvas pause/resume, WebGL
  fallback, reduced motion still frames, 320px+ horizontal overflow (especially the
  5-link nav), copy-email button behavior, portrait frame, resume links, contrast, and
  keyboard navigation in Chromium at minimum.
- **Optional `portrait-moon.jpg` reveal was explicitly dropped** at the owner's request
  ("avoid the moon reveal animation"); only `public/portrait.jpg` is used.
- **Live deployment not yet updated.** The previous moonlit redesign is still what is live;
  the new design has not been committed/pushed or deployed.
- **Skills list:** the owner was asked which technologies to list and chose to keep the
  current five groups, so no separate technology inventory was added. Any future list
  still needs the owner to name the exact technologies.
- **Font subset coverage.** Any new Japanese or special glyph beyond the current subset
  needs regenerated woff2 files (keep OFL licenses). `↗` is not in either upstream font and
  falls back to a system symbol font; see `AGENTS.md`.
- **npm audit advisories.** 5 advisories (3 moderate, 2 high) remain in transitive Astro
  tooling (`svgo`, `css-select`, `css-what`, `domutils`); the only automated fix is a
  breaking downgrade to Astro 5.15.9, so it was left unchanged.
