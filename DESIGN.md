# Design notes

Built with the **hallmark** skill in its default build mode. This file records what
was chosen, why, and the gate results — so a future change can stay inside the
system instead of drifting out of it.

---

## The direction

An instrument panel, not a brochure. The page opens on a number, keeps every
claim next to the thing that produced it, and uses one signal colour the way a
dashboard does — sparingly, and only where something is being pointed at.

Everything on the page is drawn from the supplied résumé content and from a
follow-up interview. No metric, employer, date, client, or testimonial was
invented. Sections that would have needed content that does not exist
(projects, writing, talks, testimonials) are still absent rather than filled.

The page runs anonymously below the employer name: the work is described as
"the EKS cluster estate", never by internal service, cluster, or product name.
Cost is expressed only as the ~80 % reduction — no absolute figures.

## The second pass — content depth

The visual design was reviewed and signed off before this pass. It carries
forward unchanged; what follows is content, plus the one component the sign-off
explicitly reopened (see § The marks).

Three sections were added, built from vocabulary already on the page:

| Section | Component | Why it is not a repeat |
| --- | --- | --- |
| **Platform** | the `.stat` strip, one type tier down (`--text-2xl` flat vs Impact's 36–56 px clamp) | Impact is *outcomes*; Platform is the *estate those outcomes happened on*. Placing it directly under Impact makes it read as the qualifier it is. |
| **Case studies** | hairline-separated blocks, like every other list on the page | The two interiors differ on purpose: the first is a lever list, the second is a `Before / Problem / Approach` spec sheet. |
| **Practice** | the F3 spec rows | Deliberately four rows. Everything the résumé does not support — SLOs, error budgets, rotation shape, postmortem practice, RTO/RPO — is absent, and the section was left short rather than padded. |

The F3 spec sheet used to be the Stack section. Rather than retire it when Stack
became cards, it now carries the second case study and the Practice section — so
the vocabulary stays on the page instead of being replaced.

Two more items sit inside existing sections rather than getting their own:

- **The conviction line** closes the observability case study. One line, display
  face, no quotation marks and no accent bar. It sits there because that case is
  the argument it makes; as a free-floating banner it would be a slogan. There is
  exactly one on the page.
- **The field note** (the OpenTelemetry memory leak) is lifted out of the Wipro
  bullet list into a small panel. It stays a note, not a third case study — the
  debugging narrative behind it was never supplied, so none was written.

## The marks — a recorded override

The page shipped with **zero icons**, and that was a deliberate choice recorded
below under *Explicitly avoided*. **The captain has since overridden it for the
Stack section specifically**, asking for skill cards carrying marks for
Kubernetes, ArgoCD, GitHub Actions, Terraform, Crossplane and the rest. That is
an owner decision, not a drift, and it is scoped: hero, Platform, case studies,
Practice, timeline, credentials and contact remain icon-free.

The original brief also ruled out *generic icon tiles* and *cookie-cutter
3-column feature grids*. Both instructions are live, so:

- The card is a container for a **real grouped list** — the grouping is the
  information, the marks are labels inside it. It is not a logo wall.
- The grid is **2-up with two full-width rows**, never 3-column tiles, and cards
  size to content (`align-items: start`) rather than stretching into equal boxes.
- **Every mark sits beside a visible text label**, and is `aria-hidden="true"`.
  No technology is identified by a mark alone.
- **Monochrome only.** Marks render in `currentColor`, so a mark is never a
  colour the palette has not verified. No brand tint was taken: a wall of
  saturated logos would break the instrument-panel register and would have put
  gates 23 and 40–41 at risk for no gain in legibility.

Sourcing, in priority order: **Simple Icons** (CC0) where a mark exists; the
project's own official SVG otherwise; a plain monospace text label where neither
exists. Nothing was approximated or drawn by hand. Simple Icons no longer ships
Amazon or AWS marks, so **AWS, AWS EKS, AWS Security Hub, AWS Config, AWS WAF,
CloudFront and AWS Backup are text labels** — as are Loki, Tempo, Mimir,
Kustomize, Sealed Secrets, EBS CSI Driver and Groundcover. Crossplane and Velero
come from the **CNCF artwork** repository. The Linux mark was dropped on purpose:
Tux is a soft-shaded illustration among flat geometric glyphs, and at 4.3 KB it
was the single heaviest mark on the page for a chip that reads "Linux
administration" — a practice, not a product.

Marks are **inlined as an SVG sprite**, not linked. `currentColor` only resolves
for same-document SVG, and linking 22 files would have added 22 requests and put
the `file://` case at risk. `assets/logos/*.svg` are the committed sources;
`assets/logos/build-sprite.py` regenerates the sprite between the
`<!-- sprite:begin -->` markers in `index.html`.

## The picks

| Axis | Choice | Why |
| --- | --- | --- |
| Genre | **modern-minimal** | The brief fires the infra / platform / dev-tool signals. |
| Macrostructure | **04 · Stat-Led** | There is one defensible headline number (99.99 %), and the rest of the page qualifies it. Data is the narrative. |
| Theme route | **custom (tuned)** | The brief delegated the theme explicitly and described a multi-attribute feel no catalog theme carries. Vibe: *instrument panel, warm slate, precise, unadorned*. |
| Nav | **N8 · Terminal command** | `~$ narender --impact --stack …`. A shell prompt is native vocabulary for this person, not set decoration — the N8 anti-pattern is a CLI nav on a non-developer site. Flags are real in-page anchors. |
| Footer | **Ft4 · Dense colophon** | Closes the page with a log line. A four-column sitemap footer would be inventing a site that does not exist. |
| Hero | **H4 stat-led** — number = monospace, qualifier = below, secondary stats = none |
| Impact | **T4 numbered stat strip** — 3-up (the fourth number is the hero figure, not repeated) |
| Platform | **T4 again, one tier down** — 3-up scale readout qualifying Impact |
| Case studies | **hairline blocks** — lever list · spec sheet; no card, no rail |
| Practice | **F3 spec rows** — 4 rows, résumé-verifiable only |
| Stack | **grouped capability cards** — 2-up + 2 full-width rows, marks as labels |
| Work | **F4 step sequence** — date-anchored rather than ordinal, vertical, rail connector |
| Enrichment | **product marks, Stack section only** — recorded captain override; monochrome, `currentColor`, inline sprite |

### The signature

One element carries the page's identity: the **command-line nav**. It is the
subject's own vernacular, its flags are real anchors rather than costume, and it
is a single line of type. Everything around it is deliberately quiet — that is
where the boldness is spent, and it is not spent twice.

Two accessories were taken off during the final pass: an accent status dot beside
the location line (decorated nothing), and the accent colour on the current
role's dates (the rail tick already marks it, and the word "Present" already
says it).

### Explicitly avoided

Gradient hero blobs · purple-to-blue gradients · stock "rocket ship" iconography ·
three-column icon-tile feature grids · generic SaaS/startup chrome. There are
**zero** emoji on the page, and outside the Stack cards **zero** icons;
hierarchy is carried by type, rule weight, and space.

*(The Stack cards are the one exception, added on the captain's explicit
instruction — see § The marks. Everywhere else the no-icons rule still holds.)*

## The palette

OKLCH, anchor hue ~75–82° (instrument amber). Every neutral is tinted toward the
anchor — warm slate, never flat grey. One accent, used as a signal only.

| Token | OKLCH | Role |
| --- | --- | --- |
| `--color-paper` | `oklch(15% 0.010 75)` | page |
| `--color-paper-2` / `-3` | `18.5%` / `22.2%` | raised surfaces, tool chips |
| `--color-ink` | `oklch(93% 0.008 78)` | display + primary text |
| `--color-ink-2` | `oklch(86% 0.009 78)` | body prose |
| `--color-muted` | `oklch(78% 0.011 78)` | secondary + meta text |
| `--color-neutral` | `oklch(63% 0.012 78)` | **non-text only** — ticks, marks, disabled |
| `--color-rule` / `-2` / `-strong` | `30%` / `25%` / `50%` | hairlines, control borders |
| `--color-accent` | `oklch(80% 0.145 78)` | the one signal colour |
| `--color-focus` | `oklch(84% 0.150 80)` | focus ring only |

Measured accent footprint: **0.15 – 1.32 %** of the first viewport (gate 23 caps
it at 5 %).

The page ships **dark only** — a deliberate commitment, not an omission. A
terminal-and-dashboard register is not a light-mode idea, and one theme that is
verified everywhere beats two that are each verified half as well.

## Type

Two families, both self-hosted, latin subset, variable weight axis.

- **Display — JetBrains Mono.** Headings, figures, labels, technology names. Mono
  *is* the display voice here; the brief asked for monospace accents with intent.
- **Body — Geist.** Prose and UI.

Fonts are embedded as `data:` URIs in `css/fonts.css`. Chrome blocks cross-origin
font fetches from `file://`, so linking the files would drop the page to fallback
faces and print CORS errors when opened straight off disk. The `.woff2` sources
stay in `assets/fonts/` (see README § Fonts for how to regenerate).

## Motion

Three primitives, the cap:

1. **Number reveal** — hero and impact figures count up once on viewport entry.
2. **CTA hover lift** — 1.5 px, fine pointers only.
3. **Caret blink** — inside the typed nav command, where a caret means "you'd
   type next". It is the only blinking element on the page.

All three are cut by `prefers-reduced-motion: reduce`; the counters render their
final values from the HTML, so the page is complete with JavaScript disabled.

---

## Gate results — hallmark slop test, 58 / 58 pass

Re-run in full after the content pass. Measured against the **rendered** page
served over HTTP at **320 / 360 / 375 / 414 / 768 / 1024 / 1440 / 1920 px**, using
CDP `Emulation.setDeviceMetricsOverride` — Chrome's headless window clamps at
500 px, so a window resize silently reports 500 for every narrow width and the
four phone widths go unchecked. Nothing was skipped and no gate was weakened.

Contrast is computed by resolving every colour through a 1 × 1 canvas. Chrome
returns `oklch(...)` verbatim as the computed value, so an `rgb()` regex returns
null and the whole check passes vacuously.

**Pre-emit self-critique:** P5 H5 E5 S5 R4 V5 *(Restraint still 4: the terminal
motif appears at both the nav and the colophon, and the nav now carries eight
flags. Coherent, but it is where the page spends most.)*

| Gates | Result | Evidence |
| --- | --- | --- |
| 1–7 Visual | pass | Display face is JetBrains Mono; zero gradients; no icon-tile grid (Stack is 2-up grouped lists, see below); no card inside a card — `.role` is a rail, not a card, so the field note nests in nothing; no side-stripe; no pure `#000`/`#fff`. |
| 8–9 Structural | pass | Stat-Led → scale readout → case studies → practice → cards → timeline → credentials → colophon. Not the Hero→3-features→CTA template. Six distinct section paddings; every section head carries a hairline and one accent tick. |
| 10–19 Microinteractions | pass | Unchanged — no new motion was added. No `transition: all`, no uniform hover-scale, no overshoot easings, no layout-property animation. Focus rings never transition. |
| 20–21 Variety | pass | Stamp refreshed at the top of `site.css`; not a Specimen fall-through. |
| 22–27 Implementation | pass | Every neutral ≥ 0.008 chroma. **Accent 0.99 % of the 1280 × 800 fold** (cap 5 %). Every padding/margin/gap is a `--space-*` token — the only non-token is `env(safe-area-inset-*)`. **Zero prose containers over 75 ch** at any of the eight widths. Every animation has a reduced-motion path. |
| 28–31 Enrichment | **28, 29, 31 pass · 30 = recorded override** | No video, no abstract background, no Lottie, no emoji. Gate 30 is deliberately outside its default: the Stack cards carry product marks on the captain's explicit instruction. It is **not** the tell the gate targets — no two icon libraries are mixed (Simple Icons, plus each project's own official SVG where Simple Icons has none), no emoji is used as an icon, and no mark is decorative filler. Reasoning and scope in § The marks. |
| 32–33 Diversification | pass | Second hallmark run in this repo; `.hallmark/log.json` carries both entries. **All 22 marks and every decorative span carry `aria-hidden="true"`** — verified by grep: zero `<svg>` without it. |
| 34–36 Layout safety | pass | `overflow-x: clip` on both `html` and `body`. **`scrollWidth − clientWidth = 0` at all eight widths** — measured, not eyeballed. Underlines 1 px at 2 px offset. `.tool` is `align-items: center` so a mark and its label share one row. |
| 37–38a Typography | pass | **Exactly two families** computed over rendered text nodes at all eight widths: JetBrains Mono, Geist. *(Walking `querySelectorAll('*')` instead reports a phantom third — `<html>`/`<head>`/`<title>` have no `font-family` and compute to Times. Scope the probe to rendered body text.)* Zero italic headings. |
| 39 Input states | pass | The page has no form fields. |
| 40–41 Contrast | pass | **Zero failures** across every text-node/background pair at all eight widths, WCAG 2.1 *and* APCA (0.98G-4g). Includes the new surfaces: `.skill__group` and `.tool--note` on `--color-paper-2`, chips on `--color-paper-3`. **All 22 marks pass the 3 : 1 / Lc 45 icon threshold** — they inherit `currentColor`, so they are exactly as legible as the label beside them. |
| 42–45 Nav/footer/hero | pass | N8 nav and Ft4 footer. Hero bottom padding 96 px vs 64 px top = **1.5×**. At 1280 × 800 name (180 px), figure (431 px), lede (464 px) and primary CTA (630 px) all sit above the 800 px fold. No unmotivated decoration — the conviction line sits inside the case it argues, not floating. |
| 46 Honest copy | pass | Every claim traced fragment by fragment against the brief. Numbers: 99.99 %, 80 %, multi-AZ, 12+, ~200, ~2 TB, ~20, 14+, CKA, CKS, 2015, five date ranges. Cost appears **only** as ~80 % — no absolute figures. No RTO/RPO. No SLO/error-budget/rotation/postmortem claims. The one debugging item stays a field note with no invented narrative. *(See the traceability note below.)* |
| 47 Re-drawn chrome | pass | The terminal nav is a typographic prompt line — no window frame, no title bar, no traffic-light dots. Marks are brand glyphs, not redrawn UI. |
| 48 Token discipline | pass | No hex, `oklch()`, `rgb()` or `hsl()` literal in `site.css` outside the stamp comment; every `font-family` resolves through `var(--font-*)`. Marks use `currentColor`, so they introduce no colour value at all. |
| 49 Clickable text | pass | **Zero affordances wrap to two lines** at any of the eight widths, measured on `Range.getClientRects()` over visible text nodes — box height would falsely flag a 44 px touch target as two lines. |
| 50–57 Mobile | pass | **50:** every grid track holding a mark is `minmax(0, 1fr)`; `.skills`, `.stats`, `.spec__row`, `.role` all verified. Marks are `em`-sized inline SVG with `flex: none`, so they carry no intrinsic pixel width to overflow from. **51:** display heads keep `overflow-wrap: anywhere; min-width: 0`. **52:** section heads are single-column at every width. **53:** no radio tabs. **54:** no eyebrows — the case org line sits *under* its title, as the timeline does. **55:** no all-caps display heads. **56:** exactly one sticky element (`header.nav`, and only at ≥ 48 rem); `scroll-padding` 72 px clears its 49 px single row. **57:** no study ran. |

### Also verified beyond the gates

- Browser console: **0 errors, 0 warnings, 0 failed requests** — over HTTP *and*
  from `file://`.
- **`file://` parity:** all 22 marks draw, JetBrains Mono resolves from the
  embedded `data:` URI, zero horizontal overflow, counters land on their final
  values. Same-document `<use>` and `currentColor` are what make this work.
- Keyboard: all 18 tab stops take a visible 2 px `:focus-visible` ring —
  asserted by focusing each in turn and reading `outlineWidth`.
- Count-up: figures settle on 99.99 / 80 / 12 / 200 / 2 / 20. Screenshots were
  taken after a 2 s wait; captured immediately, they catch the counters
  mid-flight and show wrong numbers.
- Landmarks: one `main`, one `header`, one `footer`, one labelled `nav`.
  Headings `h1 → h2 (×8) → h3 (×17) → h4 (×1)`, no skipped levels.
- Weight: **184 KiB on the critical path, 95 KiB gzipped.** 87 KiB of that is the
  two embedded typefaces and 33 KiB (13.7 KiB gzipped) is the mark sprite.
  401 KiB for the whole repo including the OG image and the `.svg` mark sources.

### Traceability note

One number predates this pass and could not be re-verified against the brief that
commissioned it: **"12+ internal clients onboarded to platform"** in Impact. It
came from the original résumé in the first build, was gate-46 verified then, and
is distinct from the "14+ clients" in the Wipro role. It was left in place rather
than silently deleted — but it is the one figure to check against the résumé
before publishing.
