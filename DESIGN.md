---
name: Andrés Moreno · Portfolio
description: Sotobosque de datos bioluminiscente: a dark understory where data grows as light.
colors:
  loam: "#0b0c0f"
  mire: "#0e2a2e"
  veil: "#1a1d23"
  line: "#2a313d"
  line-strong: "#3a4352"
  panel: "#0e1116"
  spore-cyan: "#29e6ff"
  spore-cyan-text: "#7ef0ff"
  spore-lilac: "#b98cff"
  spore-lilac-text: "#c9a9ff"
  root: "#b6ffb0"
  bloom: "#f6f8fa"
  amber: "#ffc46e"
  amber-text: "#ffd79a"
  pink: "#ff8ac8"
  pink-text: "#ff9acf"
  ink: "#e6edf7"
  ink-2: "#c9d6e6"
  ink-3: "#a9b6c8"
  ink-4: "#8d9aad"
typography:
  display:
    fontFamily: "Josefin Sans, ui-sans-serif, sans-serif"
    fontSize: "clamp(54px, 7vw, 96px)"
    fontWeight: 100
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Josefin Sans, ui-sans-serif, sans-serif"
    fontSize: "clamp(46px, 5vw, 76px)"
    fontWeight: 100
    lineHeight: 1
    letterSpacing: "-0.01em"
  title-lg:
    fontFamily: "Josefin Sans, ui-sans-serif, sans-serif"
    fontSize: "40px"
    fontWeight: 200
    lineHeight: 1.05
  title:
    fontFamily: "Josefin Sans, ui-sans-serif, sans-serif"
    fontSize: "30px"
    fontWeight: 200
    lineHeight: 1.1
  title-sm:
    fontFamily: "Josefin Sans, ui-sans-serif, sans-serif"
    fontSize: "22px"
    fontWeight: 300
    letterSpacing: "0.04em"
  body-lg:
    fontFamily: "Sora, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 300
    lineHeight: 1.7
  body:
    fontFamily: "Sora, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 300
    lineHeight: 1.7
  label:
    fontFamily: "Sora, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
  meta:
    fontFamily: "Sora, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.12em"
  caption:
    fontFamily: "Sora, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 300
rounded:
  full: "999px"
  figure: "28px"
  zone: "24px"
  panel: "22px"
  media: "16px"
  field: "14px"
spacing:
  gutter: "48px"
  gutter-mobile: "20px"
  section-top: "88px"
  section-top-mobile: "64px"
  container: "1260px"
  rail: "228px"
components:
  button-primary:
    backgroundColor: "rgba(41, 230, 255, 0.06)"
    textColor: "#e6fcff"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0 26px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "rgba(41, 230, 255, 0.18)"
    textColor: "#ffffff"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    padding: "0 26px"
    height: "50px"
  button-secondary-hover:
    textColor: "#ffffff"
  card-zone:
    backgroundColor: "transparent"
    rounded: "{rounded.zone}"
    padding: "20px"
  card-zone-hover:
    backgroundColor: "#0f1217"
  status-panel:
    backgroundColor: "rgba(11, 12, 15, 0.82)"
    rounded: "{rounded.panel}"
    padding: "20px 22px"
    width: "290px"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
  nav-node:
    textColor: "{colors.ink-3}"
    typography: "{typography.label}"
    height: "44px"
  nav-node-active:
    textColor: "{colors.bloom}"
  lang-toggle-active:
    backgroundColor: "{colors.bloom}"
    textColor: "{colors.loam}"
    rounded: "{rounded.full}"
    height: "36px"
---

# Design System: Andrés Moreno · Portfolio

## Overview

**Creative North Star: "Sotobosque de datos bioluminiscente"**

The site is a forest floor at night. The ground is loam near-black, and everything that matters emits its own light: spores drift, a root vein runs down the side, and the four projects are flowers on a single plant that open into the particle chart of their own question. Nothing is lit from outside. Depth comes from glow and from the dark between things, never from cast shadows or raised cards.

Type is drawn in hairlines. A very thin geometric display face carries headlines at large sizes; a light humanist geometric sans carries everything that has to be read fast. The palette is loam plus spore light: cyan as the voice of action, lilac as its companion, root green as the color of life and state, and one accent per project. The world is dark only; there is no light theme.

Motion is organic and slow (a single soft out-ease, 0.35–0.6s), and every loop is optional: with reduced motion each canvas shows one still frame and every root is drawn complete.

**Key Characteristics:**
- Loam ground, light emitted rather than cast; additive (`lighter` / `screen`) blending for every canvas.
- Hairline display type (Josefin Sans 100–300) over light Sora (300/400) body.
- Accent discipline: cyan acts, root lives, lilac accompanies, each project owns one hue.
- Organic signatures (hero flowers, living vein, growing roots) carry the identity; containers stay quiet outlines.
- Honesty is visual: every chart without real data is captioned as an illustrative sketch.

## Colors

Loam and line neutrals with bioluminescent accents that read as emitted light.

### Primary
- **Spore Cyan** (spore-cyan): the action color. Stroke of the primary pill, text selection, the rail pulse, the "now" stage ring, hero spores. Its lighter text variant (spore-cyan-text) carries links and the lit word in the hero headline.

### Secondary
- **Spore Lilac** (spore-lilac): companion spore. Hover stroke of secondary pills, the "languages" ring, a third of all drifting spores and rail tendril buds. Text variant: spore-lilac-text.

### Tertiary
- **Root Glow** (root): the color of life and state, never of projects. Focus ring, caret, input focus border, availability pulse, completed stages, the rail vein, root dividers, the role line under the name, the lit word in the contact headline.

### Project Accents
One hue per project, each with a text-safe variant and a dark tint used as the case-study page wash: **Spore Cyan** (tint mire), **Ember Amber** (amber / amber-text, tint #2a2112), **Spore Lilac** (tint #1e1730), **Signal Pink** (pink / pink-text, tint #2a1322). Amber and pink appear only as project colors.

### Neutral
- **Loam** (loam): page ground, html background, theme-color, the fill inside hollow nodes.
- **Mire** (mire): deep cyan tint; the wash behind cyan-project case studies.
- **Veil** (veil): the faintest divider: rail edge, list rules, panel internal rules.
- **Line / Line Strong** (line, line-strong): outline strokes for zones, panels, inputs (line) and secondary pills, pending stages, scrollbar (line-strong).
- **Panel** (panel): filled surfaces that need to separate from loam: inputs, peeks, thumbnail backing.
- **Bloom** (bloom): the brightest white; headings, active nav, active language toggle.
- **Ink 1–4** (ink → ink-4): text ladder from primary reading text down to placeholders and quiet captions.

### Named Rules
**The Emitted Light Rule.** Accents are light sources, never fills. They appear as strokes, text, particles and glows; the only filled accent areas are tints under 20% alpha (pill-pri rest 6%, hover 18%) and the dark per-project wash.

**The Root Means Alive Rule.** Root green signals focus, availability, growth and completion. It is not a project color and never decorates.

**The One Hue Per Project Rule.** A project's code, meta line, case-study links, selection and wash all use its own accent; no project borrows another's.

## Typography

**Display Font:** Josefin Sans (with ui-sans-serif, sans-serif), weights 100, 200, 300 only.
**Body Font:** Sora (with ui-sans-serif, system-ui, sans-serif), weights 300 and 400 only.

**Character:** Thin geometric display against a soft, wide reading sans; the headlines look drawn with a single filament and the body stays calm.

### Hierarchy
- **Display** (100, clamp(54px, 7vw, 96px), 0.95): hero H1, contact H2, case-study H1. Mobile drops to 46–50px.
- **Headline** (100, clamp(46px, 5vw, 76px), 1): section titles.
- **Title Lg / Title** (200, 40px / 30px): featured project title, card and seed-list titles; case-study H2 at 38px.
- **Title Sm** (300, 20–32px, +0.03–0.04em): name in the rail, status panel heading, hover tip title.
- **Body Lg** (300, 19–21px, 1.6–1.7): hero lede (46ch), case-study question.
- **Body** (300, 15–17px, 1.6–1.75): summaries and intros, held to 44–62ch.
- **Label** (400, 13–16px): nav items, pills, strong lines in panels; the role line under the hero runs 15px at +0.08em.
- **Meta** (400, 12–13px, +0.12–0.14em): project code · tag · stage, placed after the title in the project's text accent.
- **Caption** (300, 12–13px, ink-4): sketch captions, hints, coordinates.

### Named Rules
**The Lit Word Rule.** A display headline may light one phrase: the `em` drops italics, rises to weight 300 and takes an accent (spore-cyan-text in the hero, root in contact). One lit phrase per headline.

**The Hairline Ceiling Rule.** Display never goes above weight 300 and body never above 400. Weight contrast comes from size, not from bold.

## Layout

Desktop is a two-part frame: a sticky 228px rail on the left (full viewport height, capped at 1000px) and content columns capped at 1260px with 48px side gutters and 88px section tops. Below 1024px the rail becomes a sticky top bar with a horizontal vein of section nodes; below 768px gutters drop to 20px and section tops to 64px.

Grids are intrinsic: `auto-fit` columns with `minmax(min(100%, Npx), 1fr)` (hero 440px, feature 380px, cards 340px, contact 400px) so layouts reflow without fixed breakpoints. The hero puts copy first on desktop and the plant first on mobile. At 1280px and above the status panel floats top right of the hero and the plant drops 280px so no flower sits under it; below that the panel joins the flow.

Root dividers (72px tall, 44px on mobile) separate sections in place of rules or whitespace alone. Touch targets are at least 44px everywhere, including nav nodes and language toggles.

## Elevation & Depth

The system is flat and luminous. There are no drop shadows on surfaces. Depth comes from three sources: additive light (canvas particles drawn with `lighter`, the hero canvas blended with `screen`), translucent loam glass for anything floating over the field (status panel 82%, hover tip 86%, mobile header 94% loam), and the per-project radial wash at the top of case studies.

### Shadow Vocabulary
- **Pulse ring** (`box-shadow: 0 0 0 0 → 0 0 0 7px` in root at 55% → 0%): the availability beat only.
- **Halo ring** (`box-shadow: 0 0 0 4px loam, 0 0 0 5px rgba(246,248,250,.5)`): the active node in the mobile vein.
- **Root glow** (`filter: drop-shadow(0 0 3px rgba(182,255,176,.45))`): the main stroke of root dividers.

### Named Rules
**The No Cast Shadow Rule.** Nothing is lifted off the ground. Every box-shadow is zero-offset and reads as emitted light or a halo, never as a surface hovering above another.

## Shapes

Organic and rounded. Actions, toggles, peeks and chips are full pills (999px). Containers are soft: project zones 24px (22px mobile), status panel 22px, case figure 28px, thumbnails and tips 16px, inputs 14px. Nodes and rings are perfect circles. All edges are 1px hairline strokes (1.5px for the primary pill and the "now" ring); dashed strokes mean something in progress (state rings, the current stage, a not-yet-live chip). Iconography is hand-drawn inline SVG in the plant language: the CTA arrow is a branching twig with spores, the mobile menu is a sprout.

## Components

### Buttons
Quiet outlines that glow on hover.
- **Shape:** full pill (999px), 50px minimum height (52px primary on mobile), 26px horizontal padding.
- **Primary:** 1.5px spore-cyan stroke over a 6% cyan tint, near-white cyan text (#e6fcff); may carry the twig icon.
- **Hover / Focus:** tint rises to 18% and text to white over 0.4s on the soft out-ease; focus is the global 1.5px root outline at 4px offset.
- **Secondary:** 1px line-strong stroke, ink-2 text, transparent; hover turns the stroke spore-lilac.
- **Text link:** spore-cyan-text, 1px underline at 5px offset.

### Cards / Containers
- **Corner Style:** zone 24px; status panel 22px.
- **Background:** transparent on loam; hover shifts the stroke to #4c5a6e and the fill to #0f1217. Floating panels use loam glass.
- **Shadow Strategy:** none (see Elevation).
- **Border:** 1px line.
- **Internal Padding:** 24px feature, 20px card, 14px on mobile.

### Inputs / Fields
- **Style:** panel fill, 1px line stroke, 14px radius, 14px × 16px padding, Sora 16px; labels Sora 300 14px ink-2 stacked 8px above.
- **Focus:** stroke turns root; caret is root.

### Navigation
- **Desktop rail ("living vein"):** name in Josefin 300 32px with the role in root below; section links are Sora 400 15px ink-3 with a 12px hollow node; hover brightens the node stroke to cyan and reveals a pill "peek" to the right; the scroll-spy active link turns bloom with a filled bloom node. A canvas behind draws the root vein: it grows with page scroll, a cyan pulse travels down to the active node and blooms into petals, spores rise, and the cursor lights nearby segments. Footer holds the availability beat, place coordinates and the ES/EN pill toggle (active = bloom fill, loam text).
- **Mobile:** sticky loam-glass bar with name, language button and sprout menu button (44px circles); a horizontal vein of five 44px nodes with a traveling cyan pulse; the menu unrolls as a root (grid-rows 0fr → 1fr, items revealed by clip-path with a 40ms stagger).
- **Scroll-spy:** the active section is the last whose top passed 35% of the viewport (last section at page end); links get `.on` and `aria-current="location"`.

### Status Rings
A 24px circle with a 1.5px dashed stroke and a 7px core in currentColor. Three verbs: **beat** (root, availability, 2.6s), **spin** (cyan, learning, 12s), **breathe** (lilac, languages, 4s). A still ink-4 ring marks seed projects.

### Stage Progress
Five 14px nodes joined by 1px segments: done is a filled root dot, now is a dashed cyan-text ring, pending is a line-strong outline. Grown segments fade from root to line-strong. Labels below match the node color.

### Hero Bloom (signature)
The plant illustration carries four flowers, one per project. A canvas of drifting spores (cyan, lilac, root) brightens and grows near the cursor. Hovering near a flower, or focusing its link, blooms it: a radial glow in the project hue and ~900 particles (420 on small screens) gather into the project's chart shape (bars, spikes, scatter, cohort triangle), with a baseline under bars and spikes, a white core in one particle of five, and the rest of the field dimmed by 65% so the chart reads. A loam-glass tip names the project and labels it as an illustrative chart. The pointer hint swaps to a touch hint on `hover: none`.

### Root Divider (signature)
A 1200 × 60 root path with twigs and three spore dots in root, stretched to the container. With scroll-driven animation support and motion allowed it draws itself from entry 10% to cover 45% of its view; otherwise it is shown complete. Alternate dividers flip horizontally.

### Case Study Page
The page takes its project's accent, text accent and tint as local variables: a radial wash of the tint behind the header, selection and links in the accent, and an in-progress band (accent-mixed stroke, dashed accent dot) while the project is unfinished.

## Do's and Don'ts

### Do:
- **Do** label every chart, cover and figure that lacks real data as an illustrative sketch ("Boceto ilustrativo, aún sin datos" / "Illustrative sketch, no data yet"; "gráfico ilustrativo" / "illustrative chart" in the hero tip) until the project has real results.
- **Do** keep every animated canvas on the shared loop: paused off-screen and in hidden tabs, and under `prefers-reduced-motion` drawing exactly one still frame, redrawn only on demand.
- **Do** kill CSS animation and transition globally under reduced motion and show roots fully grown.
- **Do** give each project exactly one accent from cyan, amber, lilac, pink, and apply it to its meta line, case-study links, selection and wash.
- **Do** use the soft out-ease (cubic-bezier(0.16, 1, 0.3, 1)) at 0.35–0.6s for every state change.
- **Do** keep targets at 44px minimum and focus on the 1.5px root outline at 4px offset.

### Don't:
- **Don't** show years, dates of study or semester anywhere about the person: education is listed as institution and status only. (Dataset names that contain a year, such as a survey title, are source citations, not a timeline.)
- **Don't** present a sketch chart, metric or result as real.
- **Don't** add a light theme or a light surface; the ground is always loam.
- **Don't** use root green as a project color or as decoration.
- **Don't** cast shadows or offset shadows; depth is glow, glass and dark space.
- **Don't** set display type heavier than 300 or body heavier than 400.
- **Don't** fill large areas with accent color; accents are strokes, text and light.
