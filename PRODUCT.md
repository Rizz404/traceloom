# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js App Router, TypeScript, PostgreSQL with Drizzle, Better Auth, next-intl. Self-hosted with Docker behind an existing reverse proxy.

## Users

The owner and a small number of other people who learn data structures and algorithms from the fundamentals, with TypeScript, Python, Java or Go, on a laptop and on a phone. They read theory, predict what code does, and prepare for technical interviews. Visitors can try a demo without an account.

## Product Purpose

TraceLoom takes a learner through a cycle: theory, three questions shown one at a time, evaluation, then practice on the weak spots. Success means the learner can trust the grading, continue on any device, and see recurring mistakes get addressed.

## Positioning

Answers to code questions are checked by running the code, not by an AI's opinion. TraceLoom shows the first step where the learner's trace differs from the real execution.

## Operating Context

- A round holds exactly three questions, shown one at a time and submitted together. Results appear only after submission.
- Learners compare their own trace with the engine's steps: active line, scopes, bindings, call stack, heap and output.
- Long reading of theory and careful, slow tracing are both everyday use.

## Capabilities and Constraints

- 10 phases and 50 topics. All levels are open; the app suggests an order.
- Level status: `BELUM`, `AKTIF`, `LULUS`, `DILANJUTKAN`, `DITUNDA`, `SKIP`. The learner decides when to move on.
- Round score is 0–3 and never changes afterwards.
- AI writes extra questions and tutors. It cannot change scores.
- Each programming language has its own engine for a subset of it. Types are ignored, not checked.
- No leaderboard, XP, social features or payments.
- The dashboard never shows a "DSA mastery" percentage.

## Brand Commitments

- Name: TraceLoom.
- Interface languages: Indonesian and English, with equal content.
- Light, dark and system themes.

## Evidence on Hand

- A working engine in `src/engine`, compared with Node.js on programs from all 10 phases in `tests/corpus`.
- No users, testimonials, benchmarks or press exist. Do not invent any.

## Product Principles

1. Evidence before opinion: show the execution that proves a result.
2. Point at the first difference, not only at the wrong answer.
3. Honest history: never rewrite or flatter a past score.
4. The learner decides; the app suggests.
5. Code, state and output are the center of attention during practice.

## Accessibility & Inclusion

WCAG 2.2 AA. Every flow works with a keyboard. Each visualization step has a text description and never relies on color alone. Reduced motion is respected.
