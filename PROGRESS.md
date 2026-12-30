# Progress

Last updated: 2026-12-30

## Current state

The portfolio was redesigned around the approved sea-shrine design in
`design/taturag-sea-shrine.html`. The old backdrop, motion script, their styles, and the
GSAP/Lenis dependencies were removed. The area below the hero was then redesigned in the
same sea/sky language (hero, scene, and time controls unchanged); see the latest entries
at the end of Current state and the start of Verified.

- **InvoiceProof, Skills expansion, Resume/cleanup, OG image, 404 page, DualKey summary (2026-12-30)**:
  - **InvoiceProof (`src/data/site.ts`)**: added as project `01` (`slug: "invoiceproof"`)
    ahead of EWU AI Assistant (`02`), DualKey (`03`), NeedsAI (`04`), and Kanji Sky (`05`).
    Includes the owner-supplied summary, 10-item stack in exact order (`FastAPI`,
    `PostgreSQL/pgvector`, `Redis/RQ`, `Gemini API`, `Python`, `Tesseract`, `OpenCV`,
    `React`, `TypeScript`, `Docker`), `Demo` and `Code` links, and published `Problem`,
    `Design decisions`, and `Architecture` sections drafted strictly from
    `github.com/Calius17/invoiceproof` (incorporating the 186 passing / 1 skipped tests,
    99.81% header-field accuracy and 13/13 planted errors on a synthetic, non-held-out
    evaluation set, and ~22 ms median file validation in a 5,000-record test database).
    `What I learned` and `Next steps` remain `status: "todo"` and are not rendered.
  - **DualKey summary (`src/data/site.ts`)**: updated to `"Payment authorization prototype
    with two-person approval, TOTP, signed single-use tokens, anomaly flags and a
    hash-chained audit log."`
  - **Skills (`src/data/site.ts`)**: added `C++`, `Java`, `Rust` (Languages); `FastAPI`,
    `SQLAlchemy`, `Alembic`, `Redis`, `RQ`, `Nginx` (Backend); `pgvector` (Data); and
    `Claude API`, `OpenAI API`, `RAG`, `structured LLM output`, `prompt-injection defense`,
    `semantic search`, `Tesseract OCR`, `OpenCV` (AI). No SignalSlip references added.
  - **Resume & cleanup**: `public/resume/cv.pdf` was already replaced with the updated
    PDF (39,476 bytes, valid `%PDF-`) and `public/resume/temp.md` was already deleted in
    the working tree; no duplicate CV file remained in the project root.
  - **Social preview image (`public/og-image.png`, `src/layouts/BaseLayout.astro`)**:
    captured a clean 1200×630 dusk hero screenshot (`public/og-image.png`) and added
    `og:image` (absolute URL `https://taturag.me/og-image.png`), `og:image:width`,
    `og:image:height`, `og:image:alt`, `twitter:card="summary_large_image"`, and
    corresponding Twitter title/description/image/alt tags in `BaseLayout.astro`.
  - **404 page (`src/pages/404.astro`)**: added in the same sea-shrine editorial style
    with `<Backdrop calm />`, shared nav/phone menu, footer, and a `← Back home` link.
  - **Docs**: updated `AGENTS.md`, `README.md`, and `PROGRESS.md` to match.
- **Manual pause feature removed (2026-12-26)**:
  - Removed the fixed pause-motion button from `Backdrop.astro` and all manual pause
    logic: `scene.ts` no longer tracks `paused`, toggles `motion-paused` or button state,
    or branches the scene loop, camera/hover easing, `shouldRun`, and time-button redraws
    on it. `Hero.astro` role rotation runs continuously unless reduced motion is active.
  - Removed the `.motion-toggle` style block from `scene.css` and the `html.motion-paused`
    rules from `water.css` and `hero.css`.
  - Footer bottom padding reduced from `136px` to `84px` on desktop and ≤640px, since only
    the fixed time pill remains at the bottom of the page.
  - Kept unchanged: automatic stop/resume when the tab is hidden or canvas covered, time
    persistence and Auto clock behavior, reduced-motion still frame with time-button
    redraws, and the five-button time pill.
- **Closing actions compact layout + inline copy icon + single Resume action (2026-12-26)**:
  - **Root fixes**: after removing the separate Copy email and Download blocks, the
    remaining cards had been over-stretched (email and View resume spanning the full panel,
    copy icon pushed to the far edge) and the email card no longer had a single clear
    action. Contact now renders Email (accent), LinkedIn, and GitHub in three equal compact
    columns at ≥1000px (email alone on a row at 701–999px, all stacked ≤700px), with the
    copy icon immediately beside the address and the `mailto:` link on the address itself.
    Resume keeps only the `View resume` card and matches the email card's footprint at every
    breakpoint and the shared card height/padding (32px copy icon with negative block margin
    so it doesn't inflate the email row; 44px touch target).
  - **Contact (`Contact.astro`, `contact.css`, `contact.ts`)**: the separate Copy email
    card is gone; the accent email card holds a `mailto:` anchor for the address and a
    compact 32px copy icon button (44px hit area, solid ink border/icon on the accent fill,
    accent icon on solid ink when hovered/focused/copied, copy → check icon swap). Clipboard
    API still falls back to a temporary textarea, updates `aria-label`/`title`, and
    announces via the polite `role="status"` live region for 2s. No copy label/value is
    pushed to the card edge and no separate copy block exists.
  - **Resume (`Resume.astro`, `resume.css`)**: removed the Download card and the taller
    min-height overrides, leaving only the new-tab `/resume/cv.pdf` View resume link. Its
    grid spans one full row at 701–999px and one equal third at ≥1000px, identical to the
    email card footprint.
  - **Docs**: updated `AGENTS.md` and `README.md` for the inline copy icon, single Resume
    action, and compact closing-card layout.
- **Readability pass: weights, sizes, solid contrast and clean rendering (2026-12-26)**:
  - **Root causes of the remaining hard-to-read text**: body/card copy was still
    `font-weight: 300` at 16px with `-webkit-font-smoothing: antialiased` / grayscale
    smoothing; theme buttons were 12px with 0.14em tracking and labels were 11.2px
    (Contact/Resume) with 0.2em tracking inside wide uppercase CSS; cards used `1rem` copy,
    primary-card labels used `opacity: 0.72` over the accent fill, dark cards used
    accent-tinted translucent-looking fills, and other secondary text used
    `color-mix(..., transparent)`; the time pill and pause button still carried
    `backdrop-filter: blur(14px)`, the hero/project lede carried `text-shadow`, closing
    cards had `data-reveal`/transform transitions and hover/press transforms, bilingual
    labels cross-faded with opacity in the same grid cell, and Work preview panels faded
    with opacity.
  - **Typography tokens and loaded weights (`base.css`, `fonts.css`, `BaseLayout.astro`)**:
    added `--text-soft`, `--surface`, `--weight-body: 400`, `--weight-label: 500`,
    `--label-tracking: 0.06em`, `--label-size: 0.8125rem` (13px), `--text-control:
    0.875rem` (14px) and `--text-card: 1.0625rem` (17px). Body/card copy uses 400 and
    small uppercase labels/theme buttons use 500; 400 and 500 Zen Kaku Gothic New are
    preloaded (300 declaration removed). All 43 Japanese glyphs currently used are present
    in the 300/400/500/700 subsets. Kept Zen Kaku Gothic New since the requested weights
    are now genuinely loaded; Shippori Mincho headings remain.
  - **Sizes and contrast (`base.css`, `scene.css`, `contact.css`, `skills.css`,
    `about.css`, `journey.css`, `projects.css`, `project-page.css`, `footer.css`,
    `intro.css`, `hero.css`)**: card labels 13px, theme buttons 14px, closing card values
    17px (up from 16px), project preview chips 13px, project index 13px. Theme switcher
    uses solid `var(--text)` on solid `var(--surface)` and solid `var(--ink)` on
    `var(--accent)` when selected in normal/hover/focus states. Closing dark cards use
    solid `var(--surface)` with `var(--text)` values and `var(--accent)` labels; primary
    accent cards use solid `var(--ink)` for both label and value (no label opacity).
    Computed ratios across all four themes: accent on surface 8.99–12.94, accent/ink
    pairs 9.55–13.76, body/soft text on surface and ink 13.92–17.19 (all exceed 4.5:1).
    Bilingual labels swap via `visibility` (no overlapping opacity crossfade).
  - **Rendering cleanup (`base.css`, `scene.css`, `contact.css`, `Contact.astro`,
    `Resume.astro`, `projects.css`, `project-page.css`)**: removed all
    font-smoothing overrides, text-shadow, backdrop-filter/blur, and transform/filter
    effects from the theme controls, closing cards and preview text. Closing cards no
    longer use `data-reveal` (always visible, no transform/opacity fade); closing card
    hover/focus only changes border colour. Work previews switch visibility at full
    opacity on hover/focus (phones/reduced motion always visible). No `backdrop-filter`
    or blur remains in CSS; decorative water/ripple opacity and non-text icon/line
    transitions stay.
- **Skills, title/meta consistency, DualKey stack, crisp text (2026-12-26)**:
  - **Skills (`site.ts`, `skills.css`)**: replaced the two groups with the owner-supplied
    seven compact groups: Languages (TypeScript, JavaScript, Python, SQL, HTML, CSS),
    Frontend (React, Next.js, Redux, Tailwind CSS, Material UI, Vite), Backend (Node.js,
    Express, Flask, REST APIs), Data (PostgreSQL, Supabase, Prisma, MongoDB, SQLite),
    Cloud & Tools (Docker, AWS, Oracle Cloud, Vercel, Linux, Git, GitHub Actions), AI
    (scikit-learn, Gemini API, anomaly detection), and Testing & Security (pytest, Vitest,
    Playwright, RBAC, TOTP/MFA). Chips and spacing tightened for quick scanning; no
    percentage bars, ratings, or SignalSlip references.
  - **Consistency (`site.ts`, `index.astro`)**: page title and meta description now read
    `AI Engineer · Full Stack & Backend` (title `Tanvin Adnan Turag — AI Engineer · Full
    Stack & Backend`; description `Tanvin Adnan Turag — AI Engineer · Full Stack & Backend
    in Dhaka, open to remote work.`). Rotating hero roles are unchanged. DualKey stack
    now lists Python, Flask, scikit-learn, and pytest (Selected work detail line, preview
    chips, and project page meta).
  - **Blurry text root cause and fix (`base.css`, `headings.css`, `skills.css`,
    `projects.css`, `contact.css`, `tide.css`, `scene.css`, `water.css`)**:
    - Root causes: reveal/heading/chip animations ended at persistent
      `transform: translate3d(0, 0, 0)` (keeping text on GPU composited layers with 3D
      transforms); the tide layer carried an unconditional `will-change: transform`; the
      `.time` control put `backdrop-filter: blur(14px)` directly on the parent of its text
      buttons (and mobile centering used fractional `translate: 50%`); `body` forced
      `-webkit-font-smoothing: antialiased` / grayscale smoothing. The 24px hero/project
      `text-shadow` is the approved design's soft shadow and was kept; fonts load real
      300/400/500/700 weights so there was no faux bold, and contrast was already AA/AAA.
    - Fixes: all reveal/heading/chip/preview/row transitions use 2D transforms and settle
      at `opacity: 1` and `transform: none`; no persistent 3D transforms remain. Tide
      `will-change` applies only while `data-tide` is active and its keyframes use 2D
      transforms. Frosted styling moved to `.time::before` / `.motion-toggle::before`
      layers behind the labels (disabled on phones/mobile Safari as before), mobile
      centering uses auto margins instead of `translate`, and the font-smoothing override
      was removed. Water-light drift uses 2D `translateX`. Time pill and pause button
      geometry preserved.
- **Phone navigation, remembered time, local Auto, pause motion (2026-12-26)**:
  - **Phone menu (`Hero.astro`, `ProjectTop.astro`, `src/scripts/menu.ts`, `hero.css`,
    `BaseLayout.astro`)**: a head script adds `html.js` before paint. At ≤700px with JS,
    the inline nav links collapse into a 44×44 icon toggle positioned inside the existing
    nav height (so the hero does not move), opening an absolute panel of five 44px-high
    links with `aria-expanded`/`aria-controls`/accessible labels. Escape closes and returns
    focus, outside pointerdown and link clicks close, resizing above 700px closes. No-JS
    keeps the compact inline links. Desktop nav is unchanged; project pages share the menu.
  - **Remembered time of day (`scene.ts`)**: manual time choices persist in
    `localStorage("taturag-time")` (`"6"`, `"12"`, `"18.3"`, `"22"`, or `"auto"`), guarded
    in try/catch, restored on home and project pages and honored under reduced motion.
    With no manual choice, Auto begins at the visitor's local clock hour instead of the
    fixed 18.2 default. Clicking Auto saves `"auto"` only when motion is allowed.
  - **Pause motion (`Backdrop.astro`, `scene.ts`, `scene.css`, `water.css`, `Hero.astro`,
    `footer.css`)**: a fixed 44px `.motion-toggle` button sits above the time pill
    (centred above it at ≤700px; footer bottom padding is `136px` to clear both). Pause
    stops the scene rAF loop on a frozen frame (preserving the
    shader clock), pauses the water-light CSS animation and hero role rotation, and
    resumes from the frozen state; choosing a time while paused draws one frame at that
    time. Button exposes `aria-pressed`, title `Resume motion`, and is disabled/pressed
    under reduced motion. `html` now also has `overflow-x: clip` because the animated
    water-light layer's 2% translate could push `scrollWidth` past the viewport at some
    animation phases.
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
- **Below-hero sea/sky redesign (2026-12-26)**:
  - **Water language (`WaveLine.astro`, `water.css`)**: every section below the hero,
    the closing band, and the footer now sit on deep-water gradients tinted by the live
    `--accent` (`radial-gradient` + `linear-gradient` with `color-mix`), with slow 26s
    drifting light pools (`::before`, `transform`/`opacity` only), fine static ripple
    lines (`::after`), and thin wave-line dividers. Flat-black section backgrounds were
    replaced and vertical spacing tightened: desktop sections `clamp(84px, 7.6vw, 116px)`
    top / `clamp(72px, 6.8vw, 100px)` bottom, phones 72/60 at ≤700px and 58/48 at ≤480px;
    the hero remains unchanged. `water.css` is imported by `global.css` after `base.css`.
  - **Work (`Projects.astro`, `projects.css`)**: larger linked rows
    (`minmax(0, 1fr) minmax(250px, 340px)` grid, titles up to `2.7rem`) with a
    decorative `aria-hidden` preview panel built from existing project data (number,
    title, up to four stack chips — no new facts) that is hidden at rest and glides/fades
    in on hover and keyboard focus-within on desktop. The panel stays visible and stacked
    under the row text on phones, no-hover pointers, and under reduced motion. `Coming
    next` rows are quieter dashed outlines with a dashed decorative panel.
  - **About / Journey / Skills**: About pairs `public/portrait.jpg` beside the education
    facts and current JLPT N3 study on desktop (stacked on phones); the homepage now
    passes `portrait` to `BaseLayout` to preload `/portrait.jpg`, and the image uses
    `loading="eager"` + `fetchpriority="high"`. Journey is a newest-first timeline with
    an accent track line that fills with scroll progress (`--journey-progress`, `scaleY`
    only) and lights each entry/date as it enters the reading band; all four entries,
    order, and `<time datetime="YYYY-MM">` values are preserved. Skills renders the
    owner-confirmed Backend (Python, Flask) and Web (Full Stack Web Development, Frontend
    Development) groups as compact chips that drift in with a small stagger.
  - **Closing panel (`index.astro`, `Contact.astro`, `Resume.astro`, `contact.css`,
    `resume.css`, `contact.ts`)**: Contact and Resume share one `.closing-band` >
    `.closing-panel` bordered panel on a water band with large action buttons in a
    two-column desktop / single-column phone grid. Contact keeps email `mailto:`
    (accent primary), copy-email button with clipboard fallback and polite live status,
    LinkedIn, and GitHub; Resume keeps `View resume` (`target="_blank"`,
    `rel="noopener noreferrer"`, primary) and `Download` (`download`) at the fixed
    `/resume/cv.pdf` path. The copy logic moved to `src/scripts/contact.ts` and is
    initialized from `BaseLayout`. The closing band carries its own `WaveLine`;
    Contact's inner wave line is hidden (the panel border replaces it) and Resume's wave
    line is the divider inside the panel, above the Resume heading.
  - **Footer**: closes on the water gradient with a wave line, and bottom padding clears
    the fixed time pill at the end of the page.
  - **Motion (`reveal.ts`, `headings.ts`, CSS)**: section headings split into measured
    lines (via `.heading-word` measurement, preserving original text in
    `dataset.headingText` and re-splitting after fonts/resize) and rise line by line with
    a masked stagger on entry. `[data-reveal]` items rise/fade with up to 70ms sibling
    stagger (capped at 6) once intersecting. Closing buttons soft-press on `:active` and
    lift 2px on hover under `@media (hover: hover)`. Hidden initial states are armed only
    by JS classes (`.reveal-ready`, `.heading-lines`, `.journey-wrap--animated`), so
    content is fully visible without JS or under reduced motion. Only `transform` and
    `opacity` animate; no new libraries. Desktop sticky headings (≥900px) still apply to
    sections outside the closing panel; closing-panel headings stay static.
  - **Scene coverage (`scene.ts`)**: `coverNodes` now includes `.section`,
    `.closing-band`, `.closing-panel`, and `.site-footer`; with opaque section
    backgrounds the scene pauses when covered and time-button clicks still apply the
    active button/theme while covered.
  - **Content integrity**: `src/data/site.ts` was not changed. Owner-confirmed facts,
    project links/summaries, newest-first Journey dates, Backend/Web skill groups, contact
    links, copy-email behavior, and resume links are preserved; TODO project sections
    remain unpublished and NeedsAI/Kanji Sky remain unlinked `Coming next` rows.
  - **Docs**: `AGENTS.md` updated for `WaveLine.astro`, `water.css`, `reveal.ts`,
    `contact.ts`, the closing panel, water backgrounds, new motion/reduced-motion rules,
    and responsive spacing.

## Verified

- InvoiceProof, Skills, OG image, 404, DualKey update verification (headless Chromium /
  Brave with SwiftShader against production `dist/`, 2026-12-30): `npm run check` passed
  (0 errors, 0 warnings, 0 hints) and `npm run build` succeeded (5 static routes: `/`,
  `/projects/invoiceproof/`, `/projects/ewu-ai-assistant/`, `/projects/dualkey/`, and
  `/404.html`). Verified across 320px, 390px, and 1440px viewports on all 5 routes: 0
  runtime errors, 0 horizontal overflow, 0 nav overflow, exact project order (`01`
  InvoiceProof → `05` Kanji Sky), `og:image` (`https://taturag.me/og-image.png`),
  `og:image:alt`, `twitter:card="summary_large_image"`, no `TODO` text, no `SignalSlip`
  references, and `public/resume/temp.md` absent from `public/` and `dist/`. Visually
  inspected `public/og-image.png` (1200×630, no scrollbar), `/projects/invoiceproof/`,
  `/404.html`, and 320px mobile hero. No push/deploy made (waiting on owner review).
- Manual pause removal verification (2026-12-26): `npm run check` passed (0 errors, 0
  warnings, 0 hints) and `npm run build` succeeded (3 static pages). Grep of `src/` and
  built output found no `motion-toggle`, `motion-paused`, `Pause motion`, `Resume motion`,
  or manual pause references; built home has the five time buttons and no pause button,
  and built footer CSS uses `84px` bottom padding (formerly `136px`). `scene.ts` still
  stops on hidden/covered states and reduced motion still calls `draw(0)` for a still
  frame with time-button redraws. Visual check is left for the owner's local `npm run`
  review; no deploy made.
- Closing-actions compact layout verification (2026-12-26): `npm run check` passed (0 errors,
  0 warnings, 0 hints) and `npm run build` succeeded (3 static pages). Built `dist/index.html`
  has no Download action and no separate Copy email block; Contact has one accent email card
  containing the `mailto:turag17@gmail.com` anchor and one `[data-copy-email]` icon button
  (plus LinkedIn and GitHub cards), and Resume has one `View resume` link to
  `/resume/cv.pdf` (`target="_blank"`, `rel="noopener noreferrer"`). Built CSS applies three
  equal columns for Contact at ≥1000px, an email-own-row layout at 701–999px, one column at
  ≤700px, and Resume uses the identical grid footprint (full row at 701–999px, one equal
  third at ≥1000px) with shared `.closing-btn` padding/min-height and no taller override.
  Copy icon uses solid ink border/icon with no opacity or blur; clipboard fallback, copied
  state, aria/title updates, and live status are wired. Visual check at 320px and wider is
  left for the owner's local `npm run` review; no deploy made.
- Readability pass verification (2026-12-26): `npm run check` passed (0 errors, 0
  warnings, 0 hints) and `npm run build` succeeded (3 static pages). Font preloads now
  reference Zen Kaku Gothic New 400 and 500; `fonts.css` declares 400/500/700 (300 removed)
  and fontTools confirmed all 43 current Japanese glyphs exist in each Zen Kaku subset used.
  Grep of `src` and built CSS found no `text-shadow`, `backdrop-filter`, `blur(`, or
  `font-smoothing`, and no `font-weight: 300` usage; the only remaining `opacity` values
  are decorative water/wave layers, Journey nodes, the disabled non-text motion icon, and
  JS-gated entrance animations that end at full opacity (hero role rotation and bilingual
  swaps no longer fade text).
  Contrast calculation: accent-on-surface 8.99–12.94, ink-on-accent/accent-on-ink
  9.55–13.76, text-soft/text on surface and ink 13.92–17.19 for Dawn/Day/Dusk/Night.
  Theme buttons are `var(--text-control)` 14px/500 on `--surface` (ink on accent when
  selected); closing card labels are 13px/500 and values 17px/400; primary labels and
  values use solid ink, secondary labels accent and values text. Closing/Resume markup no
  longer carries `data-reveal`, and `contact.css`/`scene.css` contain no transform,
  opacity, filter or blur on those controls. Visual check at 100%/125%/150% and on real
  phones is left for the owner's local `npm run` review; no deploy made.
- Skills / title-meta / DualKey / crisp-text changes (2026-12-26): `npm run check` passed
  (0 errors, 0 warnings, 0 hints) and `npm run build` succeeded (3 static pages). Built
  `dist/index.html` title is `Tanvin Adnan Turag — AI Engineer · Full Stack & Backend`, meta
  description is `Tanvin Adnan Turag — AI Engineer · Full Stack & Backend in Dhaka, open to
  remote work.`, all seven Skills groups and all 36 listed chips render (Languages,
  Frontend, Backend, Data, Cloud & Tools, AI, Testing & Security), DualKey's stack line and
  preview chips include scikit-learn and pytest, and grep found no `SignalSlip` text in
  source or built output. CSS/HTML check confirms reveal, heading, chip and preview end
  states are `transform: none`, no `translate3d` remains in `src/styles`, `will-change:
  transform` appears only on active tide states, and `backdrop-filter` is on the control
  `::before` layers, not on the text-bearing `.time` element. Visual review at 100%/125%/
  150% scaling across the four themes, desktop/mobile, and Japanese labels is left for the
  owner's local check (no deploy made).
- Phone nav / time memory / local Auto / pause motion verification (headless Chromium with
  SwiftShader against production preview `http://127.0.0.1:4321`, 2026-12-26):
  `npm run check` passed (0 errors, 0 warnings, 0 hints) and `npm run build` succeeded
  (3 static pages). Automated matrix at 390×844 and 1440×900 passed 96/96 checks with
  0 console/page errors, 0 layout-shift entries (CLS 0) through load, menu, time, and pause
  interactions, and 0 horizontal overflow at all four times:
  - **Phone menu at 390**: closed shows only the 44×44 toggle and hides the links; open
    panel has five 44px-high links, does not move hero (top unchanged), avoids bottom
    controls/no overlap; Escape closes and restores focus, outside click and link click
    close (`#about` scrolls correctly); no-JS at 390 still shows the five inline links and
    hides the toggle. Desktop 1440 keeps the inline row (toggle hidden, link height 20px).
    Project page menu works with `/#` links and 44px targets.
  - **All four times at 390 and 1440**: Dawn `#f4b8b4`, Day `#a8e1ee`, Dusk `#ff9b73`,
    Night `#a9c4ff` settled to exact accent/`--line`/`--accent-soft`, selected button
    fill accent with dark ink text, Auto unselected, stored choice (`"6"`, `"12"`,
    `"18.3"`, `"22"`); no overlap between time pill, pause button, nav and menu toggle, no
    scrollWidth overflow, no shell geometry change, CLS 0. Remembered Dusk after reload;
    Auto saved as `"auto"`; Day chosen on a project page persisted to home; saved Dawn
    honored under reduced motion on a project page. Mocked local clock 12:00 and 22:00 with
    no saved choice started Auto at local time (`#a8e1ee` / `#a9c4ff`, Auto pressed).
  - **Pause motion**: 44×44 button with no overlap; pressed state/title/class update,
    water-light `animationPlayState: paused`; draw counter and screenshots showed 0 scene
    draws over 4.4s while paused, role text and accent frozen; choosing Night while paused
    applied `#a9c4ff` immediately; resume returned water animation to running and scene
    drawing; under reduced motion button is disabled, `aria-pressed="true"`, Auto off, no
    water animation.
  - **Links, CV, email**: all internal hashes resolve; external links (GitHub, LinkedIn,
    EWU Live/Code, DualKey Code) have `target="_blank"` and
    `rel="noopener noreferrer"`; project links navigate to the right detail page; mailto
    `turag17@gmail.com` present; `/resume/cv.pdf` returns 200 `application/pdf` `%PDF-`
    (13,541 bytes), View resume opens a new tab, Download emits `cv.pdf`; copy-email wrote
    `turag17@gmail.com` to clipboard, showed Copied/status, and reset after ~2s; footer
    bottom row clears controls at page bottom. Extra sweep at 320, 360, 390, 480, 600,
    700, 701, and 1440 on home and both project pages passed all overflow/menu/target
    checks with no errors. (Local preview runs used headless Chromium + SwiftShader, where
    desktop scene drawing is slow, so time-easing waits were extended up to 35s; this is
    not a layout or console failure.)
- Below-hero sea/sky redesign verification (headless Chromium against the local dev server
  on `127.0.0.1:4321`, 2026-12-26; launched with `--use-angle=swiftshader
  --enable-unsafe-swiftshader`): `npm run check` passed (0 errors, 0 warnings, 0 hints)
  and `npm run build` succeeded (3 static routes: home plus both project pages). No page
  errors and no console errors beyond headless GPU `ReadPixels` stall warnings during
  screenshots.
  - **Assets**: `/portrait.jpg` HTTP 200 `image/jpeg` (206,040 bytes; `naturalWidth`
    1280 desktop and phone, also loaded with JS disabled) with a `<link rel="preload"
    as="image" href="/portrait.jpg">` on the home page; `/resume/cv.pdf` HTTP 200
    `application/pdf` starting `%PDF-`.
  - **Water backgrounds / dividers**: 8 `.wave-line` elements on home, 7 visible
    (Contact's inner wave hidden inside the closing panel; Resume's wave sits 30px above
    the Resume heading with no overlap). Section background is `rgb(5, 12, 23)` with
    accent-tinted gradient images; `::before` uses the 26s `water-light` animation
    (transform/opacity only); reduced motion sets it to `animation: none`, opacity 0.36.
    Section padding measured `109.44px / 97.92px` at 1440px, `58px / 48px` at 390px.
  - **Headings**: all six home section headings split into `.heading-line` wrappers
    (single line each at 1440px); on scroll the line inner transitions from offset to
    `translate3d(0,0,0)`/opacity 1; desktop `h2` is `position: sticky`, top 28px, adds
    `is-stuck` with opaque water-toned `::before` backing while scrolling, and closing
    panel headings remain static. Both project pages reveal all three published section
    headings on entry.
  - **Work**: linked rows use the large two-column layout (title 43.2px at 1440px);
    upcoming rows have dashed borders. Clean hover check: preview opacity `0` /
    `translate3d(30px,0,0)` at rest → opacity `1` / `translate3d(0,0,0)` on hover, row
    content shifts 12px, arrows move `4px -4px`, and preview returns to hidden after the
    pointer leaves. Keyboard focus-within on the second project also reveals its preview.
    Phone 390px: single-column rows, preview opacity 1 and stacked under the text, upcoming
    rows dashed; no overflow.
  - **About / Journey / Skills**: portrait 298×298px beside the About copy on desktop
    (grid `320px 846px`), single column on phone, loaded with `loading="eager"`,
    `fetchpriority="high"`. Journey has 4 newest-first items with start/end `datetime`
    values (`2026-01`…`2019-03`), scroll fill `scaleY` 0.70 → 1.0, and dates lighting from
    opacity 0.72 → 1 as entries enter the reading band. Skills renders only Backend
    (`Python`, `Flask`) and Web (`Full Stack Web Development`, `Frontend Development`)
    with staggered reveal delays (0ms/70ms).
  - **Closing panel**: 6 large action buttons with correct accessible labels and
    attributes — Email (`mailto:turag17@gmail.com`), Copy email button, LinkedIn
    (`target="_blank" rel="noopener noreferrer"`), GitHub (`_blank` + `noopener
    noreferrer`), View resume (`/resume/cv.pdf`, `_blank` + `noopener noreferrer`), and
    Download (`/resume/cv.pdf`, `download`). `role="status" aria-live="polite"` is
    visually hidden and live. Copy-email wrote `turag17@gmail.com` to the clipboard,
    showed “Copied” + “Copied turag17@gmail.com to the clipboard.”, and reset to “Copy to
    clipboard” with empty status after ~2s. Footer does not overlap the time pill at the
    bottom on desktop or phone. Anchor navigation (`#about`) scrolls to the section.
  - **Reduced motion**: no `.reveal-ready`, no heading lines, previews visible with no
    transform, water animation off, Journey not animated with full static line, headings
    static/relative, intro hidden; all content opacity 1. Clicking Dawn redrew one still
    frame (draw count 3 → 4) and applied `#f4b8b4`; scrolling did not redraw.
  - **No JS (390px phone)**: no `.reveal-ready`/`.heading-line`, 0 hidden reveal items,
    all section headings visible, portrait loaded (`naturalWidth` 1280), previews visible,
    Journey line full, WebGL fallback layer displayed, 6 closing buttons and all
    contact/resume links present, no horizontal overflow, no errors.
  - **Scene pause/resume**: normal motion draw counts advanced in the hero (5 draws over
    0.5s), stopped completely while a covered water section occupied the viewport
    (delta 0 over 0.5s), and resumed after scrolling back to the top (2 draws over 0.4s).
  - **Project pages**: `/projects/ewu-ai-assistant/` and `/projects/dualkey/` show correct
    `h1`, only published Problem / Design decisions / Architecture sections (each with
    wave line and visible heading after scroll), calm dimmed backdrop, 4 wave lines, note
    rows revealed, no `TODO` text, and 0 horizontal overflow. Heading lines for
    “Design decisions” wrap/reveal as one line at 320px and all lines end at identity
    transform after scroll.
  - **Overflow sweep**: home and project pages at 320, 360, 390, 480, 600, 700, 701, 768,
    900, 1024, 1280, 1440, and 1920px (plus 320px project page) all report 0 horizontal
    overflow and 0 nav overflow. Phone time pill is centred and footer clears it.
  - **Visual review**: desktop and 390px phone screenshots reviewed for hero, Work
    (including hover preview), About, Journey, Skills, closing panel, footer, reduced
    motion, no-JS, and both project pages; water gradients, wave dividers, closing panel
    actions, timeline fill, and stacked phone layouts render as intended. (Headless
    screenshots showed the dev-only Astro toolbar artifact, not site UI; production
    preview does not include it.)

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
- **Live deployment:** pushed to `main` (commit `ecc5b0c`) and GitHub Actions workflow
  `51910695302` passed (build + deploy, 2026-12-26); `https://taturag.me` returned HTTP 200
  with the new `nav-toggle` and `motion-toggle` markup. Live CDN propagation and exact
  live rendering still deserve a manual check; the earlier local redesign commits were
  included in this same push.
- **Real-device / cross-browser QA still pending.** All recent checks ran in headless
  Chromium (with SwiftShader WebGL); real iPhone/Safari, Firefox, and live GitHub Pages
  behavior (fonts, WebGL performance, clipboard, smooth anchor scrolling, bfcache/tide
  transitions, phone menu touch feel, localStorage persistence in private browsing) still
  need a final pass on physical devices and the deployed URL.
- **Skills list:** the owner supplied the seven groups now in `src/data/site.ts`. Further
  additions still need the owner to name the exact technologies.
- **Font subset coverage.** Any new Japanese or special glyph beyond the current subset
  needs regenerated woff2 files (keep OFL licenses). `↗` is not in either upstream font and
  falls back to a system symbol font; see `AGENTS.md`.
- **npm audit advisories.** 5 advisories (3 moderate, 2 high) remain in transitive Astro
  tooling (`svgo`, `css-select`, `css-what`, `domutils`); the only automated fix is a
  breaking downgrade to Astro 5.15.9, so it was left unchanged.
