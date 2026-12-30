---
name: TraceLoom
description: A karaoke screen for code, where the running line lights up.
colors:
  # Source of truth: light-dark() pairs in src/app/globals.css. Bare name = light, -dark = dark.
  bar: "#eae7ef"
  bar-dark: "#1c1a22"
  ground: "#f5f3f8"
  ground-dark: "#23212a"
  panel: "#ffffff"
  panel-dark: "#2e2b37"
  ink: "#302c3a"
  ink-dark: "#dfdce6"
  muted: "#625b70"
  muted-dark: "#ada7ba"
  line: "#dcd7e4"
  line-dark: "#423e4d"
  control: "#837b93"
  control-dark: "#827b91"
  ahead: "#c9c2d6"
  ahead-dark: "#4d485a"
  accent: "#66548f"
  accent-dark: "#c0b2e0"
  on-accent: "#ffffff"
  on-accent-dark: "#262036"
  cursor: "#e7e0f3"
  cursor-dark: "#423b54"
  lit: "#4a3a72"
  lit-dark: "#d9cff0"
  differs: "#9c4050"
  differs-dark: "#e6a3aa"
  differs-wash: "#f6e1e5"
  differs-wash-dark: "#4a2f38"
  literal: "#7d4a2a"
  literal-dark: "#e0bf9f"
  focus: "#302c3a"
  focus-dark: "#dfdce6"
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
    backgroundColor: "{colors.accent}"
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
    backgroundColor: "{colors.bar}"
    textColor: "{colors.ink}"
  shell-item:
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.4rem 0.9rem"
    height: "2.75rem"
  shell-item-current:
    backgroundColor: "{colors.cursor}"
    textColor: "{colors.lit}"
  menu:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.well}"
    padding: "0.5rem"
  step-bar:
    backgroundColor: "{colors.bar}"
    textColor: "{colors.ink}"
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

Code is read like song lyrics: the running line lights up, so the eye always knows where to look. A quiet grey-violet ground, large monospace code and a soft lavender band that moves as the program runs.

Calm, flat and focused. Lavender says what is running, what passed, or what to press next. Rose says the guess differs or an answer is wrong.

**Theme provenance:** the user rejected a saturated blue and yellow palette because it hurt their eyes, then chose this lavender palette from samples in both light and dark. Both themes are approved.

**Scope:** all pages share this system.

**Key Characteristics:**
- One lit line in the code listing.
- Top bar and step bar one shade away from the ground, following the theme.
- Flat wells on the ground; no drop shadows.
- Rubik for text, Source Code Pro for code and values.
- Light, dark and system themes.

## Colors

Low-saturation violet greys with two muted signal colors: lavender and rose.

### Primary
- **Lavender** (`accent`): main action, checked choice, links, passed and correct, filled step segments, text selection. `on-accent` is its text.
- **Lit Lavender** (`cursor`, `lit`): fill and text of the running line and of the current top bar item.

### Secondary
- **Rose** (`differs`): the guessed line's ring and label, a differing position or step, a wrong verdict. `differs-wash` fills notices and wrong table rows.

### Neutral
- **Bar** (`bar`): top bar and step bar.
- **Ground** (`ground`): page background.
- **Well** (`panel`): panels, fields, menus, code boxes inside pages.
- **Ink** (`ink`): text and the step thumb.
- **Muted Ink** (`muted`): line numbers, variable names, secondary text.
- **Divider** (`line`): row rules.
- **Control Edge** (`control`): control and menu borders, scrollbars, drawing strokes.
- **Ahead** (`ahead`): step segments not yet reached.

`literal` colors strings and numbers in the code editor.

### Named Rules
**The Running Line Rule.** Lavender marks what is running, passed, selected or the main action. It is not decoration.

**The Quiet Rule.** No saturated fields and no pure white text on dark. Large areas stay grey-violet; color stays in small, meaningful places.

**The Rose Means Different Rule.** Rose is only for a guess that differs or a wrong answer (including errors that need attention).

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

No drop shadows. Depth is tonal: wells and bars one shade away from the ground. Menus add a 1px `control` border. The only `box-shadow` is the 2px inset rose ring on a guessed line.

## Shapes

Soft corners in two main sizes: 10px on controls, fields, notices and top bar items; 14px on wells, code boxes, menus and the runnable player. Code lines use 0.4em, step segments 3px, the step thumb 5px, radio dots are circles. Control borders are 2px.

## Components

### Buttons
Outlined by default: transparent, 2px `control` border, 500 weight, at least 2.75rem high. Hover: `ink` border. Disabled: 50% opacity. **Primary**: `accent` fill, `on-accent` text, 700; hover `ink` fill, `ground` text. The same in the top bar and step bar.

### Choices
A bordered label around a radio or checkbox. Hover: `ink` border. Checked radio choice: `accent` fill, `on-accent` text, 500, filled dot. Keyboard focus outlines the whole label.

### Wells
`panel` fill, 14px corners, 1.4rem padding (1.1rem at ≤48rem), no border.

### Navigation
`bar` fill, brand left, page links with a Practice menu, Settings menu right, primary Start button on the home page. Current item: `cursor` fill, `lit` text, 500. Hover: 9% `ink`. Menus are native popovers.

### Fields
`panel` fill, 2px `control` border, 10px corners; 2.9rem high in a field row. The code editor follows the same colors and border.

### Focus
3px `focus` outline, 2px offset.

### Running line (signature)
The current line gets a `cursor` fill and `lit` text. On each step a **320ms** lavender sweep (`cubic-bezier(0.16, 1, 0.3, 1)`) runs across it: fill grows left to right while the text color follows through a clipped gradient. It is off under reduced motion. Forced colors use an outline instead.

The guessed line, when different, has a 2px inset rose ring and a rose text label.

### Step bar
`bar` fill. A native range drawn as one segment per step: `accent` up to the current step, `ahead` after, `differs` on the first differing step, `ink` outlined thumb. Back, Next (primary) and the step count below. A program starts with a button that opens its stepper.

### State and tables
Name left in `muted`, value right in 600, `line` rules between rows. Wrong rows use `differs-wash`.

### Drawn structures
Cells, grids and node graphs: `control` strokes; named nodes have a 3px `accent` stroke and a text name.

## Do's and Don'ts

### Do:
- **Do** use the `light-dark()` custom properties so both themes follow.
- **Do** keep large areas low in saturation.
- **Do** pair every color meaning with words, a shape or a weight.
- **Do** turn motion off under `prefers-reduced-motion`.

### Don't:
- **Don't** use lavender or rose for decoration.
- **Don't** put gradients on text; the running-line sweep is the one exception.
- **Don't** enable ligatures in code or values.
- **Don't** set prose or headings in the mono font.
- **Don't** add drop shadows.
- **Don't** bring back the saturated blue and yellow.
