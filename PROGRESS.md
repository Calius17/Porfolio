# Progress

Last updated: 2026-12-26

## Current state

The portfolio was redesigned around the approved sea-shrine design in
`design/taturag-sea-shrine.html`. The old backdrop, motion script, their styles, and the
GSAP/Lenis dependencies were removed.

- **Design source of truth**: `design/taturag-sea-shrine.html` (`AGENTS.md` references the
  approved design and requires matching it exactly).
- **Scene (`src/components/Backdrop.astro`, `src/scripts/scene.ts`, `src/styles/scene.css`)**:
  - One fixed `<canvas>` inside an `aria-hidden`, `pointer-events: none` backdrop, plus an
    explicit CSS gradient fallback layer.
  - WebGL fragment shader keeps the approved design's base shader, colour keyframes,
    sun/moon paths, shooting stars, and torii geometry values, plus approved additive motion
    layers that evaluate to zero when idle or under reduced motion (water ripples, far-sky
    birds, scroll camera and water dimming). Night lanterns were implemented, reviewed, and
    removed at the owner's request; no lantern code or uniforms remain.
  - Time-of-day controls (Dawn, Day, Dusk, Night, Auto) match the design and update the
    scene; Auto is off under reduced motion.
  - The same scene clock drives the page accent palette (`ACCENT_K`, `accentAt`,
    `applyTheme` in `scene.ts`): Night `#a9c4ff`, Dawn `#f4b8b4`, Day `#a8e1ee`, Dusk
    `#ff9b73`. `applyTheme` updates `--accent`, `--line` (`accent` + 20% alpha), and
    `--accent-soft` (accent + 60% alpha) on `:root` only when the rounded colour changes by
    at least 3/255 in a channel, or directly at exact keyframe stops. The keyframes follow
    the sky clock and hit the exact palette at the time-control hours (6, 12, 18.3, 22).
    `--focus-ring` and `--link-underline` alias `--accent`; `base.css` keeps dusk fallbacks
    for no-JS.
  - Bilingual label swaps (`src/components/SwapLabel.astro`, `labels` in `src/data/site.ts`,
    `.swap` styles in `src/styles/base.css`): nav links (Work/作品, About/自己紹介,
    Contact/連絡先, Resume/履歴書), section headings (Selected work/主な作品,
    About/自己紹介, Journey/経歴, Skills/技術, Contact/連絡先, Resume/履歴書), hero
    availability (Open to remote work/リモート勤務希望) and name
    (Tanvin Adnan Turag/タンヴィン・アドナン・トゥラグ), and Dawn/Day/Dusk/Night time
    buttons (夜明け/昼/夕暮れ/夜) fade from English to Japanese and back on hover (hover-capable
    pointers only) or keyboard `:focus-visible`. Both strings share one grid cell (name
    uses an overlaid centered Japanese line) so no box changes size; Japanese spans carry
    `lang="ja"` and `aria-hidden="true"` so screen readers receive the English label once.
    Touch first taps were verified on nav links and time buttons. GitHub and Auto stay
    English-only.
  - Drawing stops when the document is hidden, when the canvas is not intersecting, or when
    the canvas is fully covered by opaque content (checked against cached section/footer
    coverage intervals on scroll; rebuilt only on layout changes). It resumes automatically.
  - **Mobile Safari scroll performance**: the canvas CSS size is fixed to `100lvh`
    (`100vh` fallback) so the drawing buffer only reallocates when viewport width or
    orientation changes, never when the iOS toolbar collapses. Phones (≤700px or coarse
    pointer landscape ≤500px height) render at DPR ≤1 and up to 30fps, use 3 noise octaves
    instead of 5, have no hover wake/hover shimmer, and skip `backdrop-filter` on the time
    pill; touch devices use native scroll (`scroll-behavior: auto`). Scroll camera and
    coverage use cached hero height and interval geometry with no layout reads in the frame
    loop. An opt-in `?fps` overlay reports scene draw rate, rAF rate, mode, and buffer size
    for testing on a physical phone.
  - WebGL failure or missing context marks the backdrop as fallback, hides the canvas, and
    leaves the CSS gradient visible.
  - Reduced motion draws one still frame and redraws it on time-button presses and resize.
  - **Approved motion touches** (implemented one at a time; subtle, base look unchanged
    when idle; off or static under reduced motion):
    - **Water ripples** (`scene.ts`): click/tap on the sea (5 desktop / 2 phone slots) drops
      a soft multi-ring wave packet lasting ~3.2s. On mouse-only desktop hover, stroking
      the pointer across the water leaves a trailing wake of soft expanding rings (a
      16-point ring buffer sampled every 42ms, fading over ~0.7s; disabled at ≤700px) plus
      a small concentric shimmer field under the cursor, eased in and out and absent over
      UI. The first single-ring/click-marker version was replaced after owner feedback;
      this wave packet and hover stroke read as gentle water movement.
    - **Far-sky birds** (`scene.ts`): 5 desktop / 3 phone dark silhouettes cross the far
      sky on a 17s cycle around dawn and dusk.
    - **Scroll camera** (`scene.ts`): leaving the home hero eases the view slightly toward
      the gate and darkens the water behind Selected work; reverses on scroll up.
    - **Opening** (`Intro.astro`, `intro.css`, home only): once per session in a head
      script before paint; horizon line draws, veil fades, name lines rise, total ~1.1s;
      skipped by pointer/key/wheel/Tab; no run on tide arrivals or reduced motion.
    - **Work rows** (`Projects.astro`, `projects.css`): linked project rows draw an accent
      top line from the left and glide arrows on hover/focus-within.
    - **Sticky headings** (`headings.ts`, `headings.css`, desktop ≥900px): section `h2`s
      stick at 28px with an opaque ink mask while content scrolls under, and reveal with a
      masked rise on entry. The hidden reveal state avoids `clip-path` (which stopped
      `IntersectionObserver` from ever intersecting).
    - **Tide transition** (`Tide.astro`, `tide.ts`, `tide.css`): home ↔ project links raise
      a water-colour wave (0.36s), then the next page's head script marks the arrival so
      the wave falls away (0.36s); `sessionStorage("taturag-tide")` flag, bfcache cleanup,
      reduced-motion bypass, other links unaffected.
- **Page styling (`src/styles/base.css`, section CSS, `src/components/*`)**:
  - Tokens and layout match the design with the owner-requested dynamic UI palette:
    `#060b15` ink, `#f4efe6` text, time-of-day accent (`#a9c4ff` Night, `#f4b8b4` Dawn,
    `#a8e1ee` Day, `#ff9b73` Dusk), accent-tinted hairlines, `7vw` inline padding, `88vh`
    hero, editorial rows with the `700px` breakpoint, Shippori Mincho headings, and the
    fixed time pill. Labels (`small`, role, project meta/links), unselected button text,
    selected time button fill (`var(--accent)` with dark `var(--ink)` text), borders,
    focus rings, link underlines, resume hover fill, project-row gradient and the intro
    horizon all use the dynamic palette. The beige selected-button fill and static orange
    accent were removed.
  - Navigation (`T · A · T`, Work, About, Contact, Resume, GitHub), hero copy
    (`Dhaka · Open to remote work`, name, and reduced-motion/all-role markup), and Selected
    work rows match the approved design. Projects is rebuilt as the design's numbered
    editorial rows with thin top rules and no cards, driven by `src/data/site.ts`:
    EWU AI Assistant shows both `Live` and `Code` links plus its full stack and tuition
    fee calculator summary, DualKey shows a visible `Code` link to its repository, and
    NeedsAI and Kanji Sky are unlinked rows labelled `Coming next` with no stack, links or
    detail pages. Works without a live site show a labelled repository link instead of a bare arrow. Linked project rows shift with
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
    Role is `Backend Engineer`; availability reads "Open to remote work".
    `.about-row` now uses `minmax(0, 1fr)` tracks above 700px (with `min-width: 0` on
    `.about-list`), fixing horizontal overflow at 701–900px viewport widths.
  - **Contact (`Contact.astro`, `contact.css`)**: rebuilt in the editorial row style with
    email (`01`), LinkedIn (`02`), and GitHub (`03`), using the owner-confirmed
    `turag17@gmail.com` and `https://www.linkedin.com/in/taturag/`. The email row keeps a
    `mailto:` link and adds a keyboard-operable copy-email button (Clipboard API with a
    legacy fallback and a polite live status). Generic placeholder copy was removed.
  - **Resume (`Resume.astro`, `resume.css`)**: last section before the footer, added to the
    nav. Data points at the fixed path `/resume/cv.pdf` (`public/resume/cv.pdf`, supplied
    by the owner). `View resume` opens the PDF in a new tab with an accessible label; a
    `Download` link uses the same path with `download`. The detail column shows only
    `PDF document` in the accent colour; the raw `cv.pdf` filename label was removed.
  - **About portrait (`About.astro`, `about.css`)**: `public/portrait.jpg` (owner-supplied,
    1280×1280) is shown in a simple thin-lined frame beside the About rows. The owner asked
    to avoid the earlier portrait-moon reveal animation; no moon overlay or animation is
    included.
- **Project detail pages (`src/pages/projects/[slug].astro`, `ProjectTop.astro`,
  `ProjectSections.astro`, `project-page.css`)**:
  - Added static pages at `/projects/ewu-ai-assistant/` and `/projects/dualkey/`, and
    linked project titles in Selected work to them. Each Selected work row with a
    detail page also has an explicit `Docs ↗` link to the project page, styled without
    the hover underline on the title. Pages keep the shared nav (home anchors), hero,
    headings, thin rules, footer, and time controls on a calm, dimmed scene:
    `<Backdrop calm />` adds `.backdrop--calm` (dark scrim in `scene.css`) and slows the
    Auto time-of-day drift in `scene.ts` (homepage speed and shader/constants unchanged).
  - Each project with a page has five typed section slots in `src/data/site.ts`
    (`problem`, `design-decisions`, `architecture`, `what-i-learned`, `next-steps`).
    Only `status: "published"` sections with items render; TODO slots are never
    published.
  - EWU AI Assistant and DualKey publish Problem, Design decisions, and Architecture,
    drafted only from the cloned public repos' code/docs. Their What I learned and Next
    steps slots are `todo`. NeedsAI and Kanji Sky have no detail page, stack, links or
    sections; they are listed as `Coming next`.
  - **Docs**: `AGENTS.md` and `README.md` updated for Contact, Resume, the portrait frame,
    the expanded nav, fixed asset paths, and removal of stale placeholder wording.
  - Removed `src/scripts/motion.ts` and `src/styles/backdrop.css`; `package.json` and
    `package-lock.json` no longer include `gsap` or `lenis`.
- **Fonts**: regenerated self-hosted subset woff2 files from the Google Fonts OFL originals
  with real Shippori Mincho 400/500/600 and Zen Kaku Gothic New 300/400/500/700 weights,
  covering the site's ASCII/punctuation, source arrows (`↑←→↓`), existing Japanese
  decoration glyphs, and the new bilingual label glyphs (including `履 主 な リ モ ー ト
  勤 務 希 望 昼 夕 暮 れ タ ン ヴ ィ ・ ア ド ナ ゥ ラ グ`); OFL licenses remain.
  `fonts.css` and preloads point at the actual 400/300 faces used by the design. All seven
  regenerated files were verified to contain every current bilingual label glyph.
- **Docs**: `AGENTS.md` rewritten for the sea-shrine design (content, accessibility, and
  deployment rules kept; old visual direction rules removed); README updated.

## Verified

- Time-of-day accent palette (headless Chromium with production preview, 2026-12-26):
  `npm run check` passed (0 errors, 0 warnings, 0 hints) and `npm run build` succeeded
  (4 static pages); no console or page errors.
  - Home and all three project pages at reduced motion, clicking Dawn/Day/Dusk/Night set
    `--accent` to exactly `#f4b8b4`, `#a8e1ee`, `#ff9b73`, `#a9c4ff`; `--line` matched the
    accent with `33` alpha, `--accent-soft` with `99`; focus-ring/underline aliases resolved
    to the same colour. Selected time button computed `background-color` was the accent and
    `color` was `rgb(6, 11, 21)` (dark ink, not beige); unselected buttons, `small` labels,
    hero role, project meta/links, time-pill border, row borders and resume controls all
    updated to the current accent.
  - Normal motion: the accent drifts through the keyframes in Auto (46 style updates over
    5s/1573 rAF frames in uncapped headless, never per-frame), and clicking each time button
    eased to the exact palette (settled within ~0.5–1.2s, ending at the exact stops).
    Reduced motion still redraws one still frame and updates the theme immediately on each
    click; WebGL fallback/no-WebGL button clicks update the palette too.
  - WCAG AA contrast measured at all four times:
    - Accent text/controls on ink: Night 11.28:1, Dawn 11.59:1, Day 13.76:1, Dusk 9.55:1;
      selected button dark ink on accent fill uses the same ratios (all pass AA/AAA).
    - Rendered accent labels on content surfaces (About/Contact/Resume/Journey smalls,
      contact link) at worst sampled background: Night 11.04:1, Dawn 10.90:1, Day
      12.79:1, Dusk 8.96:1.
    - Project pages (calm scrim) accent meta/links/status/back link worst case: Night
      5.52:1, Day 5.95:1, Dawn 5.29:1, Dusk 4.99:1 (all ≥ 4.5:1 AA).
    - Time pill unselected accent button text worst case: Night 7.47:1, Dawn 11.51:1, Day
      8.38:1, Dusk 6.50:1; resume hover fill and focus/underline accents use the same
      accent fill/text pairs. Hero copy over the live scene keeps the approved design's
      text-shadow treatment (same as before this change).
- Mobile scroll-performance pass (headless Chromium with Playwright, 2026-12-26):
  `npm run check` passed with 0 errors, 0 warnings, 0 hints; `npm run build` succeeded
  (4 static pages). Desktop 1440×900: scene ready, canvas CSS/buffer 1440×900, time pill
  `blur(14px)`, smooth scrolling intact. Emulated iPhone 13 Pro (390×844, DPR 3, touch):
  canvas CSS and buffer 390×844 at 1x, scene draw capped at ~30fps, time pill
  `backdrop-filter: none`, `scroll-behavior: auto`; height-only resize to 390×760 left the
  buffer at 390×844 (no reallocation); scrolling into a covered section stopped drawing
  (0fps scene) and scrolling back resumed (~30fps); rotating to 844×390 resized the buffer
  to 844×390 at 1x; no console or page errors. Real-device iPhone Safari verification is
  still pending (local builds cannot run iOS Safari).
- Motion touches final verification (headless Chromium, 2026-12-25): `npm run check` passed
  with 0 errors, 0 warnings, 0 hints; `npm run build` succeeded (4 static pages). No console
  or page errors on home or project pages.
  - Ripples: click/tap at 100–2900ms after click (day, dusk, night; torii reflection and
    open water) shows a soft multi-ring distortion/shimmer rising and fading smoothly with
    no hard click ring; phone tap/click produces no errors. Hover strokes across open
    water at day, dusk, and night leave a moving concentric shimmer patch under the cursor
    and a short trailing wake of expanding ripple glints; the effect fades after the
    pointer stops, is absent over UI, and reduced-motion screenshots are byte-identical
    before/after pointer strokes (single still frame).
  - Night lanterns: removed; night scene has no lantern shapes and no lantern uniforms.
  - Birds and scroll camera: far-sky birds visible at dusk; scroll at 280/520px and back
    to 0 eases the view toward the gate, darkens water behind Selected work, and restores.
  - Work rows: hover computed `::before` transform `scaleX(0)` → `scaleX(1)` and arrow
    translate `none` → `4px -4px`; reduced motion removes both.
  - Opening: pending → run → cleared lifecycle completed in ~1.0s after page start; sets
    `sessionStorage("taturag-intro")`, reload skips, click skips, reduced motion hides it;
    no-JS content remains visible (hidden states only under `html[data-intro]`).
  - Sticky headings: desktop heading sticks at `top: 28px`, gets opaque ink backing and
    reveals after entering view; phone 390px and reduced motion keep headings static and
    visible; 320px/390px home and project pages have 0 horizontal overflow.
  - Tide: home → project plays depart (0.36s) then arrival (0.36s) and clears the flag;
    project → home via `/#work` arrives and scrolls to Selected work; direct project load
    and bfcache back are clean; reduced motion navigates immediately with no overlay.
- Project detail page check: `npm run check` (0 errors, 0 warnings, 0 hints) and
  `npm run build` (3 pages: home plus two project pages) succeed. Built HTML has
  links from the EWU AI Assistant and DualKey project titles to their pages, no `TODO`
  text in `dist/`, and section headings only for published EWU/DualKey sections.
- Headless Chromium sweep on home and all three project pages at 320, 390, 700, and
  1440px: no horizontal overflow, no nav overflow, no console/page errors; project pages
  have `.backdrop--calm`, `data-scene="ready"`, 5 time buttons, and no visible `TODO`;
  title links navigate to the correct `h1`.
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
  values (`2026-01` through `2019-03`), and the reveal script. Skills renders the two
  current groups (Backend, Web); Payments, Operations, and Study are absent.
- Projects data/HTML check: built `dist/index.html` contains numbered rows `01`–`04` with
  no card markup; EWU AI Assistant has the tuition fee calculator summary, full stack
  (`React` through `Google Gemini API`), and both `Live`
  (`https://ewu-ai-assistant.vercel.app`) and `Code`
  (`https://github.com/Calius17/ewu-ai-assistant`) links; DualKey shows a visible `Code`
  link to `https://github.com/Calius17/Dualkey`; NeedsAI and Kanji Sky show `Coming next`
  with no stack, links, or project page.
- Project removal and Coming next update (2026-12-26): `npm run check` passed (0 errors,
  0 warnings, 0 hints) and `npm run build` succeeded (3 pages). Built output no longer has
  a removed project page; `dist/index.html` has NeedsAI and Kanji Sky labelled `Coming
  next`, no Payments/Operations/Study skill rows, and no removed project references.
- Built HTML/browser check: title `Tanvin Adnan Turag — Backend Engineer`, meta description
  `Tanvin Adnan Turag is a backend engineer in Dhaka, open to work.`, nav links
  Work/About/Contact/GitHub, hero `Dhaka · Open to work`, and role list all present.
  Shippori Mincho 400 and Zen Kaku Gothic New 300 loaded; no console errors.
- Nav width measured in-browser with the loaded font: 5-link nav with bilingual swap
  labels fits at 320px (nav content right edge 297.6px within 22.4–297.6px padded area;
  no overlap) and across 320–1920px with no horizontal overflow.
- Bilingual swap QA (headless Chromium): all 16 swap labels show English by default
  (`opacity: 1`/Japanese `0`), transition `opacity`, swap to Japanese on hover and on
  keyboard focus (Dawn/Day/Dusk/Night and nav links verified with Tab + `:focus-visible`),
  restore on unhover/blur, and keep host/swap/nav/time/section geometry unchanged.
  Reduced motion disables the transition. CDP accessibility tree contains only English
  names (including Work, About, Contact, Resume, Selected work, Journey, Skills, Dawn, Day,
  Dusk, Night, Tanvin Adnan Turag) and no Japanese; every swap has one English span and one
  `lang="ja"` `aria-hidden="true"` Japanese span. Touch context (`hover: none`) confirmed
  first-tap navigation for About/Contact/Resume and first-tap Dawn button activation.
  Overflow sweep at 320, 360, 375, 390, 480, 600, 700, 701, 720, 750, 768, 800, 850, 900,
  950, 1024, 1280, 1440, and 1920px reported no horizontal overflow or time-pill clipping.
- Built HTML/browser check: title `Tanvin Adnan Turag — Backend Engineer`, meta description
  `Tanvin Adnan Turag is a backend engineer in Dhaka, open to remote work.`, nav links
  Work/About/Contact/Resume/GitHub, hero `Dhaka · Open to remote work` with bilingual
  availability/name, and role list all present.
  Shippori Mincho 400 and Zen Kaku Gothic New 300 loaded; no console errors.
- About facts corrected: BSc. in Computer Science & Engineering at East West University;
  expected graduation Sep 2027 is shown with the degree, and the JLPT N3 row no longer
  shows an expected date.
- Base shader, colour keyframes, sun/moon paths, and torii constants still match the
  approved design; approved motion additions contribute zero when idle/reduced motion.
  Night lanterns were intentionally removed after review.
- `package.json` / `package-lock.json` contain no `gsap` or `lenis` entries.

## Still broken / blocked / open

- **Project page TODO sections awaiting owner input** (not published; `status: "todo"`):
  - EWU AI Assistant: *What I learned* and *Next steps*.
  - DualKey: *What I learned* and *Next steps*.
  - Also ask the owner to confirm the code-derived Problem/Design decisions/Architecture
    drafts for EWU and DualKey before treating them as final personal narrative.
- **NeedsAI and Kanji Sky detail pages:** not built yet; they have no links or page until
  the owner supplies details. Do not describe them as finished or list skills from them.
- **Broader browser QA not yet run for the rest of the sea-shrine scene.** Bilingual swap,
  touch first-tap, overflow, reduced-motion label checks, and the motion touches above were
  verified in headless Chromium; still verify WebGL rendering/fallback, hidden-tab and
  covered-canvas pause/resume, reduced-motion still frames for the scene, copy-email
  behavior, portrait frame, resume links, contrast, and full keyboard navigation across the
  page (and cross-browser Safari/Firefox).
- **Optional `portrait-moon.jpg` reveal was explicitly dropped** at the owner's request
  ("avoid the moon reveal animation"); only `public/portrait.jpg` is used.
- **Live deployment not yet updated.** The previous moonlit redesign is still what is live;
  the new design has not been committed/pushed or deployed.
- **Skills list:** the owner was asked which technologies belong in Skills; Payments was
  removed and Study and Operations were dropped pending the answer. Current groups are
  Backend and Web only. Any additions still need the owner to name the exact technologies.
- **Font subset coverage.** Any new Japanese or special glyph beyond the current subset
  needs regenerated woff2 files (keep OFL licenses). `↗` is not in either upstream font and
  falls back to a system symbol font; see `AGENTS.md`.
- **npm audit advisories.** 5 advisories (3 moderate, 2 high) remain in transitive Astro
  tooling (`svgo`, `css-select`, `css-what`, `domutils`); the only automated fix is a
  breaking downgrade to Astro 5.15.9, so it was left unchanged.
