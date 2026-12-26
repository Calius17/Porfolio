# AGENTS.md

Guidance for anyone (human or agent) working on this repository.

## Project

Static Astro portfolio for Tanvin Adnan Turag ("Taturag"), deployed to GitHub Pages at
`https://taturag.me`. The visual design is a Japanese sea shrine: a torii gate standing in a
calm sea, mountain haze, rippling reflections, a day/night cycle, and an editorial project
list.

Match `design/taturag-sea-shrine.html` exactly. The approved design is committed at
`design/taturag-sea-shrine.html`; treat it as the source of truth for layout, typography,
colour, spacing, the time controls, and the WebGL scene.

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
  - Role, location, availability: Backend Engineer, Dhaka, open to remote work. The rotating
    hero roles are `Full Stack Engineer`, `AI Engineer`, and `Backend Engineer` (these
    replace the role labels in the design file).
  - Projects: EWU AI Assistant (an educational web app answering questions about East
    West University in Bengali, Banglish and English, with a tuition fee calculator;
    React, TypeScript, Vite, Tailwind CSS, Node.js, Express, Vercel Functions, Google
    Gemini API; Live `https://ewu-ai-assistant.vercel.app` and Code
    `https://github.com/Calius17/ewu-ai-assistant`) and DualKey (Python/Flask payment
    authorization prototype, Code `github.com/Calius17/Dualkey`). Two projects are
    listed as "Coming next" with no stack, links, or project page yet: NeedsAI ("Do you
    really need AI for this task? Compares simple rules with an AI model on your own
    examples and advises whether to replace the AI, keep it or combine both") and Kanji
    Sky ("Every kanji you learn becomes a star, with stroke order, review cards and
    spaced repetition"). Do not describe either as finished or list skills from them.
  - Project detail pages (`/projects/ewu-ai-assistant/`, `/projects/dualkey/`) are linked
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
  - Contact (owner-confirmed): email `turag17@gmail.com` with a copy-email button,
    LinkedIn `https://www.linkedin.com/in/taturag/`, and GitHub
    `https://github.com/Calius17`.
  - Resume: fixed public path `/resume/cv.pdf`, backed by `public/resume/cv.pdf`. Keep
    that path fixed so the owner can replace the PDF without code changes. The section has
    a `View resume` link that opens the PDF in a new tab and a `Download` link.
- There are no placeholder contact addresses or placeholder rows. Do not reintroduce
  "Placeholder" / "To be added" copy.
- The current Skills groups in `src/data/site.ts` are Backend (Python, Flask) and Web
  (Full Stack Web Development, Frontend Development). Payments was removed; Study and
  Operations were dropped pending the owner's answer on which technologies belong in
  Skills. Do not add technologies, proficiency ratings, or unstated experience they have
  not named, and keep any groups traceable to supplied details.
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
    Hero.astro            navigation, hero copy, rotating role
    SwapLabel.astro       English/Japanese label pair with hidden Japanese
    Projects.astro        Selected work numbered editorial rows with labelled project links
    ProjectTop.astro      project page nav, title, summary, stack/status and external links
    ProjectSections.astro published Problem/Design/Architecture/Learning/Next rows
    About.astro           framed portrait, education facts + current JLPT N3 study
    Journey.astro         newest-first vertical list with dates and scroll fade-in
    Skills.astro          owner-confirmed skill groups in editorial rows
    Contact.astro         email with copy-email button, LinkedIn, and GitHub links
    Resume.astro          last section: View resume (new tab) + Download for /resume/cv.pdf
    Footer.astro          copyright, meta, back-to-top
  scripts/
    scene.ts              WebGL shader, time-of-day cycle, pause/resume, reduced motion,
                          ripples, birds, scroll camera
    headings.ts           desktop sticky section headings (reveal + stuck state)
    tide.ts               home ↔ project tide transition
  pages/index.astro       page composition in the required order
  pages/projects/[slug].astro  static project detail pages, rendered sections only
  styles/
    global.css            import order
    fonts.css             @font-face declarations
    base.css              design tokens, reset, shared editorial rows/typography
    scene.css             fixed canvas, CSS fallback, calm dimmed scrim, time controls
    intro.css             opening overlay line/scene/name reveal
    headings.css          desktop sticky heading reveal, mask and stuck state
    tide.css              home ↔ project wave transition
    hero.css              navigation, hero, rotating role
    projects.css, project-page.css, about.css, journey.css, skills.css, contact.css, resume.css, footer.css
    responsive.css        shared mobile adjustments
public/
  CNAME                   taturag.me
  favicon.svg
  portrait.jpg            About portrait
  resume/cv.pdf           resume PDF at the fixed path /resume/cv.pdf
  fonts/                  subset woff2 files + OFL licenses
.github/workflows/deploy.yml
```

## Page composition

`src/pages/index.astro` renders `<Backdrop />` as a fixed aria-hidden scene and the time
controls, then the site content: navigation and hero header, followed by `<main>` with
`Projects`, `About`, `Journey`, `Skills`, `Contact`, `Resume`, and ending with `Footer`.
Resume is the last section before the footer. Projects uses
the editorial `Selected work` row list from the approved design (numbered rows with thin
top rules, no cards). Project data lives in `src/data/site.ts`: EWU AI Assistant shows both
its `Live` and `Code` links, DualKey shows a visible `Code` link to its repository, and
NeedsAI and Kanji Sky are unlinked rows labelled `Coming next` with no detail page. Works
without a live site show a labelled repository link rather than a bare arrow.

Project detail pages render `<Backdrop calm />`: the same WebGL scene and time controls,
covered by a dark scrim (`.backdrop--calm::after`) with the Auto time-of-day drift slowed
for a calmer background. They keep the shared nav, editorial hero, Shippori Mincho
headings, thin rules, section dark fades, footer, and only publish `status: "published"`
sections with items. Project titles in Selected work link to their detail page when one
exists; projects without a page stay unlinked and show their `Coming next` label.

About, Journey, Skills, Contact, and Resume share the Selected work editorial language: the
same dark section fade, Shippori Mincho headings, thin top rules, and generous spacing.
About pairs its two fact rows with `public/portrait.jpg` in a simple thin-lined frame; no
moon overlay or reveal animation is used. Journey is a simple vertical list, newest first,
preserving its `<time datetime="YYYY-MM">` dates, with a soft fade-in on scroll. Skills
renders the current groups from `src/data/site.ts`. Contact lists email (`01`), LinkedIn (`02`),
and GitHub (`03`); the email row has a working copy-email button with an accessible live
status, while the email address itself remains a `mailto:` link without JavaScript. Resume
is one editorial row with a `View resume` link to `/resume/cv.pdf` (new tab) and a
`Download` link to the same fixed path.

Bilingual swap labels (owner-supplied pairs in `src/data/site.ts`, rendered through
`SwapLabel.astro`) apply only to the nav links (Work, About, Contact, Resume), section
headings (Selected work, About, Journey, Skills, Contact, Resume), the hero availability
label and name, and the Dawn/Day/Dusk/Night time buttons. English is the visible default;
on hover over a hover-capable pointer or on keyboard `:focus-visible`, English fades out
and Japanese fades in over the same grid cell (the name uses an overlaid, centered
Japanese line) so box sizes never change. Hover rules are gated by `@media (hover: hover)`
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
| `--accent` | `#ff9b73` fallback | highlights, small labels, button text, selected time button fill, accents; time-of-day: Night `#a9c4ff`, Dawn `#f4b8b4`, Day `#a8e1ee`, Dusk `#ff9b73` |
| `--line` | `#ff9b7333` fallback | hairline rules and borders (accent at 20%) |
| `--accent-soft` | `#ff9b7399` fallback | accent gradient fades (accent at 60%) |
| `--focus-ring` | `var(--accent)` | `:focus-visible` outlines |
| `--link-underline` | `var(--accent)` | link underlines |

Selected time buttons use `background: var(--accent)` with dark `var(--ink)` text; unselected
buttons use `var(--accent)` text. All four palette colours pass WCAG AA (in fact AAA) as text
against the ink and as button text on the accent fill.

Fonts: **Shippori Mincho** for display/headings, the hero role, and Japanese subtitles;
**Zen Kaku Gothic New** (300/400) for body. Declared in `src/styles/fonts.css` and
self-hosted from `public/fonts/`.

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
  (`#auto`) buttons match the design. `Auto` is pressed initially unless reduced motion is
  active. Dawn, Day, Dusk, and Night fade between English and Japanese on hover/focus.
- **Navigation and hero:** `T · A · T`, Work, About, Contact, Resume, and GitHub
  (`https://github.com/Calius17`) match the design's spacing on wide screens, tightening
  tracking and gaps at ≤600px, ≤480px, and ≤360px so the nav fits at 360px and 320px
  without overflow. The eyebrow reads `Dhaka · Open to remote work`. The name is `Tanvin Adnan
  Turag`, and the role rotates through `Full Stack Engineer`, `AI Engineer`, and
  `Backend Engineer`. All three roles are present once for screen readers; with reduced
  motion they are shown together in one line of text and the visual rotation is off.
  Fonts and weights match the design: Zen Kaku Gothic New 300 body/labels and Shippori
  Mincho 400 display/role, with the time pill following the same styling and ≤700px
  centred phone layout.
- **About, Journey, Skills:** match the Selected work editorial section styling: the shared
  dark fade, serif headings, thin lines, and generous space. Journey stays a simple
  newest-first vertical list with a soft fade-in on scroll. Hidden reveal states apply only
  after JavaScript enhances the list, so content stays visible without JavaScript, and
  reduced motion disables the fade.
- **Performance:** one canvas and one animation loop. Stop drawing when the browser tab is
  hidden or the canvas is fully covered by opaque content, and resume automatically when it
  becomes visible again. Handle `visibilitychange`, intersection, and scroll coverage.
- **WebGL fallback:** if WebGL is unavailable or shader setup fails, show a CSS gradient
  behind the content. The page must remain usable and readable with no WebGL and no
  JavaScript.
- **Reduced motion:** honor `prefers-reduced-motion: reduce`. Draw a single still frame,
  keep Auto off, and redraw that still frame when any time button is pressed. Ripples,
  birds, scroll camera/dimming, the opening overlay, row motion, sticky heading motion and
  the tide transition are all off or static under reduced motion.
- **Approved motion touches (subtle; base look unchanged when idle):**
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
  - Work rows (`Projects.astro`, `projects.css`): linked project rows draw a top accent line
    from the left and glide their arrows on hover/focus-within.
  - Sticky headings (`headings.ts`, `headings.css`): at ≥900px section `h2`s stick at 28px
    with an opaque ink mask once stuck and reveal with a masked rise on entry; mobile and
    reduced motion leave them static and fully visible.
  - Tide transition (`Tide.astro`, `tide.ts`, `tide.css`): home ↔ project navigations play
    a 0.36s water-colour rise on depart and a 0.36s fall on arrival; flag
    `sessionStorage("taturag-tide")`, cleared on arrival; bfcache restores clear the layer;
    other links and reduced motion navigate normally.
- Fixed scene layers (`Backdrop.astro`) are `aria-hidden`, `pointer-events: none`, and sit
  behind the content. Time controls remain accessible and keyboard operable.
- Prefer `transform` and `opacity` for motion. Content must remain visible without
  JavaScript, and hidden initial motion states must not hide content.
- Keyboard support: skip link to `#main` is the first focusable element, `:focus-visible`
  outlines are visible (`1px solid var(--focus-ring)`, following the time-of-day accent),
  and `main` has `tabindex="-1"` as the skip target. In-page anchor links keep working with
  smooth scrolling.
- External links (EWU AI Assistant live site and code, DualKey code, GitHub, LinkedIn, and
  the Resume `View resume` link) use `target="_blank"`, `rel="noopener noreferrer"`, and
  accessible labels that mention the new tab. The Resume `Download` link uses the same
  fixed `/resume/cv.pdf` path with the `download` attribute.
- Japanese text carries `lang="ja"`.
- Section headings follow `h1` (hero) → `h2` (sections) → `h3` (items/roles). Sections use
  `aria-labelledby`.

Responsive notes:

- Design breakpoint: at ≤700px the editorial rows collapse to `36px 1fr`, the row detail
  and trailing cell (including project `Live`/`Code` links) move to column 2, and the time
  pill centres with tighter button padding.
- Navigation, header, and sections use the design's `7vw` inline padding; the header is at
  least `88vh` tall with `9vh` top padding; sections use `170px 150px` block padding and
  the transparent-to-ink gradient over the first `140px`.
- Footer bottom row stacks cleanly on narrow screens; project/contact/resume rows keep
  their `aria-labelledby` and external link labels, and Contact/Resume trailing controls
  move to column 2 at ≤700px.
- Test at 320px and wider for horizontal overflow before finishing.

## Font subsets — caveat

The woff2 files in `public/fonts/` are **hand-subsetted** (generated with `fontTools` /
`pyftsubset` from the Google Fonts OFL originals). The files carry the real design weights:
Shippori Mincho 400/500/600 and Zen Kaku Gothic New 300/400/500/700. Each subset covers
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
