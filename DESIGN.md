# Design notes

This records the visual system, the reasoning behind it, and how it was checked,
so a later change can stay inside the system instead of drifting out of it.

The page was rebuilt in September 2026 in the "systems-visual" direction. The
earlier terminal/instrument-panel design (amber on warm slate, JetBrains Mono and
Geist) was retired by the captain and none of its rules carry over.

---

## The idea

Show the infrastructure instead of describing it. The hero is an exploded
isometric drawing of the platform the page is about, and every other section
reuses the drawing's five layers as its colour key:

| Layer | Hue on night | Hue on paper | In the drawing |
| --- | --- | --- | --- |
| Cloud & Kubernetes | `--base` | `--base-d` | AWS plate split into availability zones, the Aurora data layer, the EKS cluster plate, on-demand nodes |
| GitOps delivery | `--del` | `--del-d` | the Git block and the ArgoCD sync arrow into the cluster |
| Observability | `--obs` | `--obs-d` | telemetry rising off the nodes to a plate carrying metrics, logs and traces |
| Security | `--sec` | `--sec-d` | the dashed perimeter and shield around the cluster plane |
| Cost | `--cost` | `--cost-d` | the Spot nodes, and the Aurora layer that was sized by measurement |

**A hue always means its layer.** It keys legend entries, Selected-work tags,
figure rules, tool groups and the How-I-work pipeline (delivery violet, because
it is the path of a change). It is never decoration, and nothing that is not
about a layer takes one. The one exception is amber (`--cost`) doubling as the
focus ring and link accent on night, where it has the best contrast.

## Palette

Two surfaces and five hues. No gradients, no shadows, no glass.

- **Night** `#121d45` - a deep cobalt, not a tinted black. Hero, How I work,
  contact and footer.
- **Paper** `#f3f6fc` / `#e6ecf8` - a cool paper that shares night's hue.
  About band, Selected work, Toolset, Experience, Credentials.
- **Ink** is night itself, so text on paper and the dark sections are one colour.
- Five layer hues, each in two strengths: a bright set for night and a deep set
  that carries text on paper.

Sections alternate night and paper so the page reads as a stack of plates too:
hero (night), About (paper-2), Selected work (paper, with night drawing tiles),
How I work (night), Toolset (paper), Experience (night), Credentials (paper),
Contact (night). Experience was paper-2 until the captain opened background
colours for the ship pass; three light bands in a row (Toolset, Experience,
Credentials) had flattened the lower half of the page, so it moved to night.
Its colours are surface variables (`--line`, `--fg`, `--l-base`, `--bg`), so
it could move back without new pairings.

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

- **Top bar**: under 42 rem the section links scroll sideways. The right edge
  fades so a clipped link reads as more to scroll rather than as broken, the
  links run to the screen edge with room to scroll clear of the fade, and where
  scroll timelines exist the left edge fades in once they have moved.
- Content column: `--wide` (80 rem) with `--gutter` side padding; the top bar,
  hero and every section share one padding formula, so edges align.
- **Hero**: name, role, a two-line intro, the three ways to reach Narender
  (résumé, email, LinkedIn) and the four headline figures on the left (6 fr); the
  drawing on the right (7 fr); the legend full width below. All of it fits
  above the fold at 1440×900 and at 1280×800. Single column under 60 rem, with
  the figures before the drawing so they stay on the first phone screen.
- **Legend**: one line per key (iso tile and layer name). Each key's detail is a
  caption; with script the captions share one slot and show for the key being
  pointed at, focused or pinned, and without script they read as a plain list.
- **About band**: the rest of the introduction beside the three figures that
  describe the practice rather than the platform (multi-AZ, 12+, ~20).
- **Selected work** has two sizes. The two case studies are large panels
  (paper-2, a 4 px rule in the layer hue) of equal height, each opening on a
  full-width drawing. The cost panel lists its eight levers in two columns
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
- **Experience**: a bar drawn to scale in months (Dec 2015 to Sep 2026) above the
  role list. The current role shows its six lines in full and points to Selected
  work for the detail; earlier roles lead with their first line and keep the
  rest behind Read more. From 75 rem the current role's lines run in two
  columns; so that the earlier roles do not leave the right third empty, their
  lead line widens to 76 ch and their Read-more detail opens into the same two
  columns. The current role's segment width goes stale over time;
  a `ponytail:` comment in `index.html` says where to bump it.

The **iso tile** (a small rhombus clipped from the layer hue) is the drawing's
plate in miniature and is the page's only glyph. Figures sit on a 2 px rule in
their layer's hue.

## The drawing

`assets/diagram/build-diagram.py` is the source of truth; it writes static SVG
between `<!-- diagram:begin -->` and `<!-- diagram:end -->` in `index.html`. It
works in plan coordinates and projects them isometrically, so moving a plate or
a node is a one-number edit. Styling is all in `css/site.css` (`.pl-*`,
`.node--*`, `.sync`, `.signal`, `.dg-label`); every group carries its `l-*`
layer class, which is what the legend isolates.

Interaction: pointing at, focusing, or tapping a legend key dims every other
layer; clicking pins it (`aria-pressed`). With no script the legend is a plain
key, its hint stays hidden, and the drawing shows every layer.

Labels inside the SVG are `aria-hidden`; the SVG has a `<title>` and `<desc>`,
and the legend carries the same facts as text. Under 34 rem the labels hide and
the drawing's empty margins are cropped so the stack gets the width.

## Story drawings

The captain asked for more diagrams, so the hero's language recurs in Selected
work: every story there opens on a night tile (360 × 200, the hero's drafting
grid at a finer pitch) holding one isometric scene of that story, drawn in the
bright layer hues exactly as the hero is. Nine in all. In the two case panels
the tile runs edge to edge and the drawing is capped at 14 rem tall, centred.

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
| Whole platform | an architecture diagram of the request path (CloudFront to Traefik ingress, four hops) beside a delivery page with its checklist |

Rules:
- Only what the card says. A number drawn is a number the card states (16
  services, 4 clusters, 15 days, 3 dashboards); bar heights, pod and node counts
  elsewhere are depiction, not data.
- Two or three short labels per scene, 15 px in the drawing's units (about
  12 px at a 320 px phone), in `--fg`, `--fg-2` or the layer hue on night, all
  pairs from § Contrast.
- The layer hue is the card's `data-layer`, re-resolved on the tile's night
  surface; a second hue appears only for a second layer (the Aurora clusters
  and the platform nodes are cloud blue).
- Static. The hero keeps the page's one orchestrated motion.
- Each SVG is `role="img"` with an `aria-label` sentence; its labels are not
  read separately. The card's text carries every fact.
- `assets/diagram/build-diagram.py` writes each scene between
  `<!-- vg:NAME:begin -->` and `<!-- vg:NAME:end -->`; the figure, its
  `aria-label` and the tile styles (`.vg`, `.vg-*`) are hand-written.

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

One orchestrated moment: on load the stack assembles bottom-up (plates, then
nodes one by one, then telemetry), and traffic runs through it for about four
seconds (the sync arrow flows in, telemetry flows up), then stops. Isolating the
delivery or observability layer runs its traffic again for as long as that
layer is shown, so continuous motion only ever answers a person's action.
All of it sits inside `prefers-reduced-motion: no-preference`; with reduced
motion the drawing is static and complete.

## Contrast

Every text pairing was computed from the tokens (WCAG 2.1 relative luminance).
Lowest body-text pairing: `--sec-d` on `--paper-2`, 4.61:1.

| Pair | Ratio | Pair | Ratio |
| --- | --- | --- | --- |
| on-night / night | 14.56 | ink / paper | 15.07 |
| on-night-2 / night | 9.30 | ink-2 / paper | 7.25 |
| on-night-2 / night-2 | 8.10 | ink-2 / paper-2 | 6.63 |
| base / night | 5.72 | base-d / paper | 5.76 |
| del / night | 6.76 | del-d / paper | 6.02 |
| obs / night | 9.49 | obs-d / paper | 5.56 |
| sec / night | 6.81 | sec-d / paper | 5.05 |
| cost / night | 9.49 | cost-d / paper | 5.65 |
| night / on-night (button) | 14.56 | night / base (current-role bar) | 5.72 |
| night / on-night-2 (button pressed) | 9.30 | base-d / paper-2 | 5.26 |
| on-night / night-line (control pressed, past-role bars) | 9.21 | del-d / paper-2 | 5.49 |
| on-night / night-2 (key pinned) | 12.68 | obs-d / paper-2 | 5.07 |
| ink / paper-2 | 13.76 | cost-d / paper-2 | 5.16 |

Focus rings: amber on night 9.49:1, `--base-d` on paper 5.76:1.

Story-drawing labels sit on the night tile; checked also against `--night-2`
(the grid lines and plates they may cross), the lowest is base / night-2, 4.98:1.

## Verification

Checked with `chrome-devtools-axi` (CDP viewport emulation, since headless Chrome
clamps windows at 500 px) at 320, 360, 375, 390, 414, 768, 1024, 1280, 1440 and
1920 px: no element outside the viewport, no wrapped link, button or summary
label (checked with `Range.getClientRects()` over text nodes), no control under
24 px tall, both families loaded, clean console. Keyboard: the skip link, nav,
buttons, all five legend keys and every Read more are reachable in order with a
visible ring; focus shows a key's caption and Enter pins its layer or opens the
disclosure. Also opened from `file://`. The phone page (390 px) is 14,000 px
tall.

`html` and `body` clip horizontal overflow, so `scrollWidth` can no longer
reveal it: check each element's box against the viewport instead.

### Hallmark gates

The page carries a Hallmark stamp at the top of `css/site.css`. The full audit
and the 58-gate slop test were run in September 2026 and all gates pass. The
ones most likely to be broken by a later edit: no
side-stripe borders, no colour gradients, `:active` on every control, hero padding
heavier at the bottom than the top, no motion that runs longer than five seconds
without a person asking for it, spacing only from the `--space-*` scale.

### Traceability note

One number predates the first content pass and could not be re-verified against
the brief that commissioned it: **"12+ internal clients onboarded to platform"**
in the About band. It came from the original résumé, and is distinct from the "14+
clients" in the Wipro role. It is the one figure to check against the résumé
before publishing.
