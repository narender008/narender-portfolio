# Project agent memory

This file is the project's committed home for project-intrinsic agent knowledge: build, test, release, architecture, and sharp-edge notes that should travel with the code.

## What this is

A single static page — `index.html` plus three stylesheets and one small script.
No framework, no build step, no package manager. `python3 -m http.server 8000` is
the whole dev loop; double-clicking `index.html` also works and is a supported
scenario, not just a convenience.

## Before changing anything visual

**The visual design is captain-approved.** Palette, type scale, macrostructure,
nav, hero shape, footer, and spacing are signed off and are not yours to revisit.
Content changes must be built from the vocabulary already in `DESIGN.md` — the
same hairlines, accent ticks, section-head pattern, and `--space-*` scale. If a
new piece of content will not fit the existing system, restate the content rather
than invent a visual device. Only the captain reopens a settled design decision;
when that happens, record it in `DESIGN.md` as an override with its reasoning
instead of quietly editing the rule it contradicts (see § The marks for the
worked example).

Read `DESIGN.md` first. It records the design system, the reasoning, and the full
hallmark slop-test results. The page was built with the `hallmark` skill and every
gate passes — a visual change that skips the gates silently regresses that.

## Sharp edges

- **Tokens only.** `css/site.css` must never contain a hex, `oklch()`, `rgb()`, or
  a literal font name. Colour and type live in `css/tokens.css` and are consumed as
  `var(--…)`. Contrast was verified numerically across every token pair, so an
  inline colour is an unverified colour.
- **`--color-neutral` is a non-text token.** It clears WCAG 4.5:1 but only reaches
  APCA Lc 39 on this paper. Text that needs to recede uses `--color-muted`.
- **Fonts are `data:` URIs in `css/fonts.css`, not linked files.** Chrome blocks
  cross-origin font fetches from `file://`; linking would break the double-click
  case and print CORS errors. `assets/fonts/*.woff2` are the sources — regenerate
  with the recipe in `README.md` § Fonts after replacing one.
- **Content is load-bearing.** Every metric, employer, date, and credential on the
  page comes from the résumé and interviews the site is about. Do not add a number,
  testimonial, logo, or case study that is not already sourced — and where the
  source is thin, write less rather than reaching for a plausible detail. The work
  is described anonymously below the employer name (no internal service, cluster,
  or product names), and cost appears only as the ~80 % reduction, never in
  absolute figures.
- **The logo sprite is generated.** The block between `<!-- sprite:begin -->` and
  `<!-- sprite:end -->` in `index.html` is written by `assets/logos/build-sprite.py`
  from `assets/logos/*.svg`; hand edits are overwritten. Marks are inline (not
  linked) because `fill: currentColor` only resolves for same-document SVG and
  linking would break the `file://` case. Marks live in the Stack cards **only** —
  see `DESIGN.md` § The marks — and each one is `aria-hidden` beside a real text
  label.

## Verifying a change

Chrome's headless window clamps at 500 px, so narrow-viewport checks need CDP
`Emulation.setDeviceMetricsOverride` (`chrome-devtools-axi emulate --viewport
"<w>x<h>x1"`) rather than a window resize — a resize silently reports 500 and the
phone widths go unchecked. Check 320 / 360 / 375 / 414 / 768 / 1024 / 1440 /
1920 px for horizontal overflow, wrapped link labels, and a clean console, then
confirm the page still renders from `file://`.

Two probe traps that make gates pass vacuously: resolve colours through a 1 × 1
canvas, because Chrome returns `oklch(...)` verbatim as the computed value and an
`rgb()` regex returns null; and detect wrapped link labels with
`Range.getClientRects()` over visible text nodes, because box height counts a
44 px touch target as two lines. Scope any font-family probe to rendered body
text — `<html>` has no `font-family` and computes to Times.

## Maintaining this file

Keep this file for knowledge useful to almost every future agent session in this project.
Do not repeat what the codebase already shows; point to the authoritative file or command instead.
Prefer rewriting or pruning existing entries over appending new ones.
When updating this file, preserve this bar for all agents and keep entries concise.
