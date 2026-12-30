---
version: 1
slug: "src-app-locale-page-tsx"
primary_target: "src/app/[locale]/page.tsx"
related_targets: []
---

# Practice result and app shell

Mode: operate. Audience: a learner on a laptop or phone who predicts what code does. Task: find the first step where their guess left the real execution, understand why, then practise. Constraints: real engine data only, WCAG 2.2 AA, Indonesian and English, light and dark themes. All screens share this world.

The user rejected the railway train graph: dull green, flat boxed lists, hard to navigate, confusing graph. None of these may return.

## Direction contract

THESIS: Code is read like karaoke lyrics: the running line lights up, so the eye always knows where to look. Refuses the line chart and the boxed list as the page structure.

OWN-WORLD: Karaoke screen. Saturated blue ground, deeper blue wells, white text, yellow for what is running or next, coral for where the guess differs. Rubik for everything, Source Code Pro for code and values. The light theme uses pale blue with the same blue as ink and yellow as a fill.

STORY: The learner picks a guess, sees the line where it leaves the program, reads why, steps through, and opens the roadmap to start.

FIRST VIEWPORT: Compact top bar with grouped navigation. Heading names the step that differs, choices below. Very large code at left with one lit line; guess, program, reason and state in one well at right. A bar at the bottom holds one segment per step, Back, Next and the step count.

FORM: Candidate from the second hand of the grounded list, picked by the user on the decision page over the assigned one. Approved sketch: .impeccable/mocks/decision/karaoke.html. Signature interaction: the yellow sweep across the running line on each step. seed:faf558d2fc053ea8

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Light theme colors are not in the approved sketch.
