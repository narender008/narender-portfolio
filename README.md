# Narender Kumar — portfolio

A single-page portfolio site for Narender Kumar, Principal Platform & Reliability
Engineer (SRE / DevOps / cloud infrastructure).

Plain HTML and CSS with ~40 lines of vanilla JavaScript. No framework, no build
step, no `npm install`, no runtime CDN calls. Open `index.html` and it works.

---

## Before you publish

Four things to replace. Search the repo for `CHANGEME` to find three of them.

| # | What | Where | Do this |
| --- | --- | --- | --- |
| 1 | **Résumé PDF is missing** | `assets/Narender-Kumar-Resume.pdf` | Drop the real PDF at **exactly** that path. Two links point at it (the hero button and the Contact row) and both 404 until you do. No placeholder PDF was generated. |
| 2 | **LinkedIn URL** | `index.html` — Contact section | `https://www.linkedin.com/in/CHANGEME` → the real vanity URL. The visible link text `linkedin.com/in/CHANGEME` needs updating too. |
| 3 | **Open Graph host** | `index.html` `<head>` — `og:url` | `https://CHANGEME.example.com/` → the real site URL. |
| 4 | **Open Graph image URL** | `index.html` `<head>` — `og:image` | `https://CHANGEME.example.com/assets/og-cover.png` → same host. Facebook, LinkedIn, and X need an **absolute** URL here; a relative path will not preview. The image itself already exists and needs no work. |

Nothing else is a placeholder. Every name, date, employer, metric, certification,
and contact detail on the page came from the supplied résumé content.

**No GitHub link is included.** None was supplied, and one more `CHANGEME` was not
worth it. To add one, copy a `.contact__row` block in the Contact section and add
a matching link to the colophon.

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
css/
  fonts.css                 @font-face — typefaces embedded as data: URIs
  tokens.css                the design system: colour, type, space, motion
  site.css                  page styles (references tokens only, never literals)
js/
  site.js                   one interaction: the stat counters
assets/
  Narender-Kumar-Resume.pdf ← YOU ADD THIS
  favicon.svg               browser tab icon
  apple-touch-icon.png      generated from favicon.svg
  og-cover.png              social preview card, 1200×630
  og-cover.svg              its editable source
  fonts/                    .woff2 sources + SIL OFL licence
DESIGN.md                   design decisions + the full gate results
```

## Editing the content

All copy lives in `index.html` as plain markup — no templating. The sections in
DOM order are hero, `#impact`, `#stack`, `#work`, `#certs`, `#contact`, colophon.

Two things to keep in mind:

- **Colours and fonts go through tokens.** Set them in `css/tokens.css`; never
  write a hex value or a font name into `css/site.css`. Contrast was verified
  numerically across every token pair (see `DESIGN.md`), so a one-off colour is
  an unverified colour.
- **`--color-neutral` is not a text colour.** It passes WCAG but not APCA at body
  size. Use `--color-muted` for text that should recede.

## Fonts

JetBrains Mono (display) and Geist (body), both SIL OFL 1.1 — licence bundled at
`assets/fonts/OFL.txt`. Latin subset, variable weight axis, ~65 KB combined.

They are embedded as `data:` URIs in `css/fonts.css` rather than linked, because
Chrome blocks cross-origin font fetches from `file://` — linked files would make a
double-clicked copy of the page fall back to system faces and log CORS errors.

To regenerate `css/fonts.css` after replacing a `.woff2` in `assets/fonts/`:

```sh
python3 - <<'PY'
import base64, pathlib, re
css = pathlib.Path("css/fonts.css").read_text()
for family, stem in [("JetBrains Mono", "jetbrains-mono-latin-var"), ("Geist", "geist-latin-var")]:
    b64 = base64.b64encode(pathlib.Path(f"assets/fonts/{stem}.woff2").read_bytes()).decode()
    css = re.sub(r'(font-family: "%s";\n  src: url\("data:font/woff2;base64,)[^"]*' % re.escape(family),
                 lambda m: m.group(1) + b64, css)
pathlib.Path("css/fonts.css").write_text(css)
PY
```

## Regenerating the social image

`assets/og-cover.svg` is the editable source. After editing:

```sh
rsvg-convert -w 1200 -h 630 assets/og-cover.svg -o assets/og-cover.png
rsvg-convert -w 180  -h 180 assets/favicon.svg  -o assets/apple-touch-icon.png
```

## Accessibility

Semantic landmarks, `h1 → h2 → h3` with no skipped levels, a skip link, visible
`:focus-visible` rings on every control, 44 px touch targets, `prefers-reduced-motion`
honoured, and contrast verified against both WCAG 2.1 and APCA at every viewport
from 320 px to 1920 px. The page is fully readable and navigable with JavaScript
disabled.

If you change a colour or add a section, re-check contrast — the method and the
numbers are in `DESIGN.md`.
