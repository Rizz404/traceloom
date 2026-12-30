---
name: TraceLoom
description: A karaoke screen for code, where the running line lights up.
colors:
  # Source of truth: src/app/globals.css. Bare name = light, -dark = dark. No -dark = same in both.
  blue: "#1735b8"
  deep: "#0f2486"
  navy: "#10205f"
  yellow: "#ffe14a"
  white: "#ffffff"
  fixed-edge: "#8fa1f5"
  rail-differs: "#ff9d8a"
  rail-ahead: "#5d73d8"
  ground: "#e4eaff"
  ground-dark: "#1735b8"
  panel: "#ffffff"
  panel-dark: "#0f2486"
  ink: "#10205f"
  ink-dark: "#ffffff"
  code-idle-dark: "#dbe2ff"
  muted: "#43528f"
  muted-dark: "#c3ceff"
  line: "#b4c1f3"
  line-dark: "#4d64cf"
  control: "#6073c8"
  control-dark: "#8fa1f5"
  accent: "#1735b8"
  accent-dark: "#ffe14a"
  on-accent: "#ffffff"
  on-accent-dark: "#10205f"
  picked: "#1735b8"
  picked-dark: "#ffffff"
  cursor: "#ffe14a"
  cursor-dark: "#0f2486"
  lit: "#10205f"
  lit-dark: "#ffe14a"
  differs: "#a82a14"
  differs-dark: "#ffab9b"
  differs-wash: "#ffe0d9"
  differs-wash-dark: "#5a2358"
  literal: "#7d4600"
  literal-dark: "#ffd2a1"
  focus: "#10205f"
  focus-dark: "#ffffff"
typography:
  display:
    fontFamily: "Rubik, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Rubik, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Rubik, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Rubik, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Rubik, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Rubik, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.4
  stage-code:
    fontFamily: "Source Code Pro, monospace"
    fontSize: "min(1.75rem, 2.1vw)"
    lineHeight: 1.55
    fontFeature: "\"liga\" 0"
  code:
    fontFamily: "Source Code Pro, monospace"
    fontSize: "1.0625rem"
    lineHeight: 1.55
    fontFeature: "\"liga\" 0"
  drawing:
    fontFamily: "Source Code Pro, monospace"
    fontSize: "13px"
  drawing-label:
    fontFamily: "Source Code Pro, monospace"
    fontSize: "12px"
rounded:
  track: "3px"
  thumb: "5px"
  line: "0.4em"
  base: "10px"
  well: "14px"
spacing:
  xs: "0.35rem"
  sm: "0.6rem"
  md: "1rem"
  lg: "1.4rem"
  xl: "3rem"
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
  choice:
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.5rem 1.1rem"
    height: "2.75rem"
  choice-checked:
    backgroundColor: "{colors.picked}"
    textColor: "{colors.on-accent}"
  well:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.well}"
    padding: "1.4rem"
  field:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.55rem 0.8rem"
  shell:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
  shell-item:
    textColor: "{colors.white}"
    rounded: "{rounded.base}"
    padding: "0.4rem 0.9rem"
    height: "2.75rem"
  shell-item-current:
    backgroundColor: "{colors.deep}"
  menu:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.well}"
    padding: "0.5rem"
  step-bar:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.white}"
  code-line-current:
    backgroundColor: "{colors.cursor}"
    textColor: "{colors.lit}"
    rounded: "{rounded.line}"
  notice:
    backgroundColor: "{colors.differs-wash}"
    rounded: "{rounded.base}"
    padding: "0.9rem 1.1rem"
---

# Design System: TraceLoom

## Overview

**Creative North Star: "Karaoke screen"**

Code is read like song lyrics: the running line lights up, so the eye always knows where to look. A saturated blue ground, deeper blue wells, white text, large monospace code and a yellow line that moves as the program runs.

Bold, flat and focused. Yellow says what is running, what passed, or what to press next. Coral says the guess differs or an answer is wrong.

**Theme provenance:** the user approved the dark blue screen in the sketch. The light theme (pale blue ground, blue ink, yellow fill) was derived during the build and is **not separately approved**.

**Scope:** all pages share this system.

**Key Characteristics:**
- One lit line in the code listing.
- Blue top bar and deeper blue step bar, the same in both themes.
- Flat wells on the ground; no drop shadows.
- Rubik for text, Source Code Pro for code and values.
- Light, dark and system themes.

## Colors

A committed blue field with two signal colors: yellow and coral.

### Primary
- **Stage Blue** (`blue`): top bar in both themes, dark ground, light accent, icon tile.
- **Well Blue** (`deep`): step bar, menus and current top bar item in both themes; dark wells.
- **Lyric Yellow** (`yellow`): filled step segments, main action on blue, text selection, light running line.

### Secondary
- **Coral** (`differs`): the guessed line's ring and label, a differing position, a wrong verdict. `differs-wash` fills notices and wrong table rows. The step bar uses `rail-differs`.

### Neutral
- **Ground** (`ground`): page background.
- **Well** (`panel`): panels, fields, code boxes inside pages.
- **Ink** (`ink`): text. `code-idle-dark` softens unlit stage code in dark.
- **Muted Ink** (`muted`): line numbers, variable names, secondary text.
- **Divider** (`line`): row rules.
- **Control Edge** (`control`): control borders, scrollbars, drawing strokes. `fixed-edge` is the edge on the always-blue bars and menus.
- **Ahead Blue** (`rail-ahead`): step segments not yet reached.

### Theme roles
`accent` is blue in light and yellow in dark; `on-accent` is its text. So "passed", "correct", links and the main button outside the step bar are **blue in light, yellow in dark**. `picked` fills a checked choice (blue in light, white in dark). `cursor` and `lit` are the running line's fill and text. `literal` colors strings and numbers in the code editor.

### Named Rules
**The Running Line Rule.** Yellow marks the running line in both themes. In the dark theme it also marks passed and the main action; in the light theme those are blue. It is not decoration.

**The Coral Means Different Rule.** Coral is only for a guess that differs or a wrong answer (including errors that need attention).

**The Say It Too Rule.** No meaning by color alone: add words, a tick, a ring or a weight change.

## Typography

**Text Font:** Rubik (sans-serif)
**Mono Font:** Source Code Pro (monospace)

**Character:** round, friendly, heavy headings; plain and exact code. Both load via `next/font/google`, Latin subset.

### Hierarchy
- **Display** (700, 3rem): dashboard heading only; 2.1rem at ≤48rem.
- **Headline** (700, 2.25rem): page `h1`; 1.75rem at ≤48rem. Balanced wrapping.
- **Title** (700, 1.5rem): `h2`; 1.35rem at ≤48rem. 1.25rem inside wells and for lesson summaries. The brand is also 1.5rem 700.
- **Subtitle** (700, 1.125rem): `h3`. `h4` is 1rem 500.
- **Body** (400, 1.0625rem, 1.55): long prose uses line height 1.7, capped at 68ch.
- **Label** (500): buttons and legends; 700 on the primary button.
- **Stage code**: the demo listing; 1.35rem on short wide screens, 1.4rem at ≤64rem, 1.05rem at ≤48rem. The lit line is 600.
- **Code**: other listings, 1rem at ≤48rem. Line numbers 0.75em.
- **Supporting sizes**: 0.8rem, 0.9rem, 0.9375rem, 0.95rem (small and dense text); 1.15rem (lead explanation); 1.25rem (lead line); 1.35rem (large position values).
- **Drawing** (13px, labels 12px): data structure SVG.

### Named Rules
**The No Ligature Rule.** Code and values set `font-variant-ligatures: none`; learners see the characters they would type.

**The Mono Means Code Rule.** Source Code Pro is for code and values only.

## Layout

One centered column, `max-width: 90rem`, inline padding `clamp(1rem, 3.4vw, 3rem)`, shared by the top bar, page and step bar.

- **Demo:** heading, choices, then large code beside a 25rem well (gap 3rem). The step bar sticks to the bottom.
- **Lesson and roadmap:** a sticky 15rem index beside the content.
- **Runnable program:** code over controls on the left (1.4fr), state well on the right.
- **Lists:** open columns with `line` rules between rows, not boxes.
- **≤64rem:** one column; the index becomes a horizontal scroll strip.
- **≤48rem:** page links take their own row in the top bar, settings becomes an icon, choices stack, type steps down.

Code, tables and structures scroll sideways.

## Elevation & Depth

No drop shadows. Depth is tonal: wells on the ground, deep bars against the page. Menus add a 1px `fixed-edge` border. The only `box-shadow` is the 2px inset coral ring on a guessed line.

## Shapes

Soft corners in two main sizes: 10px on controls, fields, notices and top bar items; 14px on wells, code boxes, menus and the runnable player. Code lines use 0.4em, step segments 3px, the step thumb 5px, radio dots are circles. Control borders are 2px.

## Components

### Buttons
Outlined by default: transparent, 2px `control` border, 500 weight, at least 2.75rem high. Hover: `ink` border. Disabled: 50% opacity. **Primary**: `accent` fill, `on-accent` text, 700; hover `ink` fill, `ground` text. In the step bar and top bar the main action is always `yellow` with `navy` text, hover white.

### Choices
A bordered label around a radio or checkbox. Hover: `ink` border. Checked radio choice: `picked` fill, `on-accent` text, 500, filled dot. Keyboard focus outlines the whole label.

### Wells
`panel` fill, 14px corners, 1.4rem padding (1.1rem at ≤48rem), no border.

### Navigation
`blue` bar, brand left, page links with a Practice menu, Settings menu right, yellow Start button on the home page. Current item: `deep` fill, 500. Hover `#ffffff26`. Menus are native popovers.

### Fields
`panel` fill, 2px `control` border, 10px corners; 2.9rem high in a field row. The code editor follows the same colors and border.

### Focus
3px `focus` outline, 2px offset; white on the top bar and step bar.

### Running line (signature)
The current line gets a `cursor` fill and `lit` text. On each step a **320ms** yellow sweep (`cubic-bezier(0.16, 1, 0.3, 1)`) runs across it: fill grows left to right while the text color follows through a clipped gradient. It is off under reduced motion. Forced colors use an outline instead. In code boxes inside pages, the dark cursor is `blue` against the `deep` well.

The guessed line, when different, has a 2px inset coral ring and a coral text label.

### Step bar
`deep` in both themes. A native range drawn as one segment per step: yellow up to the current step, `rail-ahead` after, `rail-differs` on the first differing step, white outlined thumb. Back, Next (yellow) and the step count below. A program starts with a button that opens its stepper.

### State and tables
Name left in `muted`, value right in 600, `line` rules between rows. Wrong rows use `differs-wash`.

### Drawn structures
Cells, grids and node graphs: `control` strokes; named nodes have a 3px `accent` stroke and a text name.

## Do's and Don'ts

### Do:
- **Do** use the `light-dark()` custom properties so both themes follow.
- **Do** keep the top bar and step bar the same blues in both themes.
- **Do** pair every color meaning with words, a shape or a weight.
- **Do** turn motion off under `prefers-reduced-motion`.

### Don't:
- **Don't** use yellow or coral for decoration.
- **Don't** put gradients on text; the running-line sweep is the one exception.
- **Don't** enable ligatures in code or values.
- **Don't** set prose or headings in the mono font.
- **Don't** add drop shadows.
- **Don't** treat the light theme as separately approved.
