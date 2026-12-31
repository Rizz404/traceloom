---
name: TraceLoom
description: Values are blocks that move, so a learner can see what the code does.
colors:
  # Source of truth: light-dark() pairs in src/app/globals.css. Bare name = light, -dark = dark.
  ground: "#e3eff2"
  ground-dark: "#0d1f26"
  panel: "#ffffff"
  panel-dark: "#17313b"
  bar: "#cfe4e9"
  bar-dark: "#1d3b46"
  ink: "#12303a"
  ink-dark: "#dcebee"
  muted: "#456069"
  muted-dark: "#a2bec6"
  line: "#c3d7dc"
  line-dark: "#2b4a55"
  control: "#5f7f88"
  control-dark: "#70939e"
  ahead: "#a9c7ce"
  ahead-dark: "#35545f"
  accent: "#0c5a6b"
  accent-dark: "#86cfdc"
  on-accent: "#ffffff"
  on-accent-dark: "#0b2a33"
  cursor: "#d5ecf0"
  cursor-dark: "#1b434f"
  deep: "#0c4c5b"
  deep-dark: "#123f4c"
  on-deep: "#eaf6f8"
  sky: "#a5d6e0"
  sky-dark: "#5fa3b2"
  sky-side: "#77b3c0"
  sky-side-dark: "#437f8d"
  on-sky: "#0b2a33"
  coral: "#f3a287"
  coral-dark: "#e2937a"
  coral-side: "#d47c5f"
  coral-side-dark: "#b96d55"
  on-coral: "#2b1610"
  plum: "#7c3659"
  plum-dark: "#c987a8"
  on-plum: "#ffffff"
  on-plum-dark: "#2b0f1d"
  differs: "#a13321"
  differs-dark: "#f6ad99"
  differs-wash: "#fce1d8"
  differs-wash-dark: "#4b2a22"
  literal: "#9a4227"
  literal-dark: "#f0ae97"
typography:
  display:
    fontFamily: "Gabarito, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Gabarito, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Gabarito, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Gabarito, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
  code:
    fontFamily: "Red Hat Mono, monospace"
    fontSize: "1.0625rem"
    lineHeight: 1.9
    fontFeature: "\"liga\" 0"
  drawing:
    fontFamily: "Red Hat Mono, monospace"
    fontSize: "13px"
    fontWeight: 600
rounded:
  mark: "4px"
  line: "6px"
  block: "8px"
  base: "10px"
  step: "12px"
  well: "14px"
spacing:
  xs: "0.35rem"
  sm: "0.6rem"
  md: "1rem"
  lg: "1.4rem"
  xl: "3.5rem"
components:
  button:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    padding: "0.55rem 1.25rem"
    height: "2.75rem"
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.base}"
    padding: "0.55rem 1.25rem"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  button-primary-on-band:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.on-coral}"
  choice:
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.5rem 1.1rem"
    height: "2.75rem"
  choice-checked:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
  field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.55rem 0.8rem"
  band:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.on-deep}"
  block:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.on-sky}"
    rounded: "{rounded.block}"
  block-active:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.on-coral}"
    rounded: "{rounded.block}"
  well:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.well}"
    padding: "1.4rem"
  code-line-current:
    backgroundColor: "{colors.cursor}"
    textColor: "{colors.ink}"
    rounded: "{rounded.line}"
  code-line-guess:
    backgroundColor: "{colors.differs-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.line}"
  step-bar:
    backgroundColor: "{colors.bar}"
    textColor: "{colors.ink}"
  notice:
    backgroundColor: "{colors.differs-wash}"
    rounded: "{rounded.base}"
    padding: "0.9rem 1.1rem"
---

# Design System: TraceLoom

## Overview

**Creative North Star: "Balok"**

Balok is Indonesian for a building block. Every value is a solid block with a shaded side. Blocks stand on a shelf, swap places, stack up and land where the code puts them.

Color comes in wide bands: petrol at the top of a page, a pale blue ground for work, coral for what is active now. Pages for reading and answering keep color to the top bar and small parts, so theory and code stay calm.

**Theme provenance:** the owner rejected dull green, then saturated blue with bright yellow because it hurt their eyes, then an all-lavender palette as monotonous. They chose Balok from three mockups in light and dark.

**Scope:** all pages share this system.

**Key Characteristics:**
- Petrol band that joins the top bar and the page heading.
- Values drawn as blocks: arrays, maps, tables, lists, trees and graphs.
- A filled square follows the program, a ring follows the guess.
- Heavy, rounded headings; plain text; exact code.
- Light, dark and system themes.

## Colors

Petrol and pale blue carry the pages; coral and plum add warmth in solid shapes.

### Primary
- **Petrol** (`accent`): main action, checked choice, links, correct answers, the program marker, filled step segments. `on-accent` is its text.
- **Deep Petrol** (`deep`): the top bar and heading band. Inside it `on-deep` is the text and coral is the main action.

### Secondary
- **Coral** (`coral`, `coral-side`): the active block, a value that has just changed, topics due for review, the shelf and the closing band of the home page.
- **Sky** (`sky`, `sky-side`): a block at rest, a filled question, phase headings.

### Tertiary
- **Plum** (`plum`): the third step on the home page and keywords in the code editor.
- **Brick** (`differs`, `differs-wash`): a guess that differs, a wrong answer, an error or a conflict.
- **Literal** (`literal`): strings and numbers in the code editor.

### Neutral
- **Ground** (`ground`): page background.
- **Well** (`panel`): code, fields, menus and panels.
- **Bar** (`bar`): the step bar.
- **Ink** (`ink`) and **Muted Ink** (`muted`): text and secondary text.
- **Divider** (`line`): row rules.
- **Control Edge** (`control`): borders of controls, edges in drawings.
- **Ahead** (`ahead`): steps not reached yet.
- **Running Fill** (`cursor`): the running line.

### Named Rules
**The Say It Too Rule.** No meaning by color alone. Add words, a tick or cross, a dashed border or a different marker shape.

**The Coral Means Now Rule.** On a work page coral marks what is active, changed or due. It is not decoration there.

**The Calm Work Rule.** An open round, the retry page and the placement test have no heading band.

**The Dark Text On Blocks Rule.** Sky and coral blocks carry dark text in both themes.

## Typography

**Display Font:** Gabarito (sans-serif)
**Body Font:** Figtree (sans-serif)
**Label/Mono Font:** Red Hat Mono (monospace)

**Character:** round and heavy headings that match the blocks, quiet text, plain code. All load through `next/font/google`, Latin subset.

### Hierarchy
- **Display** (800, fluid up to 4.4rem): home heading. The dashboard heading goes up to 3.6rem.
- **Headline** (800, 2.6rem): page `h1`; 2rem up to 48rem wide.
- **Title** (700, 1.75rem): `h2`; 1.5rem up to 48rem wide.
- **Subtitle** (700, 1.25rem): `h3`.
- **Body** (400, 1.0625rem): theory uses line height 1.7 and at most 68ch.
- **Label** (600): buttons, legends and field names; 700 on the main action.
- **Code**: every row is 1.9em high, 2.3em in the demo. 0.95rem up to 48rem wide.
- **Drawing** (600, 13px): values in tree and graph drawings; names are 12px.

### Named Rules
**The No Ligature Rule.** Code and values set `font-variant-ligatures: none`; learners see the characters they would type.

**The Mono Means Code Rule.** Red Hat Mono is for code and values only.

## Layout

One centered column, at most 88rem wide, with inline padding `clamp(1rem, 3.4vw, 3rem)`. Bands reach both screen edges while their content stays in the column.

- **Home:** heading and sorting blocks on one shelf, three steps as a staircase, a white band about the audience, the demo, then a coral band to sign in.
- **Dashboard:** the open round stands in the band as a pile, first question at the bottom. Below it, due topics and latest scores.
- **Question:** a row of question blocks, then code beside the answer.
- **Theory and roadmap:** a sticky 15rem index beside the content.
- **Answering:** the row of questions sticks to the top and the buttons to the bottom, on full-width bars. On wide screens the program sticks too. On very low screens nothing sticks.
- **Runnable program:** code over controls, state on the right.
- **Up to 64rem wide:** one column, the staircase becomes a list, the index becomes a strip that scrolls sideways.
- **Up to 48rem wide:** page links take their own row, settings becomes an icon, choices stack.

Code, wide tables and drawings scroll inside their own box. The page never scrolls sideways.

## Elevation & Depth

No drop shadows. Depth is the darker right side of a block, drawn with an inset shadow without blur, and the step between ground, well and band.

## Shapes

Solid rectangles with soft corners: 4px on marks, 6px on code lines, 8px on blocks, 10px on controls, 14px on wells. Blocks that stand on a shelf have a flat bottom. Control borders are 2px. A dashed border means empty or a guess.

## Components

### Buttons
Outlined by default with a 2px `control` border, at least 2.75rem high. **Primary** is petrol, or coral inside a band. Hover turns the border or fill to `ink`. A press scales to 0.96. Disabled is 50% opacity.

### Choices
A bordered label around a radio button. Checked fills with petrol and shows the dot. Keyboard focus outlines the whole label.

### Blocks
Sky at rest, coral when active or just changed, with a darker right side. Array cells keep equal widths so a value can slide to its new index. A value that moved slides from its old place in 420ms; a new value lands in 320ms. Jumping to a distant step shows no motion.

### Drawn structures
Lists, trees and graphs use the same blocks, joined by 2px edges. A node that a variable points at is coral and has the name below it.

### Code listing
The running line has a `cursor` fill and heavier text. In the demo a square marks the program and a ring marks the guess; both glide in 320ms and part at the first difference. The guessed line also has a label, which small screens replace with the ring in the legend.

### Step bar
A native range with one segment per step: petrol up to the current step, brick on the first difference, an outlined thumb. Back, Next and the count below.

### Question blocks
One block per question with its state in words. Filled is sky, the current one is petrol and raised by 0.35rem. A new question slides 1rem in the direction of travel in 220ms.

### Score blocks
One block per question: a petrol block with a tick when correct, an empty outline when not, always next to the score in words. On the result page they land one after another.

### Result tables
Wrong rows have a brick wash and the word for wrong. In output and trace questions the first wrong row is named as the first difference.

### Navigation
The petrol band. The current page is bold with a 3px underline. Menus are native popovers with page colors.

### Fields
White or panel fill, 2px `control` border. The code editor uses the same border and colors.

### Focus
A 3px outline with 2px offset, `ink` on pages and white in bands.

## Do's and Don'ts

### Do:
- **Do** use the `light-dark()` custom properties so both themes follow.
- **Do** draw values as blocks before inventing another shape.
- **Do** let motion show what the code did, and keep every control usable while it runs.
- **Do** turn motion off under `prefers-reduced-motion`.
- **Do** pair every color meaning with words, a shape or a border style.

### Don't:
- **Don't** put a color band behind theory text or an open question.
- **Don't** use coral or brick as decoration on work pages.
- **Don't** enable ligatures in code or values.
- **Don't** set prose or headings in the mono font.
- **Don't** add drop shadows or gradients.
- **Don't** bring back dull green, saturated blue with yellow, or an all-lavender page.
