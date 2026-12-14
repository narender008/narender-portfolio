# Project agent memory

This file is the project's committed home for project-intrinsic agent knowledge: build, test, release, architecture, and sharp-edge notes that should travel with the code.

## What this is

A single static page — `index.html` plus three stylesheets and one small script —
and `resume.html` with `css/resume.css`, the print source of the résumé PDF.
No framework, no build step, no package manager. `python3 -m http.server 8000` is
the whole dev loop; double-clicking `index.html` also works and is a supported
scenario, not just a convenience.

## Before changing anything visual

The page was redesigned in September 2026 ("systems-visual": an isometric
platform drawing in the hero, five layer hues as the colour key throughout) and
rebuilt on that system in December 2026 with glass, motion and an Expertise
section. `DESIGN.md` records the system, its reasoning and which rules December
reopened; read it first and build new content from its vocabulary (layer hues, iso
tile, glass panels, section-head pattern, `--space-*` scale) rather than inventing
new devices. A hue always means its layer. When the owner reopens a design
decision, record the change and its reasoning in `DESIGN.md` instead of quietly
editing the rule it replaces.

## Sharp edges

- **Tokens only.** `css/site.css` and `css/resume.css` must never contain a hex,
  `oklch()`, `rgb()`, or a literal font name. Colour and type live in
  `css/tokens.css` and are consumed as `var(--…)`. Contrast was verified
  numerically across every token pair, so an inline colour is an unverified colour.
- **Hues follow the surface.** `body` sets `--fg`, `--fg-2`, `--focus` and the
  `--l-*` layer hues, and the print rules swap them; `data-layer` picks one as
  `--hue`. Use those variables, not the raw bright/deep tokens. On glass, text is
  `--fg` or `--fg-2` only: a hue fails there.
- **Glass breaks from above.** `opacity`, `filter`, `mask` or `will-change` on any
  ancestor of a `.glass` element cuts it off from the page behind it, and it goes
  flat without an error.
- **Fonts are `data:` URIs in `css/fonts.css`, not linked files.** Chrome blocks
  cross-origin font fetches from `file://`; linking would break the double-click
  case and print CORS errors. `assets/fonts/*.woff2` are the sources — regenerate
  with the recipe in `README.md` § Fonts after replacing one.
- **Digits are Mona Sans, even in display type.** Hubot Sans's zero is slashed
  (reads as θ or 8) with no feature to disable it; its `@font-face` excludes 0-9
  by `unicode-range` so they fall through to Mona. Never use `tabular-nums` —
  Mona's tabular zero is slashed too.
- **Content is load-bearing.** Every metric, employer, date, and credential on the
  page comes from the résumé and interviews the site is about. Do not add a number,
  testimonial, logo, or case study that is not already sourced — and where the
  source is thin, write less rather than reaching for a plausible detail. The work
  is described anonymously below the employer name (no internal service, cluster,
  or product names), and cost appears only as the ~80 % reduction, never in
  absolute figures.
- **The résumé PDF is generated.** `assets/Narender-Kumar-Resume.pdf` is printed
  from `resume.html` (recipe in `README.md` § Résumé). A fact changed on
  `index.html` changes there too, followed by a reprint. Keep positioned text out
  of `css/resume.css`: Chromium prints it last, which scrambles copied text.
- **The logo sprite is generated.** The block between `<!-- sprite:begin -->` and
  `<!-- sprite:end -->` in `index.html` is written by `assets/logos/build-sprite.py`
  from `assets/logos/*.svg`; hand edits are overwritten. Marks are inline (not
  linked) because `fill: currentColor` only resolves for same-document SVG and
  linking would break the `file://` case. Marks live in the Toolset groups only,
  and each one is `aria-hidden` beside a real text label.
- **The drawings are generated.** The hero block between `<!-- diagram:begin -->`
  and `<!-- diagram:end -->`, and each story drawing between `<!-- vg:NAME:begin -->`
  and `<!-- vg:NAME:end -->`, are written by `assets/diagram/build-diagram.py`;
  edit coordinates there, styles in `css/site.css`. A story drawing may only
  depict facts its card already states.

## Verifying a change

Chrome's headless window clamps at 500 px, so narrow-viewport checks need CDP
`Emulation.setDeviceMetricsOverride` (`chrome-devtools-axi emulate --viewport
"<w>x<h>x1"`) rather than a window resize — a resize silently reports 500 and the
phone widths go unchecked. Check 320 / 360 / 375 / 414 / 768 / 1024 / 1440 /
1920 px for horizontal overflow, wrapped link labels, and a clean console, then
confirm the page still renders from `file://`.

Full-page captures past Chrome's 16 384 px limit repeat tiles; capture in
slices if the phone page grows past it. Probe traps that make gates pass
vacuously: `html` and `body` clip horizontal overflow, so compare each element's
box to the viewport rather than reading `scrollWidth`; and detect wrapped link
labels with `Range.getClientRects()` over visible text nodes, because box height
counts a 44 px touch target as two lines. Group those boxes by vertical centre:
a smaller note inside a label ("PDF" beside "Résumé") sits a few pixels lower on
the same line. The top bar's link strip scrolls sideways and clips its own
overflow, so a box check passes while its last link is cut: from 769 px up its
`scrollWidth - clientWidth` must be 0 (it broke at 1024 to 1079 px). A panel's
lean is zero under a pointer at its centre, so probe a corner. A Lighthouse run
sees one phone width and the top of the page:
run axe-core's `target-size` rule at several widths with different sections
current, since where a scrolling row is cut depends on both. Headless Firefox
and WebKit captures leave `backdrop-filter` out, so judge the glass there from a
real window (a virtual display will do). Scope any font-family probe to rendered
body text — `<html>` has no `font-family` and computes to Times.

## Maintaining this file

Keep this file for knowledge useful to almost every future agent session in this project.
Do not repeat what the codebase already shows; point to the authoritative file or command instead.
Prefer rewriting or pruning existing entries over appending new ones.
When updating this file, preserve this bar for all agents and keep entries concise.
