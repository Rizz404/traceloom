---
version: 1
slug: "src-app-locale-page-tsx"
primary_target: "src/app/[locale]/page.tsx"
related_targets: []
---

# Practice result and app shell

Mode: operate. Audience: a learner who has just submitted a round, on a laptop or phone. Task: find the first step where their trace left the real execution, understand why, then practise it. Constraints: real engine data only, WCAG 2.2 AA, Indonesian and English, light and dark themes.

## Direction contract

THESIS: The learner's trace and the program are two runs on one graph, together until the point where they part. Refuses the right/wrong answer table as the lead.

OWN-WORLD: Railway train graph. Pale green sheet, deep green shell and program line, orange dashed learner line, fine time grid. Barlow Semi Condensed headings, Barlow text, JetBrains Mono for code and values only.

STORY: The learner sees where the paths part, steps through it, reads the reason beside the code, and starts practice on that mistake.

FIRST VIEWPORT: Green top bar with standard navigation. Heading names the step of divergence, question tabs at right. Full-width graph panel: steps across, code lines down, step slider below. Under it, code at left and the state plus explanation at right, with the primary action "Latih kesalahan ini".

FORM: Candidate 1 of the grounded list, chosen by the user on the decision page over the assigned candidate 7. seed:cc0b7ee08ee6b87e

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Long traces need a windowed graph; the sketch shows 17 steps.
- Dark theme colors are not in the sketch.
