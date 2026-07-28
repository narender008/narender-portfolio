# Project agent memory

This file is the project's committed home for project-intrinsic agent knowledge: build, test, release, architecture, and sharp-edge notes that should travel with the code.

## What this is

A single static page — `index.html` plus three stylesheets and one small script.
No framework, no build step, no package manager. `python3 -m http.server 8000` is
the whole dev loop; double-clicking `index.html` also works and is a supported
scenario, not just a convenience.

## Before changing anything visual

Read `DESIGN.md`. It records the design system, the reasoning, and the full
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
  page comes from the résumé the site is about. Do not add a number, testimonial,
  logo, or case study that is not already there.

## Verifying a change

Chrome's headless window clamps at 500 px, so narrow-viewport checks need CDP
`Emulation.setDeviceMetricsOverride` rather than a window resize. Check 320 / 375 /
414 / 768 / 1024 / 1440 / 1920 px for horizontal overflow, wrapped link labels, and
a clean console.

## Maintaining this file

Keep this file for knowledge useful to almost every future agent session in this project.
Do not repeat what the codebase already shows; point to the authoritative file or command instead.
Prefer rewriting or pruning existing entries over appending new ones.
When updating this file, preserve this bar for all agents and keep entries concise.
