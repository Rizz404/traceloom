---
name: TraceLoom
description: A railway train graph for comparing a learner's trace with the real execution.
colors:
  # Source of truth: light-dark() pairs in src/app/globals.css. Bare name = light, -dark = dark.
  ground: "#e3f0e8"
  ground-dark: "#0a1f19"
  panel: "#fbfefc"
  panel-dark: "#112b23"
  ink: "#0d3229"
  ink-dark: "#e3f0e8"
  muted: "#44685c"
  muted-dark: "#9cc0b1"
  line: "#b5d3c4"
  line-dark: "#2f5447"
  control: "#587f6f"
  control-dark: "#6b9483"
  accent: "#0b5a45"
  accent-dark: "#5fd3a8"
  learner: "#d9500a"
  learner-dark: "#ff9a5c"
  cursor: "#fde3d3"
  cursor-dark: "#4d2f1d"
  focus: "#b8400a"
  focus-dark: "#ffb78a"
  shell: "#0b5a45"
  on-shell: "#ffffff"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "clamp(1.7rem, 1.3rem + 1.6vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "-0.02em"
  brand:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Barlow, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Barlow, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  code:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.94rem"
    lineHeight: 1.7
    fontFeature: "\"liga\" 0"
  graph-axis:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "14px"
rounded:
  track: "3px"
  row: "4px"
  base: "6px"
spacing:
  xs: "0.35rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1.1rem"
  xl: "1.25rem"
components:
  button:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.base}"
    padding: "0.55rem 1rem"
  button-hover:
    backgroundColor: "{colors.ground}"
  choice:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0.55rem 0.9rem"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.base}"
    padding: "1.1rem 1.25rem"
  shell:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.on-shell}"
  shell-item:
    textColor: "{colors.on-shell}"
    rounded: "{rounded.base}"
    padding: "0.5rem 0.75rem"
  code-row-current:
    backgroundColor: "{colors.cursor}"
    rounded: "{rounded.row}"
    padding: "0.1rem 0.6rem"
---

# Design System: TraceLoom

## Overview

**Creative North Star: "Railway train graph"**

The learner's trace and the program are two runs on one graph, together until the point where they part. A pale green sheet (light) carries a deep green top bar, a solid green program line, a dashed orange learner line and a fine grid of steps (across) by code lines (down).

Flat, quiet, instrument-like. Green is structure and truth; orange is the learner and "where you are".

**Theme provenance:** the user chose the light sketch. The dark theme was derived during the build and was not part of that sketch. Treat dark values as unapproved.

**Scope:** the public demo was reviewed as a design. The other screens (dashboard, roadmap, level, round, result, history, practice, interview, playground, data) reuse its tokens and parts and had only a visual check. Tutor and admin screens do not exist yet.

**Key Characteristics:**
- Program line solid, learner line dashed.
- Bordered flat panels on a tinted ground.
- Monospace for code, values and graph axes.
- Light, dark and system themes.

## Colors

Two voices on a green-tinted neutral field. Each token has a light and a `-dark` value.

### Primary
- **Line Green** (`accent`): program path, checked and hover borders, slider fill and thumb, legend swatch, text selection background, `accent-color`.
- **Shell Green** (`shell`): top bar and icon tile. Same in both themes.

### Secondary
- **Signal Orange** (`learner`): learner path, divergence ring, learner legend swatch.
- **Cursor Wash** (`cursor`): current step column in the graph and current code line.
- **Focus Orange** (`focus`): 3px focus outline everywhere except the top bar.

### Neutral
- **Sheet** (`ground`): page background, button hover fill.
- **Panel** (`panel`): panels, controls, graph gutter, selection text.
- **Ink** (`ink`): text.
- **Muted Ink** (`muted`): axis numbers, code line numbers, variable names.
- **Grid** (`line`): graph grid and panel borders.
- **Control Edge** (`control`): control borders, radio ring, unfilled slider track, scrollbar.
- **On Shell** (`on-shell`): top bar text and focus outline. Hover fill `#ffffff24`, select border `#ffffff80`.

### Named Rules
**The Two Runs Rule.** Solid green is the program; dashed orange is the learner. Color never carries the difference alone.

## Typography

**Display Font:** Barlow Semi Condensed 700 (sans-serif)
**Body Font:** Barlow 400 and 600 (sans-serif)
**Mono Font:** JetBrains Mono (monospace)

**Character:** condensed signage headings, plain open text, exact monospace for anything executed. All three load via `next/font/google`, Latin subset.

### Hierarchy
- **Display**: page `h1`, `text-wrap: balance`. It states the result.
- **Headline**: `h2` panel titles.
- **Brand**: "TraceLoom" in the top bar.
- **Body**: prose. Intro capped at 68ch, explanation at 62ch.
- **Label** (600): buttons, fieldset legend, checked choice. Sentence case.
- **Code**: code listing. Inline `code` in prose and legends is 0.92em.
- **Graph axis**: step and line numbers, in `muted`.

### Named Rules
**The No Ligature Rule.** Code and values set `font-variant-ligatures: none`; learners see the characters they would type.

**The Mono Means Executed Rule.** JetBrains Mono is for code, values and graph axes, not prose or headings.

## Layout

One centered column, `max-width: 76rem`, inline padding `clamp(1rem, 3vw, 2rem)`, shared by top bar and `main`. Top bar is full-bleed green: brand left, language link and theme select right.

Order: heading and intro, choice row, full-width graph panel with stepper, then a `1.15fr 1fr` grid with code left and state over explanation right. Grid gap 1.1rem.

- **≤52rem:** one column. Choice, nav, main and panel padding tighten.
- **≤30rem:** each choice takes a full row.
- The graph never shrinks below its natural width (44px per step, 34px per line). It scrolls sideways, centers the current step, and keeps line numbers pinned. Code also scrolls sideways.

## Elevation & Depth

No shadows. Depth is tonal: `panel` on `ground`, separated by a 1px `line` border. State changes use border color, outline and fill. There are no transitions or animations.

## Shapes

Gently rounded corners (6px) on panels, controls and top bar items; 4px on the code row and graph cursor; 3px on the slider track. Radio dot and slider thumb are circles. Borders are 1px; graph strokes are 4px with round joins. Recurring geometry: the polyline and the hollow ring where runs part (also in `icon.svg`).

## Components

### Buttons
One neutral style: panel fill, 1px `control` border, 600 weight. Hover: `accent` border, `ground` fill. Disabled: 50% opacity. **Primary** (`button.primary`, `a.button.primary`): `accent` fill, `panel` text, hover `ink` fill. One main action per screen, such as start, submit or continue.

### Choice options
Radio inside a bordered label. Hover: `accent` border. Checked: `accent` border plus 1px outline, 600 weight, filled dot. Keyboard focus outlines the whole label.

### Panels
Flat bordered container with an `h2` title.

### Navigation
Shell Green bar. Items are white, no underline, hover `#ffffff24`, focus outline white. Theme select is native, transparent, `#ffffff80` border.

### Inputs
Native radio and range, restyled; both revert to `appearance: auto` under `forced-colors`. Range: 6px track, `accent` fill, 1.1rem thumb. Text fields, text areas and selects: panel fill, 1px `control` border, 6px corners. In a `.fields` row they are 2.75rem high. Labels sit above in 600 weight.

### Code listing and state list
Numbered rows; the current row has `aria-current="step"` and a `cursor` fill. State is a `dl` with a 6rem name column, `muted` names, mono values.

### Train graph (signature)
SVG, steps across, code lines down. Cursor column behind, then grid, solid program polyline, dashed learner polyline (`9 5`, offset 4px down so shared runs stay visible), a 9px-radius ring on the last shared step, and the pinned line-number gutter. The SVG is `aria-hidden`; a focusable labelled region scrolls it, and the state panel gives the text description. The legend repeats both line styles. Windowing for long traces is open.

### Tables
Full width inside a panel, 1px `line` between rows, sideways scroll when narrow. A row with a wrong answer has a `cursor` fill, and its last column says so in words.

### Notices and status
`.notice`: `cursor` fill, no border, for conflicts and errors that need a choice. Saving and loading states are short text in `muted`. Empty states are one plain sentence.

### Disclosure
Native `details` with a 600 weight `summary`: theory, checklist, trace table and mistake labels.

### Not designed
Tutor, admin and the "practise this mistake" action.

## Do's and Don'ts

### Do:
- **Do** use the `light-dark()` custom properties so both themes follow.
- **Do** pair every color distinction with a line style, weight, shape or text.
- **Do** keep panels flat with a 1px `line` border.

### Don't:
- **Don't** use orange (`learner`) for decoration or generic actions.
- **Don't** enable ligatures in code or values.
- **Don't** treat the dark values as user-approved.
