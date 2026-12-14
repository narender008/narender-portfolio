# Design notes

This records the visual system, the reasoning behind it, and how it was checked,
so a later change can stay inside the system instead of drifting out of it.

The page was rebuilt in September 2026 in the "systems-visual" direction. The
earlier terminal/instrument-panel design (amber on warm slate, JetBrains Mono and
Geist) was retired by the owner and none of its rules carry over. In December
2026 the page was rebuilt on the same system with glass, motion and an Expertise
section; § Rules reopened says which September rules that changed, and why. A
quality pass later that month went through the rebuilt page and the résumé with
outside critique; § The December quality pass lists what it changed.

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

## The December quality pass

The rebuilt page was read as a stranger would read it: on a phone, on a wide
screen, as a hiring manager with thirty seconds, and beside well-regarded
portfolio pages. These choices came out of that and replace what the rebuild
first did.

| First build | Now | Why |
| --- | --- | --- |
| 7 rem above and below every section | 4.5 rem (3 rem and 2 rem on a phone) | The page was a third longer than its content needed, and the gaps read as empty screens |
| One blue light behind all four number tiles | One light per tile, in the hue of its figure's layer | The spend and telemetry figures sat on blue, which broke "a hue always means its layer" |
| Availability for work was said only in Contact | A status line in the top bar on a wide window, and above the name on a narrow one | A reader should not have to reach the last section to learn the owner can be hired |
| Area chips all looked alike | The first chip of each area is its result, with a hue edge and a hue wash | The proof was hidden among tools and certificates |
| The last Expertise row was 7 and 5 columns | 6 and 6 | The uneven pair looked like an accident beside the even rows |
| The tools line was a row of every work card | It is the last line inside Read more | Seven lines of tool names made the phone page long and pushed the outcome down |
| "Whole platform" was one column of text with a small drawing | Text and drawing side by side, each half the row | The full-width card had a line length nobody could read |
| The current role showed six lines | Two lines, the rest behind Read more, as the earlier roles do | The six lines repeated Selected work, which sits just above |
| Standing practices in a 3 × 2 grid | Ruled rows, lead phrase beside its line | The grid's short columns ended at six different heights |
| Contact was a button, two links and a list of the same addresses | Four buttons of one size under a title at the size of the name | The page ended quietly, and said each address twice |
| Certificates were plain text | The two Kubernetes certificates carry the rule of their layer | CKA and CKS are proof of two layers and deserve the key |
| Hover styles on every device | Only where a pointer can hover | A tapped link on a phone stayed lit after the tap |
| Every block faded up as it came into view | Only the glass panels arrive | A reader never saw text arrive, and a link down the page crossed empty screens before its target faded in |
| After assembling, dashes crept along the drawing for four seconds | One change ships: a packet, five pulses, and the telemetry line draws | The creep could not be seen |
| The hero held for 360 px of even parting | 200 px, most of it at once | The first turn of the wheel moved the layers by 11 px, and the page looked stuck |
| A panel snapped to its lean and stayed leaned | It eases in, and lies flat when the pointer stops | The snap was abrupt, and text on a leaning panel is soft |
| A figure's words came before its number in the document, and "~" alone marked an estimate | The number is the term and comes first; a hidden "about" stands in for "~", which is kept from screen readers | A screen reader said "of telemetry ingested per day, 2 TB", and an estimate became an exact claim |
| A layer's caption left with the pointer | It stays while the pointer is anywhere on the legend, and Escape puts it away | The caption could not be reached to be read or enlarged (WCAG 1.4.13) |
| Each role's dates and employer came before its title in the document | The title is first; grid areas keep the dates beside or above it | A reader who jumps from heading to heading missed the dates and the employer |
| The current section's link had only a darker fill | The fill and an underline | The fill is 1.58:1 against the bar, under the 3:1 a state needs |
| An area card's link ended at the card's edge | It reaches 8 px past the edge | The lean moves the edge, and a pointer just inside it fell off the link |
| The h2 size had a `vw` lower end | A `vw` cap outside the clamp | With large text set on a phone the middle term won, and "Credentials" broke in two |
| Under 34 rem Contact was pinned over the scrolling links; from 34 to 48 rem it scrolled out of sight with them | Under 48 rem six links scroll in a strip of their own and Contact stays beside it as a light pill | A link half under the pinned one was a target under 24 px wide in 23 of 144 readings (WCAG 2.5.8), and on a phone held sideways the way to get in touch was off screen |
| The Reliability card linked to the current role | It links to the on-call and recovery rows of How I work, and the Leadership card links to the current role | The current role now shows two lines, about scope and the team; the availability lines are behind Read more, so the link landed on no proof |
| Under 68 rem the seventh area card stood beside an empty half row | It takes the full row, as the first two do | The card for leading people looked like an afterthought |
| Six standing rows, the last one on leading the team | Five | The hero, the Leadership card and the current role already say it |
| Each index card showed one or two sentences of story under its outcome | Drawing, theme, outcome and Read more; the story opens with the rest | On a phone Selected work was seven screens, a third of the page. The outcome is the headline, and the story is one press away |
| The status line sat in the bar's row, from 64 rem | It hangs from the initials outside the row, from 80 rem, and fades as the bar becomes a pill | From 1024 to 1079 px it took room from the links and cut the last one short. Hung outside the row it takes no room, but a reader's wider letter and word spacing (WCAG 1.4.12) makes it about a fifth longer, and under 80 rem it then ran over the first link |
| A headline figure stood at its start value until its count began | It is not drawn before its count starts | "~0%" stood on the page for half a second |
| A number tile under the pointer showed its layer's caption | It lights the layer in the drawing only | The caption could not be reached from the tile or put away with Escape (WCAG 1.4.13) |
| Four credential columns down to 48 rem; four contact buttons that broke three and one | Two columns up to 60 rem; the buttons stand two by two from 34 to 64 rem | A credential's name ran to three lines, and one button stood alone on a row |
| A tool chip squeezed its name to make room for its note | The note drops under the name | "AWS WAF" stood on two lines beside its note |
| Paper left out every closed Read more and printed its label | Print shows the text and drops the label | Paper has no click |
| The dots between the résumé's contact items were generated by a style rule | They are text in the page | Generated text prints outside the PDF's tags, which a PDF checker reports |
| A panel that the page brought under a still pointer stayed leaned | It lies flat 0.6 s after the scroll stops, as after the pointer stops | Chromium and Firefox send no pointer move after a scroll, and a still mouse with a turning wheel is how most people read |
| A script that came late counted the landed figures a second time | A figure that has landed by itself stays | The final figures vanished and counted up again, three seconds into the page |
| The fourth figure landed by an animation on its `dt` | The figure itself lands; the `dt` stays as it is | An element with an animation is the box its positioned children are placed in. The rule above the figure belongs to the `dt`, so it came in 16 px inside the tile and jumped to the edge when the figure had landed |
| The fourth figure rose 8 px while it faded in | It fades in where it stands | The three figures that count come in where they stand, and the fourth now does the same. The rise belonged to the `dt`; the figure is an inline box, which takes no `translate`, so the keyframe no longer names one |
| On a phone the rule above a figure started 4 px inside the text below it | The rule takes the tile's padding as its inset | The tile's padding is smaller there, and the rule kept the larger value |
| The pointer's light on a panel's surface was 14 % of its hue in every hue | Teal, amber and the plain light of a panel with no layer take 8 % | Those are the bright lights. With the pointer on the words of the teal number tile, the words fell to 4.2:1. The contrast check had put the pointer in five places near each item and had missed the worst one |
| With a layer key pinned, a mouse on a number tile lit that tile's layer | A pinned key wins | The drawing showed one layer while the pressed key and its caption named another |
| At tablet widths the fifth standing row stood alone beside an empty half row | An odd last row takes the full row | The same accident as the seventh area card |
| The strip's left fade came in whole with the first pixel of scroll | It grows with the distance scrolled, up to 2 rem | A strip that had moved 2 px dimmed its first link |
| A tool chip's dropped note started under the product mark | It starts under the name; the mark stands in the chip's padding | The second line read as a new item |
| The two-by-two contact buttons took the width of their longest label | A column may shrink below its label, and the label wraps | With wider letter and word spacing the right column passed the page's edge from 545 to 650 px, and the page clips what passes it |
| Opening or closing a Read more kept its label in place by where the label was on the screen, one frame after the browser had changed the card | The script changes the card and corrects the scroll in one step, by the label's place in the layout | Chromium still scrolls a focused label into view when a fast Enter comes, and the correction then threw the label off the screen. In the frame between the browser's change and the correction, a card that closed beside an open one showed its label up to 460 px away |
| Each credential's mark came before its name in the source | The name comes first, and the mark is drawn above it | A reader who moves by heading never heard the mark |
| Without script the five layer keys were toggle buttons that did nothing | The page ships them disabled, and the script enables them | They still show which hue is which layer, and they no longer promise an action |
| Two work headlines named a milestone ("Merged into…", "…published"), and one count was a word | Each headline says the result, with its count in digits | The outcome is the only bold line a card shows before Read more |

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
  ("Whole platform", Reliability, Leadership) gets none. The four number tiles
  share one sheet of light with a light per tile, each in the hue of its figure's
  layer: availability and nodes blue, spend amber, telemetry teal.
- **The pointer's light** shows a brighter copy of the grid in a round window.
  Over a panel it drops to 30 %, and the panel takes over with light on its edge
  and surface in its own hue. The strength belongs to the whole copy and not to
  each line, so a crossing of two lines is no brighter than one. The light on
  the surface is a share of the hue: 14 % in blue, violet and red, and 8 % in
  teal, amber and the plain light of a panel with no layer. Those three are the
  bright ones, and at 14 % they put more light behind the text than the others.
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
- **Top bar**: the initials, seven section links, the current one marked, and a
  line that shows how far the page is read. From 80 rem, while the bar is still
  at the top of the page, a status line beside the initials says what the owner
  is open to. It hangs from the initials, outside the bar's row, so it takes no
  room from the links, and it fades out as the bar becomes a pill. Under 48 rem
  six links scroll sideways in a strip of their own, and the bar brings the
  current one into view. From 34 to 48 rem the links stand closer, so all six fit
  a tablet held upright and the strip does not scroll there.
  The strip's right edge fades so a clipped link reads as more to scroll rather
  than as broken, with room for the last link to scroll clear of the fade, and
  where scroll timelines exist the left edge fades in once the links have moved.
  The left fade is 2 rem wide and the bar brings the current link in just past
  it: a wider fade cut the current link at 320 px.
  Contact stays beside the strip as a light pill, so the way to get in touch is
  in sight on every screen of a long page. It is beside the strip and not pinned
  over it: a link half under a pinned one is a target under 24 px wide. A 1 rem
  gap keeps a link cut by the strip's faded end out of reach of a thumb that
  aims at the pill. Under 34 rem the initials go, to give the links their room.
- Content column: `--wide` (80 rem) with `--gutter` side padding; the top bar,
  hero and every section share one padding formula, so edges align.
- **Hero**: name, role, the promise, two sentences of scope (years, areas, team,
  place), one main button (email), two quiet ones (résumé, LinkedIn) and the four
  headline figures on the left (6 fr); the drawing and its legend on the right
  (7 fr). All of it fits above the fold at 1440×900 and at 1280×800. Single
  column under 60 rem, with the figures before the drawing so they stay on the
  first phone screen. Under 80 rem the status line would reach the first link
  once a reader widens letter and word spacing, so the same words stand above
  the name. That line costs the hero its lowest
  22 px in a 1024×768 window, where the last row of figures is cut: whole top
  links were worth more than a fold that few screens have.
- **Legend**: one line per key (iso tile and layer name). Each key's detail is a
  caption; with script the captions share one slot and show for the key being
  pointed at, focused or pinned, and without script they read as a plain list
  under keys that are disabled.
  Under 60 rem the slot stands above the keys, where it is never below the window
  when a key is tapped.
- **Expertise** replaces the About band; that band's facts moved into the hero and
  these cards. Seven areas, each one name, one promise, its proof as chips, and
  one link to the part of the page that carries it. Results come first in the
  chips, certificates and tools last, and the first chip is the area's one
  result: it alone has an edge and a wash in the card's hue (text stays the main
  text colour). Every chip is a fact the page already states elsewhere or that
  the owner gave for it. Rows of 2, 3 and 2, the last row split evenly; under
  68 rem the first two cards and the last take a full row each and the four
  between pair up. The two areas that cross every layer (Reliability,
  Leadership) have no hue. A link lands on proof that is in view without
  opening anything: six go to a work panel or the current role, and Reliability
  goes to the on-call and recovery rows of How I work. The link's hit area is
  the whole card, and its focus ring is drawn around the card.
- **Selected work** has two sizes. The two case studies are large panels
  of equal height, each opening on a full-width drawing. The cost panel lists its eight levers in two columns
  rather than behind Read more: they are the substance of that story, and they
  fill the height the telemetry panel's outcome and closing line take (that
  closing line sits on the panel's bottom edge). The other seven are an index:
  three columns whose rows line up through `subgrid` (drawing, tag, title,
  outcome, Read more), each opening on its
  drawing; the untinted "Whole platform" item spans the full row in two
  halves, text beside its drawing. Between 44 and 68 rem the cards are two to a
  row and drop the subgrid, so a short card is not stretched to its
  neighbour's rows. The outcome is each item's one
  headline; the theme title under the tag is a 15 px label in the secondary ink
  (it stays the `h3` for screen-reader navigation), because two stacked
  headings made the eye choose. The story itself, how the work was done, sits
  in a native `<details>` "Read more", so nothing needs script, and the story's
  tools are its last line.
- **How I work**: the first five practices are a real sequence, so they are drawn
  as a pipeline run: numbered stages on one violet rail (vertical under 68 rem).
  Side by side the stages set their text at 15 px and line up head with head and
  text with text through `subgrid`; stacked, the text is 17 px. The five standing
  principles follow as ruled rows, lead phrase beside its line; on phones the
  lead phrase runs in.
- **Toolset**: eleven capability groups in CSS columns, ordered by layer, each a
  hairline-topped block with the iso tile beside its name (no side stripes, no
  card fill). Product marks are monochrome, `aria-hidden`, and always beside a
  text label; tools without an official mark are text only.
- **Experience**: a bar drawn to scale in months (Dec 2015 to Dec 2026) above the
  role list. Every role leads with what it was and keeps its results behind
  Read more: the current one shows its scope and its team, then six lines, each
  with the tile of its layer, and points to Selected work for the detail. From
  75 rem the current role's lines run in two columns; so that the earlier roles
  do not leave the right third empty, their lines widen to 76 ch. Under 48 rem
  the bar's labels shorten to fit their segments. The current role's segment,
  the year ticks and every "11 years" go stale over time; README § Editing the
  content says what to bump.
- **Credentials**: the two degrees and the two Kubernetes certificates in one
  row. A certificate carries the 2 px rule of its layer (CKA cloud blue, CKS
  coral); a degree is not about a layer and has a hairline.
- **Contact**: the closing title is set at the size of the name, so the page ends
  as firmly as it opens. Under it, four buttons of one size: email (the one solid
  button), phone, LinkedIn and the résumé. Each address is the button's own
  label, so it can be read, copied and printed, and is said once.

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
work: every story there opens on one isometric scene of that story (360 × 200,
shown through a `viewBox` a few units larger, so a label at the edge of the scene
keeps clear of the panel's edge), drawn in the bright layer hues exactly as the
hero is. Nine in all. The scene is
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
| Whole platform | an architecture diagram of service-to-service communication (a chain of unnamed services) beside a delivery page with its checklist |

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
as the bullet. Lines of the current role open with a bold word for what they are
about (Availability, Security, Cost and so on), so the hue is never the only
key and a reader can scan for one subject; lines of earlier roles carry a
neutral tile. The summary ends with the seven areas of work, in the page's
words. Page two starts at a role, never inside one, and carries the name and
"page 2 of 2" in its top margin.

- It is a light surface and uses `--ink`, `--ink-2`, `--paper-line` and the deep
  hue set directly. Keep those tokens even if `index.html` stops using them.
- On white the lowest pair is `--sec-d`, 5.46:1; `--ink-2` is 7.85:1.
- The four figures are set in the body face alone, and the number comes before
  its words in the document. With the sign in the display face and the digits in
  the body face, a text extractor that goes by position read "~80%, lower AWS
  cloud spend" as "~lower80AWS%cloud spend".

## Motion

On load, one orchestrated moment: the stack assembles bottom-up (plates, then
nodes one by one, then telemetry), and then one change ships through it: a
packet runs the sync arrow from Git into the cluster, a pulse rises up each
signal, and the telemetry line draws itself. The drawing is still after about
three seconds. Three headline figures count up, each ending as its layer of the
drawing lands; the fourth fades in whole with the telemetry plate. After that,
motion only answers a person.

| When | What moves |
| --- | --- |
| The page scrolls | the progress line; the top bar becomes a pill and marks the section being read; the drawing's layers part over 200 px while the hero holds its place, most of it in the first turn of the wheel, or on a phone evenly over 360 px as the drawing crosses the window; the How I work rail fills and lights its stages |
| A panel comes into view | it arrives once, 26 px up, in half a second; panels that come into view together follow 80 ms apart. Text does not arrive |
| The pointer moves | the light on the grid; the drawing shifts a few pixels; the main button leans toward the pointer |
| The pointer is on a panel | light on its edge and surface, and on its neighbours' edges; it eases into a lean of up to 6 degrees, or half of that over 420 px wide, and lies flat again once the pointer, or the page under it, has stopped for 0.6 s |
| The pointer is on a number tile | the layer of its figure shows alone in the drawing, unless a key is pinned; the caption under the keys stays as it is, because a pointer cannot reach it from the tile |
| The pointer is on a link, button or key | its hover look, only where the device can hover; a pinned layer key keeps a hue edge, so pinned and pointed-at look different |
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
  for a moment, would say something untrue. For the same reason "~2 TB" does
  not count: "~1 TB" on the way would be a false figure. A figure is not drawn
  before its count starts, so "~0%" never stands on the page, and where script
  comes late the figure lands whole instead.
- **A link down the page shows what it flies over before it starts.** Panels that
  still wait below the window would make the flight cross empty screens. The
  target's own panels still arrive when it lands.
- **A panel under a pointer that has stopped lies flat.** A person who stops is
  reading, and text on a leaning panel is soft. A page that stops under a still
  pointer is the same person.
- **Motion nobody sees is a fault.** A block arrives when it is on screen itself, not
  when its section starts (96 px inside the window with a mouse, 24 px under a
  finger, where a flick would otherwise outrun it), and the hero holds still
  while its layers part. The load sequence once ended on four seconds of dashes
  that crept along the arrow and the signals; almost no pixel changed, so one
  short, visible change took its place. The hold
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
without its glyphs at 1440, 1120, 768 and 375 px, the pointer is put in five
places on and beside each item, and the worst whole pixel inside each line of
text counts.
A line under the top bar, and a link scrolled out of a narrow bar's row, are not
on screen and do not count. The top bar is read a second time at every 40 px of
scroll with only its own glyphs taken out, so that the text passing beneath it
counts as its background. A reading moves by a few hundredths from run to run
with the place of the drifting light; the table gives the lowest seen.

On a panel the pointer's own light is the brightest thing that can come behind
the text, and five places can miss the worst one. So every panel is read a
second time at 1024, 1120, 1280, 1440 and 1920 px: the pointer rests on each
line of its text, every 36 px along the line (every 72 px with every Read more
open), and the pixels of that line under the pointer count. The table gives
that reading in its "Pointer on each line" rows.

| Measured on the page | Lowest | Text |
| --- | --- | --- |
| Number tiles: figure | 6.92 | main |
| Number tiles: words | 4.75 | secondary |
| Area cards: name, promise, link | 7.31 | main |
| Area cards: result chip | 5.53 | main |
| Area cards: other chips | 7.05 | main |
| Work panels, closed | 5.57 | secondary |
| Work panels, details open | 5.75 | secondary |
| Pointer on each line: number tiles | 4.70 | secondary |
| Pointer on each line: area cards | 5.40 | main |
| Pointer on each line: work panels, closed | 5.52 | secondary |
| Pointer on each line: work panels, details open | 5.58 | secondary |
| Quiet buttons | 7.88 | main |
| Layer keys | 7.34 | main |
| Layer key, pinned | 9.21 | main |
| Hero scope lines | 4.83 | secondary |
| Status above the name (narrow window) | 4.83 | secondary |
| Section heads, layer caption, footer | 4.83 | secondary |
| How I work | 4.83 | secondary |
| Experience | 4.83 | secondary |
| Experience, details open | 6.70 | main |
| Toolset | 6.70 | main |
| Credentials | 4.84 | secondary |
| Contact: title and line | 4.83 | secondary |
| Contact: buttons | 6.40 | secondary |
| Top bar: status line | 5.99 | secondary |
| Top bar: links, at the top of the page | 6.03 | secondary |
| Top bar: links, over the moving page and its text | 8.05 | secondary |

The labels of the hero drawing (5.65) and of the story drawings (5.34), a hue on
its night outline, were read on the first build and have not changed since.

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
  `backdrop-filter`, without scroll timelines, in forced colours (a pinned layer
  key takes the system's selected colours) and in print (every Read more prints
  its text).
  From `file://` it draws the same boxes and pixels as when served.
- **Keyboard**: every link, button, layer key and Read more is reached in order
  with a visible ring, and nothing takes focus off screen. Focus shows a key's
  caption; Enter and Space pin its layer or open the disclosure; Escape puts a
  caption away and leaves a pinned key pinned. The sideways-scrolling links of a
  narrow bar are not a tab stop of their own (Firefox made them one, with a ring
  the bar's mask hid), an area card that takes focus on the way back up the
  page is scrolled clear of the bar, and Tab through the bar's own links leaves
  the page where it is.
- **Targets**: axe-core's `target-size` rule finds no small target at 18 widths
  from 320 to 768 px with each section current. One width proves little: where
  the strip cuts a link depends on the width and on the section being read.
- **Reading order**: in the accessibility tree a figure reads "about 80%, lower
  AWS cloud spend", a role reads title, dates, employer, and the e-mail button is
  named with the address in one piece.
- **Large text**: with a default size of 20 or 24 px, nothing is cut off at 320 to
  500 px, the name and every section title stay in one piece, the credentials go
  to one column and the year ticks do not touch.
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
