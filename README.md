# Narender Kumar — portfolio

A single-page portfolio site for Narender Kumar, Principal Platform & Reliability
Engineer (SRE / DevOps / cloud infrastructure).

Plain HTML and CSS with one small file of vanilla JavaScript. No framework, no
build step, no `npm install`, no runtime CDN calls. Open `index.html` and it works.

---

## Before you publish

Two things to replace. Search the repo for `CHANGEME` to find both.

| # | What | Where | Do this |
| --- | --- | --- | --- |
| 1 | **Open Graph host** | `index.html` `<head>` — `og:url` | `https://CHANGEME.example.com/` → the real site URL. |
| 2 | **Open Graph image URL** | `index.html` `<head>` — `og:image` | `https://CHANGEME.example.com/assets/og-cover.png` → same host. Facebook, LinkedIn, and X need an **absolute** URL here; a relative path will not preview. The image itself already exists and needs no work. |

The LinkedIn URL is real (`linkedin.com/in/narendra096`) and appears in both the
hero buttons and the Contact section.

Nothing else is a placeholder. Every name, date, employer, metric, certification,
and contact detail on the page came from the résumé, interviews with the owner and
the owner's own answers.

**No GitHub link is included.** None was supplied, and one more `CHANGEME` was not
worth it. To add one, copy an `<li>` in `.contact__rows` in the Contact section.

## Preview it locally

Double-clicking `index.html` works — the fonts are embedded, so the page renders
fully from `file://` with a clean console.

To preview it the way a host will serve it:

```sh
python3 -m http.server 8000     # then open http://localhost:8000
```

## Deploy it

Copy the repo to any static host — GitHub Pages, Netlify, Cloudflare Pages, S3 +
CloudFront, nginx. There is no build step and nothing server-side. `index.html` is
the entry point; every asset path is relative.

## Layout

```
index.html                  the whole page
resume.html                 the résumé, a 2-page A4 print page (source of the PDF)
css/
  fonts.css                 @font-face — typefaces embedded as data: URIs
  tokens.css                the design system: colour, type, space
  site.css                  page styles (references tokens only, never literals)
  resume.css                print styles for resume.html (same rule)
js/
  site.js                   the drawing's legend, the top bar's pill, arrivals,
                            the count, and what answers the pointer
assets/
  Narender-Kumar-Resume.pdf printed from resume.html, see § Résumé
  favicon.svg               browser tab icon
  apple-touch-icon.png      generated from favicon.svg
  og-cover.png              social preview card, 1200×630, captured from the hero
  diagram/build-diagram.py  source of the hero drawing and the story drawings
  fonts/                    .woff2 sources + SIL OFL licence
  logos/                    .svg mark sources + build-sprite.py
DESIGN.md                   design system, reasoning, contrast and checks
```

## Editing the content

All copy lives in `index.html` as plain markup — no templating. The sections in
DOM order are hero (headline figures, the drawing and its legend), `#expertise`
(What I do), `#work` (Selected work), `#practice` (How I work), `#experience`,
`#toolset`, `#credentials`, `#contact`, footer. Longer text sits in native
`<details class="more">` "Read more" blocks, so it needs no script.

Three things go stale with time:

- **The Experience bar.** `--m` on the last segment is the number of months in the
  current role: 19 is May 2025 to December 2026. Add one for each month since,
  then move the year ticks (`.span__years` in `css/site.css`) to match the new
  total of all five segments.
- **"11 years".** It counts from December 2015. Change it on the page (the title,
  both link-preview descriptions, the hero, the line under the Experience
  heading) and in `resume.html`.
- **"Open to principal roles and consulting".** It is written twice in
  `index.html`, in the top bar and above the name; a wide window shows the
  first and a narrow one the second. Change both, or take both out.

Counts are digits in figures, chips, headlines and drawings, and words in
sentences; percentages, sizes and "+" counts are digits everywhere.

Six things to keep in mind:

- **Colours and fonts go through tokens.** Set them in `css/tokens.css`; never
  write a hex value or a font name into `css/site.css`. Contrast was verified
  numerically across every token pair (see `DESIGN.md`), so a one-off colour is
  an unverified colour.
- **Layer hues mean layers.** `data-layer="base|del|obs|sec|cost"` colours an
  element by the platform layer it belongs to; leave it off anything that is not
  about a layer. See `DESIGN.md`.
- **Glass goes on six things only**, and nothing above a glass element may carry
  `opacity`, `filter`, `mask` or `will-change`. See `DESIGN.md` § Glass and light.
- **The look has settings.** Blur, tint, tilt, colour light and the amount of
  motion are tokens at the end of `css/tokens.css`. More tint, more light or less
  dimming needs the contrast check again.
- **The drawings are generated.** Everything between `<!-- diagram:begin -->` and
  `<!-- diagram:end -->` (the hero) and between each `<!-- vg:NAME:begin -->` and
  `<!-- vg:NAME:end -->` (the nine story drawings in Selected work) is written by
  `python3 assets/diagram/build-diagram.py`.
- **The sprite block is generated.** Everything between `<!-- sprite:begin -->`
  and `<!-- sprite:end -->` at the bottom of `index.html` is written by a script.
  Hand edits there are overwritten — see § Logos.

## Résumé

Both résumé links on the page open `assets/Narender-Kumar-Resume.pdf`. It is
printed from `resume.html`, so never edit the PDF: edit `resume.html`, print it
again and commit both. `resume.html` may only state what `index.html` states, so
a change to a role, number, tool or credential there belongs in both files.

Run this from the repo root with Chrome or Chromium (on macOS the program is
`"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`). Use the full
browser, not the headless shell a test tool installs: the shell breaks lines in
other places and needs more room.

```sh
google-chrome --headless --no-pdf-header-footer \
  --print-to-pdf=assets/Narender-Kumar-Resume.pdf "file://$PWD/resume.html"
```

Then open the PDF and check three things:

1. It has exactly two pages, with at least two lines of room left at the foot
   of the second. The page break is fixed before the second role (`role--page`
   in `resume.html`), so text that outgrows a page shows up as a third one.
   Shorten the text, or lower the root `font-size` in `css/resume.css` a little.
2. Select all and paste into a text editor: each job is followed by its own
   lines. Résumé parsers read the file in that order. Look for a word cut at a
   hyphen at the end of a line ("do-not-enable" read as "donot-enable"); wrap
   such a word in `<span class="nobr">`.
3. It is under 500 KB (about 280 KB as committed).

## Logos

The Toolset groups carry small product marks. They are the only product icons
on the page.

Sources live in `assets/logos/*.svg` — from [Simple Icons](https://simpleicons.org)
(CC0) where a mark exists, and from the [CNCF artwork](https://github.com/cncf/artwork)
repository for Crossplane and Velero. Technologies with no official mark (every
AWS service, Karpenter, KEDA, Groundcover and others) are text labels; nothing
was approximated or hand-drawn.

Marks are **inlined as an SVG sprite** rather than linked, for the same reason
the fonts are embedded: `fill: currentColor` only resolves for same-document SVG,
and linking would add 30 requests and risk the `file://` case.

To add or replace a mark, drop the `.svg` in `assets/logos/` and regenerate:

```sh
python3 assets/logos/build-sprite.py
```

The script strips `<title>`, `<style>`, `<defs>` and background rects, rounds the
path numbers, and rewrites the sprite block. Reference the new mark from a chip:

```html
<li><svg class="mark" aria-hidden="true" focusable="false"><use href="#m-YOURFILE"></use></svg>Label</li>
```

**The text label is not optional** — a mark never identifies a technology on its
own, and every mark is `aria-hidden`.

Marks are the property of their respective owners and appear on the page for
identification only; the colophon says so.

## Fonts

Hubot Sans (display, variable width 75–125 and weight) and Mona Sans (body,
variable weight), both by GitHub under SIL OFL 1.1 — licence bundled at
`assets/fonts/OFL.txt`. The files are the unmodified latin-subset variable
builds from Fontsource (both families have Reserved Font Names, so they are not
re-subset here). ~135 KB combined.

They are embedded as `data:` URIs in `css/fonts.css` rather than linked, because
Chrome blocks cross-origin font fetches from `file://` — linked files would make a
double-clicked copy of the page fall back to system faces and log CORS errors.

The Hubot Sans face carries `unicode-range: U+0000-002F, U+003A-FFFF`, so digits
in display text come from Mona Sans: Hubot's zero is slashed and cannot be
switched off. Keep that line when regenerating (the recipe below only swaps the
base64 payload), and do not use `tabular-nums`, whose Mona zero is slashed too.

To regenerate `css/fonts.css` after replacing a `.woff2` in `assets/fonts/`:

```sh
python3 - <<'PY'
import base64, pathlib, re
css = pathlib.Path("css/fonts.css").read_text()
for family, stem in [("Hubot Sans", "hubot-sans-latin-var"), ("Mona Sans", "mona-sans-latin-var")]:
    b64 = base64.b64encode(pathlib.Path(f"assets/fonts/{stem}.woff2").read_bytes()).decode()
    css = re.sub(r'(font-family: "%s";\n  src: url\("data:font/woff2;base64,)[^"]*' % re.escape(family),
                 lambda m: m.group(1) + b64, css)
pathlib.Path("css/fonts.css").write_text(css)
PY
```

## Regenerating the social image

`assets/og-cover.png` is a 1200×630 capture of the hero with the top bar, promise,
buttons, figures and legend hidden. After changing the hero, open the page at a
1200×630 viewport, run this in the console, and screenshot the viewport:

```js
document.head.append(Object.assign(document.createElement("style"), { textContent:
  ".top,.legend,.hero__lede,.hero__where,.actions,.tiles{display:none!important}" +
  ".hero{height:630px;padding-block:0!important}*{animation:none!important}" }));
```

The touch icon comes from the favicon:

```sh
rsvg-convert -w 180 -h 180 assets/favicon.svg -o assets/apple-touch-icon.png
```

## Accessibility

Semantic landmarks, `h1 → h2 → h3 → h4` with no skipped levels, a skip link,
visible `:focus-visible` rings on every control, `prefers-reduced-motion`
honoured (the page is then still), solid panels for anyone who asks for reduced
transparency or more contrast, and WCAG 2.1 AA contrast computed for every token
pairing and measured on the glass. The drawing has a text `<title>`/`<desc>` and its legend
captions repeat its facts as text. The page is fully readable and navigable
with JavaScript disabled; only the layer isolation, the one-slot legend caption
and the motion need it.

If you change a colour or add a section, re-check contrast — the method and the
numbers are in `DESIGN.md`.
