# AGENTS.md

Guidance for anyone (human or agent) working on this repository.

## Project

Static Astro portfolio for Tanvin Adnan Turag ("Taturag"), deployed to GitHub Pages at
`https://taturag.me`. The visual design is a Japanese sea shrine: a torii gate standing in a
calm sea, mountain haze, rippling reflections, a day/night cycle, and an editorial project
list.

Match `design/taturag-sea-shrine.html` exactly for the hero, navigation, time controls,
and WebGL scene. Sections below the hero keep the same sea/sky language on deep-water
gradients tinted by the live time-of-day accent, with slow light pools, thin wave
dividers, and staggered motion (see below).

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
- Current facts in `src/data/site.ts` come from the owner's brief and the approved design:
  - Role, location, availability: page title and meta description read
    `AI Engineer · Full Stack & Backend`, Dhaka, open to remote work. The rotating
    hero roles are `Full Stack Engineer`, `AI Engineer`, and `Backend Engineer` (these
    replace the role labels in the design file).
  - Projects (in order):
    1. InvoiceProof (`invoiceproof`): AI document intelligence for invoices and receipts.
       Extracts data from PDFs, images and spreadsheets, checks the arithmetic, finds
       duplicates and sends doubtful records to human review. Stack: FastAPI,
       PostgreSQL/pgvector, Redis/RQ, Gemini API, Python, Tesseract, OpenCV, React,
       TypeScript, Docker. Links: Demo
       `https://drive.google.com/file/d/11mVdCYch2aT3KEKl3cPb-43QYe-9C2nT/view?usp=drive_link`
       and Code `https://github.com/Calius17/invoiceproof`. Facts: 186 automated tests
       passing (1 skipped); 99.81% header-field accuracy and 13/13 planted errors detected
       on a synthetic, non-held-out evaluation set; median file validation about 22 ms in a
       5,000-record test database (always keep the "synthetic" qualifier).
    2. EWU AI Assistant (`ewu-ai-assistant`): an educational web app answering questions
       about East West University in Bengali, Banglish and English, with a tuition fee
       calculator; React, TypeScript, Vite, Tailwind CSS, Node.js, Express, Vercel
       Functions, Google Gemini API; Live `https://ewu-ai-assistant.vercel.app` and Code
       `https://github.com/Calius17/ewu-ai-assistant`.
    3. DualKey (`dualkey`): payment authorization prototype with two-person approval, TOTP,
       signed single-use tokens, anomaly flags and a hash-chained audit log; stack lists
       Python, Flask, scikit-learn and pytest; Code `https://github.com/Calius17/Dualkey`.
    4. NeedsAI and 5. Kanji Sky: listed as "Coming next" with no stack, links, or project
       page yet — NeedsAI ("Do you really need AI for this task? Compares simple rules with
       an AI model on your own examples and advises whether to replace the AI, keep it or
       combine both") and Kanji Sky ("Every kanji you learn becomes a star, with stroke
       order, review cards and spaced repetition"). Do not describe either as finished or
       list skills from them.
  - Project detail pages (`/projects/invoiceproof/`, `/projects/ewu-ai-assistant/`,
    `/projects/dualkey/`) are linked
    from project titles and have five section slots: Problem, Design decisions,
    Architecture, What I learned, Next steps. Draft text only from the public repos' code
    and docs. Sections not yet confirmed by the owner stay `status: "todo"` in
    `src/data/site.ts` and are **not rendered**. Never publish a TODO section. NeedsAI and
    Kanji Sky have no project page yet.
  - About: BSc. in Computer Science & Engineering at East West University; Software
    Engineering major, AI minor; expected graduation Sep 2027; studying for JLPT N3.
    The portrait lives at `public/portrait.jpg` and is shown in a simple thin-lined frame
    (no moon reveal or hover animation).
  - Journey (newest first): four roles with organisations and exact month/year ranges.
  - Contact (owner-confirmed): email `turag17@gmail.com` with an inline copy icon button
    beside the address (copies the email), LinkedIn `https://www.linkedin.com/in/taturag/`,
    and GitHub `https://github.com/Calius17`.
  - Resume: fixed public path `/resume/cv.pdf`, backed by `public/resume/cv.pdf`. Keep
    that path fixed so the owner can replace the PDF without code changes. The section has
    one `View resume` link that opens the PDF in a new tab; no separate Download button.
- There are no placeholder contact addresses or placeholder rows. Do not reintroduce
  "Placeholder" / "To be added" copy.
- The current owner-supplied Skills groups in `src/data/site.ts` are Languages,
  Frontend, Backend, Data, Cloud & Tools, AI, and Testing & Security (see the exact items
  in that file). Keep them compact with no percentage bars, ratings, or proficiency
  levels. Do not add technologies or unstated experience beyond what the owner supplies.
- **Journey stays newest first**, and every milestone keeps its dates displayed using
  `<time datetime="YYYY-MM">`.
- To add or change a fact, update `src/data/site.ts` and its TypeScript interfaces; avoid
  hardcoding facts in components.

## Stack

- Astro static output, strict TypeScript (`astro/tsconfigs/strictest`).
- Plain CSS only, split into files under `src/styles/` and imported in order by
  `src/styles/global.css`. **No UI kits, Tailwind, CSS-in-JS, or component libraries.**
- The scene is one `<canvas>` rendering the approved design's WebGL shader with approved
  additive motion layers in `src/scripts/scene.ts` (water ripples, far-sky birds, scroll
  camera and water dimming). Those layers contribute zero when idle or under reduced
  motion, so the approved base look is unchanged. Do not rewrite, simplify, or restyle the
  base fragment shader, colour keyframes, sun and moon paths, shooting stars, or torii
  values. Night lanterns were tried and removed at the owner's request.
- The scene clock also drives the page accent palette (`ACCENT_K` and `applyTheme` in
  `scene.ts`): Night `#a9c4ff`, Dawn `#f4b8b4`, Day `#a8e1ee`, Dusk `#ff9b73`. It updates
  `--accent`, `--line`, and `--accent-soft` on `:root` only when the rounded colour changes
  noticeably (at least 3 steps in an 8-bit channel, or at an exact keyframe stop).
- Keep runtime work focused on the scene and time controls; content must stay fully visible
  and readable without JavaScript.
- No React/Vue/Svelte integrations and no font packages. Fonts are self-hosted static
  assets in `public/fonts/`.

## Structure

```
src/
  data/site.ts            factual content, contact links, typed projects, milestones, skills
  layouts/BaseLayout.astro  head, meta, font preloads, skip link
  components/
    Backdrop.astro        fixed single-canvas scene, CSS gradient fallback, time controls
    Intro.astro           once-per-session opening overlay (home only)
    Tide.astro            wave layer for home ↔ project transitions
    WaveLine.astro        shared thin wave-line SVG used as section dividers
    Hero.astro            navigation, hero copy, rotating role
    SwapLabel.astro       English/Japanese label pair with hidden Japanese
    Projects.astro        numbered work rows with decorative hover preview panels
    ProjectTop.astro      project page nav, title, summary, stack/status and external links
    ProjectSections.astro published Problem/Design/Architecture/Learning/Next rows
    About.astro           framed portrait beside education facts + current JLPT N3 study
    Journey.astro         newest-first timeline with scroll progress fill and lit dates
    Skills.astro          owner-confirmed skill groups rendered as compact chips
    Contact.astro         closing-panel email (mailto + inline copy icon), LinkedIn, GitHub
    Resume.astro          closing-panel View resume (new tab) for /resume/cv.pdf
    Footer.astro          water-gradient footer, wave divider, copyright, meta, back-to-top
  scripts/
    scene.ts              WebGL shader, time-of-day cycle, reduced motion,
                          ripples, birds, scroll camera
    contact.ts            inline copy icon state, clipboard fallback, polite live status
    menu.ts               phone navigation disclosure menu (44px targets, Escape/outside close)
    reveal.ts             staggered [data-reveal] observer + Journey timeline fill/date lighting
    headings.ts           line-by-line heading reveal + desktop sticky heading state
    tide.ts               home ↔ project tide transition
  pages/index.astro       page composition in the required order
  pages/404.astro         styled 404 page with calm backdrop and link back home
  pages/projects/[slug].astro  static project detail pages, rendered sections only
  styles/
    global.css            import order
    fonts.css             @font-face declarations
    base.css              design tokens, reset, shared editorial rows/typography, reveal states
    water.css             deep-water section backgrounds, light drift, wave lines, closing panel/band
    scene.css             fixed canvas, CSS fallback, calm dimmed scrim, time controls
    intro.css             opening overlay line/scene/name reveal
    headings.css          heading line reveal, desktop sticky heading mask and stuck state
    tide.css              home ↔ project wave transition
    hero.css              navigation, hero, rotating role
    projects.css, project-page.css, about.css, journey.css, skills.css, contact.css, resume.css, footer.css
    responsive.css        shared mobile adjustments
public/
  CNAME                   taturag.me
  favicon.svg
  og-image.png            1200×630 hero social preview (og:image / twitter:card)
  portrait.jpg            About portrait
  resume/cv.pdf           resume PDF at the fixed path /resume/cv.pdf
  fonts/                  subset woff2 files + OFL licenses
.github/workflows/deploy.yml
```

## Page composition

`src/pages/index.astro` renders `<Backdrop />` as a fixed aria-hidden scene and the time
controls, then the site content: navigation and hero header, followed by `<main>` with
`Projects`, `About`, `Journey`, `Skills`, a `.closing-band` wrapping `.closing-panel` with
`Contact` and `Resume`, and ending with `Footer`. Resume is the last section before the
footer. Every section starts with a thin `WaveLine` divider; the closing band and footer
each carry one too, and Resume's wave line acts as the divider inside the closing panel
(Contact's is hidden because the panel border replaces it). The hero is unchanged.

Projects uses the editorial `Selected work` row list from the approved design (numbered
rows with thin top rules, no cards). Project data lives in `src/data/site.ts`: InvoiceProof
shows its `Demo` and `Code` links, EWU AI Assistant shows both its `Live` and `Code` links,
DualKey shows a visible `Code` link to
its repository, and NeedsAI and Kanji Sky are unlinked rows labelled `Coming next` with no
detail page. Works without a live site show a labelled repository link rather than a bare
arrow. Linked rows use larger type and a decorative, `aria-hidden` preview panel built
from existing project data (number, title, up to four stack chips) that appears at full
strength on hover/focus-within on desktop, is hidden at rest, and stays visible stacked under
the row text on phones, no-hover pointers, and under reduced motion. `Coming next` rows
are quieter dashed outlines with a dashed decorative panel and their title in the summary
line instead of chips.

Project detail pages render `<Backdrop calm />`: the same WebGL scene and time controls,
covered by a dark scrim (`.backdrop--calm::after`) with the Auto time-of-day drift slowed
for a calmer background. They keep the shared nav, editorial hero, Shippori Mincho
headings, thin rules, wave dividers, footer, and only publish `status: "published"`
sections with items (still water backgrounds on their section rows). Project titles in
Selected work link to their detail page when one exists; projects without a page stay
unlinked and show their `Coming next` label.

Below the hero, all sections share the same sea/sky language: deep-water gradient
backgrounds tinted by the live `--accent` (`.section`, `.closing-band`, `.closing-panel`
in `water.css`), slow drifting light pools (`::before`, `transform`/`opacity` only), fine
static ripple lines (`::after`), thin wave dividers, Shippori Mincho headings, and
tightened vertical rhythm.

- **About:** framed portrait (`public/portrait.jpg`) beside the education facts and
  current JLPT N3 study on desktop; stacked on phones. Both the figure and rows use
  staggered reveals. No moon overlay or hover animation.
- **Journey:** newest-first vertical timeline keeping every `<time datetime="YYYY-MM">`
  date. A track line fills with scroll progress (`--journey-progress`, `scaleY` only) and
  each date/entry lights up as it enters the reading band; without JS or under reduced
  motion the line is static and every entry/date is fully legible.
- **Skills:** compact chips in minimal editorial groups. Chips drift in with a small
  stagger after JS arms the reveal; content is visible without JS or reduced motion.
- **Closing panel:** Contact (accent email card with a `mailto:` link and an inline copy icon
  button immediately beside the address, plus dark LinkedIn and GitHub cards) and Resume
  (one accent `View resume` card) share one bordered panel on a water band. Cards stay
  compact instead of stretching across the panel: at ≥1000px Contact shows three equal
  columns (Email, LinkedIn, GitHub); at 701–999px the email card takes one row with
  LinkedIn/GitHub paired beneath it; at ≤700px all cards stack to one column. Resume's
  single card follows the same footprint as the email card at every breakpoint (full row
  at 701–999px, one equal third at ≥1000px, full width on phones) and uses the shared
  card padding/min-height so it matches the email card's height.
  Contact keeps the copy icon button, clipboard fallback, check mark/aria feedback, and
  polite `role="status"` live region; Resume keeps only the `/resume/cv.pdf` new-tab View
  resume link (no separate Download card).
- **Footer:** closes on the same water gradient with a wave line, copyright, location
  meta, and back-to-top; padding clears the fixed time pill at the bottom of the page.

Bilingual swap labels (owner-supplied pairs in `src/data/site.ts`, rendered through
`SwapLabel.astro`) apply only to the nav links (Work, About, Contact, Resume), section
headings (Selected work, About, Journey, Skills, Contact, Resume), the hero availability
label and name, and the Dawn/Day/Dusk/Night time buttons. English is the visible default;
on hover over a hover-capable pointer or on keyboard `:focus-visible`, English is hidden
and Japanese is shown over the same grid cell via `visibility` (the name uses an overlaid,
centered Japanese line) so box sizes never change and text never fades. Hover rules are gated by `@media (hover: hover)`
so touch links and buttons work on the first tap. Each Japanese span carries `lang="ja"`
and `aria-hidden="true"`, leaving the English label available once to assistive tech.
GitHub and Auto stay English-only.

## Theme tokens

Static fallbacks in `src/styles/base.css` (dusk palette, matching the initial scene time),
overridden on `:root` by `scene.ts` as the scene clock moves:

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#060b15` | page background, sea-night base |
| `--text` | `#f4efe6` | primary body text |
| `--text-soft` | `#d9e0e8` | secondary copy on water/surface backgrounds |
| `--surface` | `#081422` | solid time controls and dark cards |
| `--accent` | `#ff9b73` fallback | highlights, small labels, selected time button fill, accents; time-of-day: Night `#a9c4ff`, Dawn `#f4b8b4`, Day `#a8e1ee`, Dusk `#ff9b73` |
| `--line` | `#ff9b7333` fallback | hairline rules and borders (accent at 20%) |
| `--accent-soft` | `#ff9b7399` fallback | accent gradient fades (accent at 60%) |
| `--weight-body` / `--weight-label` | `400` / `500` | body and card copy / small uppercase labels and controls (Japanese included) |
| `--label-size` / `--label-tracking` | `0.8125rem` (13px) / `0.06em` | small uppercase labels and meta |
| `--text-control` / `--text-card` | `0.875rem` (14px) / `1.0625rem` (17px) | theme buttons and chips / card copy |
| `--focus-ring` | `var(--accent)` | `:focus-visible` outlines |
| `--link-underline` | `var(--accent)` | link underlines |

Theme switcher buttons use solid `var(--text)` on `var(--surface)` when unselected and solid
`var(--ink)` on `var(--accent)` when selected (normal, hover and focus states). Closing cards
use `var(--surface)` with solid `var(--text)` / accent labels and dark opaque backgrounds, or
the accent fill with `var(--ink)` text for both label and value on primary cards. Every
text/surface pair is at least 4.5:1 across all four themes; no text colour uses opacity,
`text-shadow`, `backdrop-filter`, or blur.

Fonts: **Shippori Mincho** for display/headings, the hero role, and Japanese subtitles;
**Zen Kaku Gothic New** 400 for body/card copy and 500 for small labels/controls (subsets
cover all current Japanese glyphs). Declared in `src/styles/fonts.css`, preloaded in
`BaseLayout.astro`, and self-hosted from `public/fonts/`.

## Visual, motion and accessibility requirements

- **Match the approved sea-shrine design with the owner-requested time-of-day UI colours:**
  ink `#060b15` background, warm `#f4efe6` body text, dynamic accent/line palette
  (Night `#a9c4ff`, Dawn `#f4b8b4`, Day `#a8e1ee`, Dusk `#ff9b73`), editorial rows,
  Shippori Mincho headings, and the time-of-day pill fixed at the lower right (centred at
  ≤700px). The selected time button uses the accent fill with dark ink text, not beige.
- **Scene:** `Backdrop.astro` contains exactly one `<canvas>`. `scene.ts` keeps the
  approved design's WebGL fragment shader, vertex shader, colour keyframes `K`, RGB helper,
  initial time, sun and moon path formulas, shooting-star shader code, and torii geometry
  values, then adds approved motion layers that evaluate to zero at rest or under reduced
  motion: click/tap ripple slots (`ripCount`: 5 desktop / 2 phone), a mouse-only hover
  stroke wake (`wakeCount`: 16-point ring buffer disabled at ≤700px, plus a local
  `hoverAmt` shimmer field; absent over UI and at rest), far-sky birds (`birdCount`: 5
  desktop / 3 phone), and a subtle scroll camera plus water dimming. Do not alter the base
  shader or constants, and do not reintroduce night lanterns.
- **Time controls:** Dawn (`data-h="6"`), Day (`12`), Dusk (`18.3`), Night (`22`), and Auto
  (`#auto`) buttons match the design. A visitor's explicit choice is remembered across pages
  and reloads in `localStorage("taturag-time")` (`"6"`, `"12"`, `"18.3"`, `"22"`, or
  `"auto"`); saving/reading storage is guarded for private contexts. When no manual time is
  saved, Auto starts from the visitor's local clock hour (still frame at local time under
  reduced motion). `Auto` is pressed initially unless reduced motion is active, and that
  choice is only saved/followed when motion is allowed. Dawn, Day, Dusk, and Night swap
  between English and Japanese on hover/focus via visibility (no faded or overlapping text).
- **Navigation and hero:** `T · A · T`, Work, About, Contact, Resume, and GitHub
  (`https://github.com/Calius17`) match the design's spacing on wide screens. At ≤700px,
  when JavaScript is available (`html.js` set by a head script before paint), the inline
  links collapse into a small menu: a 44×44 icon button at the nav's right edge (kept inside
  the existing nav height so the hero does not move) opens an absolute panel of five
  44px-high links. `aria-expanded`/`aria-controls`/labels update, Escape closes and returns
  focus, outside pointerdown and link clicks close, and resizing above 700px closes.
  Without JavaScript the compact inline links remain (tracking/gap rules at ≤600px, ≤480px,
  and ≤360px keep them fitting at 320px). Project pages use the same menu. The eyebrow reads
  `Dhaka · Open to remote work`. The name is `Tanvin Adnan
  Turag`, and the role rotates through `Full Stack Engineer`, `AI Engineer`, and
  `Backend Engineer`. All three roles are present once for screen readers; with reduced
  motion they are shown together in one line of text and the visual rotation is off.
  Fonts and weights: Zen Kaku Gothic New 400 body/card copy and 500 labels/theme buttons
  (weights preloaded, Japanese glyphs included), Shippori Mincho 400 display/role; theme
  buttons are 14px, card labels 13px, closing card copy 17px, with the time pill following
  the same styling and ≤700px centred phone layout.
- **Below-hero sea/sky design:** sections use deep-water gradients tinted by the live
  `--accent` (`water.css`) with slow drifting light pools and fine ripple lines, thin
  `WaveLine` dividers between sections, tighter vertical rhythm, and no flat black or
  empty sections. About pairs the portrait beside the facts; Work previews appear on
  hover/focus and stack under text on phones; Coming next rows are quiet dashed outlines;
  Journey fills a timeline on scroll and lights dates; Skills uses compact chips;
  Contact + Resume share the closing panel with large action buttons.
- **Motion system:** animate only `transform` and `opacity`, use `IntersectionObserver`
  and small local scripts, and keep hidden initial states gated behind JavaScript classes
  (`.reveal-ready`, `.heading-lines`, `.journey-wrap--animated`) so all content is visible
  without JS or under reduced motion. Section headings split into lines and rise line by
  line on entry; content items rise/fade with a small stagger (`reveal.ts`, `base.css`);
  closing cards and the time controls carry no reveal transform, opacity fade, filter,
  backdrop-filter, or text-shadow.
- **Performance:** one canvas and one animation loop. Stop drawing when the browser tab is
  hidden or the canvas is fully covered by opaque content, and resume automatically when it
  becomes visible again. Handle `visibilitychange`, intersection, and scroll coverage.
  `scene.ts` `coverNodes` includes `.section`, `.closing-band`, `.closing-panel`, and
  `.site-footer`, and time-button clicks still apply the theme while the scene is covered.
  There is no manual pause control.
- **WebGL fallback:** if WebGL is unavailable or shader setup fails, show a CSS gradient
  behind the content. The page must remain usable and readable with no WebGL and no
  JavaScript.
- **Reduced motion:** honor `prefers-reduced-motion: reduce`. Draw a single still frame,
  keep Auto off (manually chosen time is still honored), and redraw that still frame when
  any time button is pressed. Ripples,
  birds, scroll camera/dimming, the opening overlay, water light drift, section/heading/
  chip/timeline reveals, timeline fill animation, the tide transition, and closing-card
  border transitions are all off, static, or immediately visible under reduced motion;
  Work previews stay visible.
- **Approved motion touches (subtle; base look unchanged when idle):**
  - Water backgrounds (`water.css`): slow 26s alternating drift of soft light pools over
    the deep-water gradient using only `transform` and `opacity`; static ripple lines and
    wave dividers stay still.
  - Section reveals (`reveal.ts`, `base.css`): `[data-reveal]` items rise/fade in with up
    to 70ms stagger per sibling (capped at 6) once intersecting; unarmed without JS or
    IntersectionObserver.
  - Heading lines (`headings.ts`, `headings.css`): section `h2`s split into measured lines
    with staggered masked rises on entry and re-split after fonts load/resize. Desktop
    stickiness (≥900px) is unchanged for sections outside the closing panel.
  - Work previews (`Projects.astro`, `projects.css`): linked rows show larger type and
    reveal a decorative preview panel on hover/focus-within (visibility, full-strength text)
    while drawing a top accent line; phones/reduced motion show the panel statically.
  - Journey timeline (`reveal.ts`, `journey.css`): scroll progress scales the accent fill
    vertically and lights dates/entries in the reading band.
  - Closing buttons (`contact.css`): solid dark/accent cards with border-colour hover and
    focus states; no transform, opacity fade, filter, or text-shadow.
  - Ripples: click/tap on the sea spawns a soft multi-ring distortion and shimmer lasting
    ~3s. With a mouse, stroking across the sea leaves a trailing wake of expanding ripple
    rings (~0.7s, fewer on ≤700px) and a small concentric shimmer under the cursor; touch
    has no hover effect and no hover wake appears over UI controls/links. Idle and reduced
    motion stay unchanged.
  - Far-sky birds: a small dark flock crosses the far sky on a 17s cycle around dawn and
    dusk (5 desktop / 3 phone silhouettes), absent under reduced motion.
  - Scroll camera (home): leaving the hero eases the view slightly toward the gate and
    darkens the water behind Selected work; reverses on scroll up.
  - Opening (`Intro.astro`, `intro.css`, home only): once per session via
    `sessionStorage("taturag-intro")`; a head script marks `data-intro="pending"` before
    paint; a horizon line draws, veil fades, and name lines rise over ~1.1s. Skippable by
    pointer, key, wheel or Tab; content stays visible without JS; not run on tide arrivals.
  - Sticky headings (`headings.ts`, `headings.css`, desktop ≥900px): section `h2`s also
    stick at 28px with an opaque water-toned mask once stuck; mobile and reduced motion
    leave them static and fully visible.
  - Tide transition (`Tide.astro`, `tide.ts`, `tide.css`): home ↔ project navigations play
    a 0.36s water-colour rise on depart and a 0.36s fall on arrival; flag
    `sessionStorage("taturag-tide")`, cleared on arrival; bfcache restores clear the layer;
    other links and reduced motion navigate normally.
- Fixed scene layers (`Backdrop.astro`) are `aria-hidden`, `pointer-events: none`, and sit
  behind the content. Time controls remain accessible and keyboard operable.
- Prefer `transform` and `opacity` for motion. Content must remain visible without
  JavaScript, and hidden initial motion states must not hide content.
- **Crisp text:** keep text crisp at 100%, 125% and 150% display scaling across all themes.
  Motion reveals use 2D transforms and end at `opacity: 1` / `transform: none` so no
  persistent 3D compositing layer remains on text; the time controls use solid
  `var(--surface)` / `var(--accent)` layers (no `backdrop-filter` or blur anywhere);
  `will-change: transform` is limited to the active tide animation; no `text-shadow` or
  `-webkit-font-smoothing` overrides; theme switcher and closing cards never fade text with
  opacity or move it with transforms; all labels/body copy use the solid tokens and declared
  400/500 weights (no 300, no faux bold).
- Keyboard support: skip link to `#main` is the first focusable element, `:focus-visible`
  outlines are visible (`1px solid var(--focus-ring)`, following the time-of-day accent),
  and `main` has `tabindex="-1"` as the skip target. In-page anchor links keep working with
  smooth scrolling.
- External links (EWU AI Assistant live site and code, DualKey code, GitHub, LinkedIn, and
  the Resume `View resume` link) use `target="_blank"`, `rel="noopener noreferrer"`, and
  accessible labels that mention the new tab.
- Japanese text carries `lang="ja"`.
- Section headings follow `h1` (hero) → `h2` (sections) → `h3` (items/roles). Sections use
  `aria-labelledby`.

Responsive notes:

- Design breakpoint: at ≤700px editorial rows collapse to one column where needed, project
  preview panels move under the row text, and closing actions stack to one column. Contact
  cards are three equal columns at ≥1000px (Email, LinkedIn, GitHub), the email card sits
  on its own row at 701–999px with LinkedIn/GitHub paired below, and Resume's one card
  follows the same width as the email card (full row at 701–999px, one equal third at
  ≥1000px) with matching shared height rather than spanning a separate grid size. At
  ≤700px/≤480px, section padding tightens to `72px 60px` / `58px 48px` via `water.css`,
  headings shrink, and closing-band/panel margins tighten. At ≤700px the time pill is
  centred.
- Navigation, header, and sections keep the design's `7vw` inline padding; the header is at
  least `88vh` tall with `9vh` top padding. Desktop sections use
  `clamp(84px, 7.6vw, 116px)` top / `clamp(72px, 6.8vw, 100px)` bottom padding on the
  deep-water background (hero remains unchanged over the live scene).
- Footer bottom row stacks cleanly on narrow screens and its bottom padding clears the
  fixed time pill; project/contact/resume rows keep their
  `aria-labelledby` and external link labels, and Contact/Resume action buttons stack to one
  column at ≤700px.
- `html` and `body` both use `overflow-x: clip` so the drifting water-light layer (which
  translates up to 2% sideways) never creates horizontal document overflow.
- Test at 320px and wider for horizontal overflow before finishing.

## Font subsets — caveat

The woff2 files in `public/fonts/` are **hand-subsetted** (generated with `fontTools` /
`pyftsubset` from the Google Fonts OFL originals). The files carry the real design weights:
Shippori Mincho 400/500/600 and Zen Kaku Gothic New 300/400/500/700; `fonts.css` declares
the Shippori 400/500/600 and Zen Kaku 400/500/700 faces (the 300 file remains in
`public/fonts/` but is not declared or loaded). Each subset covers
printable ASCII, punctuation, the arrows present in the source fonts (`↑`, `←`, `→`, `↓`),
the kana already present, and all Japanese glyphs needed by the current copy, including the
decoration characters (`自己紹介経歴技術連絡先`) and the bilingual labels (`作品履歴書主な作品リモート勤務希望夜明け昼夕暮れ夜タンヴィン・アドナン・トゥラグ`).
`↗` is not present in either upstream font and falls back to a system symbol font. If you
add new Japanese text or special glyphs, either regenerate the subsets from the original
OFL fonts (Google Fonts: Shippori Mincho, Zen Kaku Gothic New) or replace the files. Keep
the OFL license files alongside them and re-verify all declared weights contain the new
glyphs.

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

`npm audit` reports advisories in transitive Astro tooling (`svgo`, `css-select`,
`css-what`, `domutils`). Do not run `npm audit fix --force` without reviewing the breaking
downgrade it proposes.
