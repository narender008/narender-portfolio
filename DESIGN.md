# Design notes

Built with the **hallmark** skill in its default build mode. This file records what
was chosen, why, and the gate results — so a future change can stay inside the
system instead of drifting out of it.

---

## The direction

An instrument panel, not a brochure. The page opens on a number, keeps every
claim next to the thing that produced it, and uses one signal colour the way a
dashboard does — sparingly, and only where something is being pointed at.

Everything on the page is drawn from the supplied résumé content. No metric,
employer, date, client, or testimonial was invented. Sections that would have
needed content that does not exist (logo wall, case studies, testimonials) were
dropped rather than filled.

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
| Stack | **F3 tabular spec sheet** — 2 columns, hairline per row |
| Work | **F4 step sequence** — date-anchored rather than ordinal, vertical, rail connector |
| Enrichment | **none** — typography only |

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
**zero** icons and **zero** emoji on the page; hierarchy is carried by type,
rule weight, and space.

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

Run against the rendered page in headless Chrome at 320 / 375 / 414 / 768 / 1024 /
1440 / 1920 px. Nothing was skipped and no gate was weakened.

**Pre-emit self-critique:** P5 H5 E5 S5 R4 V5 *(Restraint held at 4: the terminal
motif appears at both the nav and the colophon — coherent, but it is the one place
the page spends more than the minimum.)*

| Gates | Result | Evidence |
| --- | --- | --- |
| 1–7 Visual | pass | Display face is JetBrains Mono; zero gradients; no icon-tile grid; no nested cards; no side-stripe; hero is left-biased and content-height; no pure `#000`/`#fff` (every token carries chroma). |
| 8–9 Structural | pass | Stat-Led → spec sheet → timeline → credentials → colophon; not the Hero→3-features→CTA template. Sections carry hairlines, accent ticks, and deliberately uneven padding. |
| 10–19 Microinteractions | pass | No `transition: all`, no uniform hover-scale, no overshoot easings, no layout-property animation. Focus rings never transition. No toasts, tooltips, or carousels. Real name, no startup clichés. |
| 20–21 Variety | pass | Stamp present at the top of `site.css`; not a Specimen fall-through. |
| 22–27 Implementation | pass | Every neutral ≥ 0.008 chroma. Accent ≤ 1.32 % of fold. Spacing on the 4 pt scale. Measures 45–75 ch (verified: 40–68 rendered chars/line). Buttons ship default + hover + focus-visible + active + disabled. Every animation has a reduced-motion path. |
| 28–31 Enrichment | pass | No video, no abstract background, no icon libraries, no emoji, no Lottie. |
| 32–33 Diversification | pass | First hallmark run in this repo (`.hallmark/log.json` created). Every decorative span carries `aria-hidden="true"`. |
| 34–36 Layout safety | pass | `overflow-x: clip` on both `html` and `body`; **no horizontal scroll at any of the seven widths**. Underlines 1 px at 2 px offset. Interactive rows explicitly centred. |
| 37–38a Typography | pass | Exactly two font families computed on the rendered page. No outlier face. **Zero italic headings.** |
| 39 Input states | pass | The page has no form fields. |
| 40–41 Contrast | pass | **Zero failures** across every text-node/background pair at four viewports, checked against WCAG 2.1 *and* APCA (0.98G-4g). Body text Lc 63–92 (floor 60); focus ring 11.81 : 1 vs paper (floor 3). Button label vs accent fill: 10.2 : 1. |
| 42–45 Nav/footer/hero | pass | N8 nav and Ft4 footer, neither an AI fingerprint. Hero bottom padding is 1.5× the top. At 1280 × 800 the name, figure, lede, and primary CTA all sit above the fold (CTA bottom at 604 px of 800). No unmotivated decoration. |
| 46 Honest copy | pass | Every number on the page traces to the supplied content: 99.99 %, 80 %, multi-AZ, 12+, 14+ clients, CKA, CKS, 2015, and the five date ranges. The hero figure is paired with a worded headline, never standing alone. |
| 47 Re-drawn chrome | pass | The terminal nav is a typographic prompt line — no window frame, no title bar, no traffic-light dots. |
| 48 Token discipline | pass | No hex, `oklch()`, `rgb()`, or `hsl()` literal anywhere in `site.css`; every `font-family` resolves through `var(--font-*)`. |
| 49 Clickable text | pass | Zero affordances wrap to two lines at any of the seven widths (measured on text-range rects, not box height). |
| 50–57 Mobile | pass | No images, so no `1fr` image tracks. Display headers carry `overflow-wrap: anywhere; min-width: 0`. Section heads are single-column at every width. No radio tabs. No eyebrows at all — so no tag-left/header-right head. No all-caps display heads. One sticky element. No study ran. |

### Also verified beyond the gates

- Browser console: **0 errors, 0 warnings, 0 failed requests** — loaded from `file://`.
- Keyboard: all 16 tab stops take a visible 2 px `:focus-visible` ring; order is
  skip-link → nav → hero CTAs → contact → colophon.
- `prefers-reduced-motion: reduce`: caret animation `none`, transitions ~0 s,
  figures render 99.99 / 80 / 12 with no count-up.
- Landmarks: one `main`, one `header`, one `footer`, one labelled `nav`.
  Heading order `h1 → h2 → h3` with no skipped levels.
- Weight: 131 KiB on the critical path (HTML + CSS + JS, 87 KiB of it the two
  embedded typefaces); 277 KiB for the whole repo including the OG image.
