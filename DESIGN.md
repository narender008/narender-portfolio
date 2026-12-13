# Design notes

This records the visual system, the reasoning behind it, and how it was checked,
so a later change can stay inside the system instead of drifting out of it.

The page was rebuilt in September 2026 in the "systems-visual" direction. The
earlier terminal/instrument-panel design (amber on warm slate, JetBrains Mono and
Geist) was retired by the owner and none of its rules carry over. In December
2026 the page was rebuilt on the same system with glass, motion and an Expertise
section; § Rules reopened says which September rules that changed, and why.

---

## The idea

Show the infrastructure instead of describing it. The hero is an exploded
isometric drawing of the platform the page is about, and every other section
reuses the drawing's five layers as its colour key:

| Layer | Hue | Hue in print | In the drawing |
| --- | --- | --- | --- |
| Cloud & Kubernetes | `--base` | `--base-d` | AWS plate split into availability zones, the Aurora data layer, the EKS cluster plate, on-demand nodes |
| GitOps delivery | `--del` | `--del-d` | the Git block and the ArgoCD sync arrow into the cluster |
| Observability | `--obs` | `--obs-d` | telemetry rising off the nodes to a plate carrying metrics, logs and traces |
| Security | `--sec` | `--sec-d` | the dashed perimeter and shield around the cluster plane |
| Cost | `--cost` | `--cost-d` | the Spot nodes, and the Aurora layer that was sized by measurement |

**A hue always means its layer.** It keys legend entries, Selected-work tags,
area cards, figure rules, tool groups and the How-I-work pipeline (delivery violet, because
it is the path of a change). It is never decoration, and nothing that is not
about a layer takes one. The one exception is amber (`--cost`) doubling as the
focus ring, link accent and reading-progress line, where it has the best
contrast.

## Rules reopened in December 2026

The owner asked for a page that sells the work harder: glass, cards that answer
the pointer, motion on scroll, and the areas of expertise named. Four September
rules gave way. Each one is replaced by a narrower rule, not dropped.

| September rule | Now | Why |
| --- | --- | --- |
| No glass | Glass on six things: the top bar, number tiles, area cards, work panels, quiet buttons and layer keys | A pane of glass over the drafting grid is the drawing's own idea, plates stacked over a plane, so it belongs to the system. A fixed list keeps it from spreading to lists and text blocks |
| No gradients, no shadows | Colour light behind the drawing or behind a glass panel, in the hue of a layer that thing shows; one depth shadow, on glass only | Clear glass is invisible without something behind it. Tying the light to a layer keeps "a hue always means its layer" true |
| One orchestrated moment of motion | The load sequence stays; after it, motion follows the person's own scroll or pointer, and each block arrives once | Motion that answers an action explains itself. Nothing loops and nothing plays unasked after the load sequence |
| Night and paper bands alternate | Every section is night | Glass needs one plane behind the whole page. Headings, rules and panels now do the work the bands did. Paper is for print only |

## Palette

One surface and five hues.

- **Night** `#121d45` - a deep cobalt, not a tinted black. The whole page.
- **Secondary text** `#c6cfea` - raised from `#b9c3e3` in December, so it holds
  4.5:1 on glass.
- **Paper, ink and the deep hues** - the printed page and the résumé sheet. Ink
  is night itself.
- Five layer hues, each in two strengths: a bright set for the screen and a deep
  set for print and for the shaded side of a solid in the drawing.

The surface colours are variables set once on `body` (`--fg`, `--fg-2`, `--line`,
`--bg`, `--l-*`), which is how the print rules swap all of them in one place.

## Glass and light

The values are tokens in `css/tokens.css` § Glass, light and motion. The first
six are the owner's settings: blur 0, tint 8 %, tilt 6 degrees, colour light
40 %, the pointer light on, standard motion.

- **The plane** is one isometric grid, fixed behind the page. With no blur it
  stays sharp through a panel, which is what makes the panel read as glass.
- **A panel** is a tint, a faint sheen, a light edge and a depth shadow. It also
  dims what is behind it to 75 %. That dimming is what keeps text legible with no
  blur: without it, secondary text on the brightest spot falls to about 3.5:1.
- **Colour light** is a soft ellipse behind a panel, strongest away from the
  small text. On work panels it sits behind the drawing. An item with no layer
  ("Whole platform", Reliability, Leadership) gets none.
- **The pointer's light** shows a brighter copy of the grid in a round window.
  Over a panel it drops to 30 %, and the panel takes over with light on its edge
  and surface in its own hue. The strength belongs to the whole copy and not to
  each line, so a crossing of two lines is no brighter than one.
- **Two text colours on glass, no more.** A hue is never text on glass or on the
  open page, except the two or three labels inside a drawing, which sit on their
  own night outline. Tags, area names and dates are text colours with the iso
  tile beside them.
- **The top bar** is clear at the top of the page, where nothing passes under it.
  Once the page moves it becomes a pill with a 90 % night veil, because headings
  and bright drawings pass behind its links, and the page fades into night as it
  goes under.
- **Solid fallback** (`--glass-solid`) where `backdrop-filter` is missing, and for
  anyone who asks for reduced transparency or more contrast. The media query asks
  for `reduce`, not `no-preference`: Firefox does not know the question, and would
  answer no to both.

Keep `opacity`, `filter`, `mask` and `will-change` off every ancestor of a glass
element. Each makes the ancestor the edge of what the glass can see, and the
panel goes flat. That is why the arrival animation sits on the panels themselves,
and a panel's colour light on the slot around it.

## Type

- **Hubot Sans** (display) pushed to `font-stretch: 125%` and weight 800 for the
  name and section titles; narrower (100-112%) for card titles, figures and the
  diagram's labels. Its squared, engineered forms suit hardware and systems.
- **Mona Sans** (reading) for everything else, 17 px body at 1.6.
- **Figures come from Mona Sans, in every face.** Hubot Sans draws its zero
  slashed and has no feature to turn that off, so "~80%" read as "~8θ%" and
  "2015" as "2θ15". Its `@font-face` leaves out 0-9 (`unicode-range`) and
  `--font-display` names Mona Sans second, so display digits fall through to
  Mona's plain zero. Never set `tabular-nums`: Mona's tabular zero is slashed
  too.
- Both are GitHub's open-source families, which fits a GitOps practice without
  saying so. Both are SIL OFL, self-hosted as data URIs (see README § Fonts).
- No monospace, no all-caps labels, no letter-spaced eyebrows.

## Layout and components

- **Order**: Hero, Expertise, Selected work, How I work, Experience, Toolset,
  Credentials, Contact: the offer, the proof, the method, then the record.
- **Top bar**: seven section links, the current one marked, and a line that shows
  how far the page is read. Under 48 rem the links scroll sideways, and the bar
  brings the current one into view. The right edge
  fades so a clipped link reads as more to scroll rather than as broken, the
  links run to the screen edge with room to scroll clear of the fade, and where
  scroll timelines exist the left edge fades in once they have moved. Under 34 rem
  Contact is pinned at the right end as a light pill, so the way to get in touch
  is in sight on every screen of a long page.
- Content column: `--wide` (80 rem) with `--gutter` side padding; the top bar,
  hero and every section share one padding formula, so edges align.
- **Hero**: name, role, the promise, one line of scope, one main button (email),
  two quiet ones (résumé, LinkedIn) and the four headline figures on the left
  (6 fr); the drawing and its legend on the right (7 fr). All of it fits above
  the fold at 1440×900 and at 1280×800. Single column under 60 rem, with the
  figures before the drawing so they stay on the first phone screen.
- **Legend**: one line per key (iso tile and layer name). Each key's detail is a
  caption; with script the captions share one slot and show for the key being
  pointed at, focused or pinned, and without script they read as a plain list.
  Under 60 rem the slot stands above the keys, where it is never below the window
  when a key is tapped.
- **Expertise** replaces the About band; that band's facts moved into the hero and
  these cards. Seven areas, each one name, one promise, its proof as chips, and
  one link to the part of the page that carries it. Results come first in the
  chips, certificates and tools last. Every chip is a fact the page already
  states elsewhere or that the owner gave for it. Rows of 2, 3 and 2; the two
  areas that cross every layer (Reliability, Leadership) have no hue. The link's
  hit area is the whole card, and its focus ring is drawn around the card.
- **Selected work** has two sizes. The two case studies are large panels
  of equal height, each opening on a full-width drawing. The cost panel lists its eight levers in two columns
  rather than behind Read more: they are the substance of that story, and they
  fill the height the telemetry panel's outcome and closing line take (that
  closing line sits on the panel's bottom edge). The other seven are an index:
  three columns whose rows line up through `subgrid` (drawing, tag, title,
  outcome, one or two sentences, tools, Read more), each opening on its
  drawing; the untinted "Whole platform" item spans the full row with its
  drawing in the third column. The outcome is each item's one
  headline; the theme title under the tag is a 15 px label in the secondary ink
  (it stays the `h3` for screen-reader navigation), because two stacked
  headings made the eye choose. The rest of each story sits in a native
  `<details>` "Read more", so nothing needs script.
- **How I work**: the first five practices are a real sequence, so they are drawn
  as a pipeline run: numbered stages on one violet rail (vertical under 68 rem),
  with 17 px body text. The six standing principles follow as an even 3 × 2 grid
  of lead phrase over line; on phones the lead phrase runs in.
- **Toolset**: eleven capability groups in CSS columns, ordered by layer, each a
  hairline-topped block with the iso tile beside its name (no side stripes, no
  card fill). Product marks are monochrome, `aria-hidden`, and always beside a
  text label; tools without an official mark are text only.
- **Experience**: a bar drawn to scale in months (Dec 2015 to Dec 2026) above the
  role list. The current role shows its six lines in full and points to Selected
  work for the detail; earlier roles lead with their first line and keep the
  rest behind Read more. From 75 rem the current role's lines run in two
  columns; so that the earlier roles do not leave the right third empty, their
  lead line widens to 76 ch and their Read-more detail opens into the same two
  columns. The current role's segment, the year ticks and every
  "11 years" go stale over time; README § Editing the content says what to bump.

The **iso tile** (a small rhombus clipped from the layer hue) is the drawing's
plate in miniature and is the page's only glyph. Figures sit on a 2 px rule in
their layer's hue.

## The drawing

`assets/diagram/build-diagram.py` is the source of truth; it writes static SVG
between `<!-- diagram:begin -->` and `<!-- diagram:end -->` in `index.html`. It
works in plan coordinates and projects them isometrically, so moving a plate or
a node is a one-number edit. Styling is all in `css/site.css` (`.pl-*`,
`.node--*`, `.sync`, `.signal`, `.dg-label`); every group carries its `l-*`
layer class, which is what the legend isolates, and a `part--*` class, which is
what moves when the layers part (§ Motion). A label is in the part of the plate it
names, so it travels with it.

Interaction: pointing at, focusing, or tapping a legend key dims every other
layer; clicking pins it (`aria-pressed`). With no script the legend is a plain
key, its hint stays hidden, and the drawing shows every layer. An inline script in
the head marks the page as scripted before first paint; when that happened later,
the captions collapsed on screen and the page jumped. It takes the mark away again
if `js/site.js` does not load or stops, and the page is then the scriptless one. It
also asks for both typefaces, or the first paint uses a system face and the text
moves when they arrive.

Labels inside the SVG are `aria-hidden`; the SVG has a `<title>` and `<desc>`,
and the legend carries the same facts as text. Under 34 rem the labels hide and
the drawing's empty margins are cropped so the stack gets the width.

## Story drawings

The owner asked for more diagrams, so the hero's language recurs in Selected
work: every story there opens on one isometric scene of that story (360 × 200),
drawn in the bright layer hues exactly as the hero is. Nine in all. The scene is
set straight into the glass, with the panel's colour light behind it and no tile
of its own. In the two case panels the drawing is capped at 14 rem tall, centred.

| Story | Scene |
| --- | --- |
| Cutting AWS spend (case) | a Spot pool for interruption-tolerant workloads, and the separate on-demand pool for persistent and stateful ones |
| Correlated telemetry (case) | eBPF under unchanged pods, signals rising to logs, metrics and traces, one thread joining them |
| Release pipeline | main → freeze → promote to the 16 services, with patch and rollback returning to the frozen release |
| Databases sized by measurement | 15 days of I/O under the break-even line, beside the 4 Aurora clusters on Standard storage |
| Edge protection | CloudFront → the AWS WAF wall, its rules reviewed one by one, filled (vetted) or outlined (do-not-enable) → the platform |
| Dashboards | the 3 rebuilt dashboards stacked, each an overview row above drill-down panels |
| Sync waves | identity and secrets climbing ordered waves to a workload that keeps running; the migration job beside it as a Sync hook |
| Capacity and disruption | a drain lifting one pod to another node's free slot, "one or two at a time" |
| Whole platform | an architecture diagram of the request path (four unnamed hops) beside a delivery page with its checklist |

Rules:
- Only what the card says. A number drawn is a number the card states (16
  services, 4 clusters, 15 days, 3 dashboards); bar heights, pod and node counts
  elsewhere are depiction, not data.
- Two or three short labels per scene, 15 px in the drawing's units (about
  12 px at a 320 px phone), in `--fg`, `--fg-2` or the layer hue, on a night
  outline, so the pairs from § Contrast hold over the colour light.
- The layer hue is the card's `data-layer`; a second hue appears only for a second layer (the Aurora clusters
  and the platform nodes are cloud blue).
- Static. Only the hero's drawing moves.
- Each SVG is `role="img"` with an `aria-label` sentence; its labels are not
  read separately. The card's text carries every fact.
- `assets/diagram/build-diagram.py` writes each scene between
  `<!-- vg:NAME:begin -->` and `<!-- vg:NAME:end -->`; the figure, its
  `aria-label` and the styles (`.vg`, `.vg-*`) are hand-written.

## Résumé sheet

`resume.html` is the page's facts on two A4 pages, printed to PDF (see README
§ Résumé). It takes the system's static parts only: ink on the white of the
sheet, both typefaces, figures on a rule in their layer's hue, and the iso tile
as the bullet. Lines of the current role open with their layer's word, so the hue
is never the only key; lines of earlier roles carry a neutral tile.

- It is a light surface and uses `--ink`, `--ink-2`, `--paper-line` and the deep
  hue set directly. Keep those tokens even if `index.html` stops using them.
- On white the lowest pair is `--sec-d`, 5.46:1; `--ink-2` is 7.85:1.

## Motion

On load, one orchestrated moment: the stack assembles bottom-up (plates, then
nodes one by one, then telemetry), traffic runs through it for about four seconds
(the sync arrow flows in, telemetry flows up) and stops, and the four headline
figures count up once. After that, motion only answers a person.

| When | What moves |
| --- | --- |
| The page scrolls | the progress line; the top bar becomes a pill and marks the section being read; the drawing's layers part over 360 px, while the hero holds its place, or on a phone as the drawing crosses the window; the How I work rail fills and lights its stages |
| A block comes into view | it arrives once, 26 px up; blocks that come into view together follow 80 ms apart |
| The pointer moves | the light on the grid; the drawing shifts a few pixels; the main button leans toward the pointer |
| The pointer is on a panel | light on its edge and surface, and on its neighbours' edges; it leans up to 6 degrees, or half of that over 420 px wide |
| A panel crosses the middle of a touch screen | its edge lights up in its hue, as it does near a pointer |
| A layer is isolated | delivery or telemetry traffic runs for as long as the layer is shown |

Rules:

- **Reduced motion gives a still, complete page.** Every animation sits inside
  `prefers-reduced-motion: no-preference`, and `js/site.js` checks the same
  setting live.
- **Nothing depends on script.** The finished state is the plain CSS. Script only
  hides a section that is still below the window, and the rail, the line and the
  bar have a finished look without scroll timelines.
- **The system pointer is never hidden**, and pointer effects run only with a
  mouse or a trackpad.
- **Move things with `transform`, `translate`, `scale` and `opacity`.** The light on
  the grid moves by transform for this reason; moving its mask or its gradient
  would repaint the window on every frame. Two small exceptions: the bar's one
  change to a pill, and the light inside the panels near the pointer.
- **Set a value that changes in every frame on the element it moves, never above
  it.** A custom property set on a panel or on a part of the drawing restyles
  everything inside. That is why a panel's light is an element of its own, which
  script adds, and why the drawing's parts get their `translate` directly.
- A count never changes the layout, and a screen reader gets the final number
  from the first moment. The availability counts from 99.00 %: a lower figure, even
  for a moment, would say something untrue.
- **Motion nobody sees is a fault.** A block arrives when it is on screen itself, not
  when its section starts, and the hero holds still while its layers part. The hold
  is for a window that shows the whole hero at once, 62rem wide and 48rem high.
  On a phone the drawing starts below the window, and the stack assembles when it is
  reached.
- A panel that is open is being read and does not lean, and the closed cards beside
  it keep their own height.

## Contrast

Every text pairing is 4.5:1 or more (WCAG 2.1 relative luminance). Flat pairs are
computed from the tokens:

| On the page | Ratio | On print and on the résumé sheet | Ratio |
| --- | --- | --- | --- |
| on-night / night | 14.56 | ink / paper | 15.07 |
| on-night-2 / night | 10.50 | ink-2 / paper | 7.25 |
| on-night / night-2 (toolset items) | 12.68 | base-d / paper | 5.76 |
| on-night-2 / night-2 | 9.14 | del-d / paper | 6.02 |
| on-night / night-line (pressed, past-role bars) | 9.21 | obs-d / paper | 5.56 |
| on-night-2 / night-line | 6.64 | sec-d / paper | 5.05 |
| night / on-night (main button) | 14.56 | cost-d / paper | 5.65 |
| night / base (current-role bar) | 5.72 | | |
| base, lowest of the hues / night-2 (drawing labels) | 4.98 | | |
| on-night / glass-solid (fallback panels) | 11.17 | | |
| on-night-2 / glass-solid | 8.06 | | |

Glass has no single background, so it is measured instead: the page is drawn
without its glyphs at 1440, 768 and 375 px, the pointer is put in five places on
and beside each item, and the worst pixel behind each line of text counts. The
top bar is read at about 100 scroll positions.

| Measured on the page | Lowest | Text |
| --- | --- | --- |
| Number tiles | 4.69 | secondary |
| Area cards | 6.89 | main |
| Work panels, closed | 5.18 | secondary |
| Work panels, details open | 5.02 | secondary |
| Quiet buttons | 7.61 | main |
| Layer keys | 6.94 | main |
| Hero text, section heads, layer caption | 4.83 | secondary |
| How I work, Credentials, Contact, footer | 4.83 | secondary |
| Experience | 4.97 | secondary |
| Toolset | 6.70 | main |
| Top bar, at the top of the page | 7.83 | secondary |
| Top bar, over the moving page | 6.64 | secondary |
| Labels of the hero drawing | 5.65 | hue on its night outline |
| Labels of the story drawings | 5.34 | hue on its night outline |

The focus ring needs 3:1. Amber is 5.07:1 at its lowest on glass and 3.90:1 at its
lowest on the open page.

Text contrast wins over a setting. Raise tint, colour light or the pointer light
only with these readings taken again.

## Verification

Checked in December 2026 with Playwright's Chromium, Firefox and WebKit at 320, 360,
375, 414, 768, 1024, 1440 and 1920 px:

- **Layout**: no element outside the viewport, no wrapped link, button or summary
  label (`Range.getClientRects()` over text nodes), no hidden text after a full
  scroll, clean console.
- **Fallbacks**: complete with script off, with the script file missing or
  stopping, with reduced motion, with reduced transparency, without
  `backdrop-filter`, without scroll timelines, in forced colours and in print.
  From `file://` it draws the same boxes and pixels as when served.
- **Keyboard**: every link, button, layer key and Read more is reached in order
  with a visible ring, and nothing takes focus off screen. Focus shows a key's
  caption; Enter and Space pin its layer or open the disclosure.
- **Large text**: with a default size of 20 or 24 px, nothing is cut off at 320 to
  500 px and the name stays in one piece.
- **Links**: a section link, clicked or tapped, lands with the title clear of the
  bar. A press must not move the bar's links: one that slides away before the
  release gets no click.
- **The hero** fits above the fold at 1440×900 and 1280×800 and in every window in
  which it holds.

Headless Firefox and WebKit do not paint `backdrop-filter`, so check the look of the
glass in a real window of each. WebKit's tab order is not checked.

`html` and `body` clip horizontal overflow, so `scrollWidth` can no longer
reveal it: check each element's box against the viewport instead.

### Hallmark gates

The page carries a Hallmark stamp at the top of `css/site.css`. The full audit and
the 58-gate slop test were run in September 2026, on the page of that month, and
have not been run on the glass. One of its gates no longer holds on purpose: no
colour gradients (§ Rules reopened). The ones most likely to be broken by a later
edit: no side-stripe borders, `:active` on every control, hero padding heavier at
the bottom than the top, no motion that runs longer than five seconds without a
person asking for it, spacing only from the `--space-*` scale.
