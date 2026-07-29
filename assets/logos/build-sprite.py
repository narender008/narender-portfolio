#!/usr/bin/env python3
"""Rebuild the inline logo sprite in index.html from assets/logos/*.svg.

Run from the repo root:  python3 assets/logos/build-sprite.py

Why a sprite and not <img src="assets/logos/x.svg">: the marks are rendered in
--color-ink-2 / --color-muted via fill="currentColor", which only works when the
SVG is in the same document. Referencing the files would also add ~23 requests
and would not survive the file:// double-click case cleanly. The .svg sources
stay in this directory as the provenance record and the regeneration input.

The script strips everything but the path geometry: no <title>, no <style>, no
background <rect>, no fill attributes. The mark inherits currentColor. Path
numbers are rounded to ~0.1% of the viewBox and the separators are minimised —
invisible at a 14 px render, and it takes the sprite down by roughly a quarter.
"""

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
LOGOS = ROOT / "assets" / "logos"
PAGE = ROOT / "index.html"

BEGIN = "<!-- sprite:begin -->"
END = "<!-- sprite:end -->"

COMMANDS = "MmLlHhVvCcSsQqTtAaZz"
TOKEN = re.compile(rf"([{COMMANDS}])|(-?\d*\.?\d+(?:[eE][-+]?\d+)?)")


def _number(text: str, decimals: int) -> str:
    """Round one path number and drop the digits that don't survive rendering."""
    value = round(float(text), decimals)
    if decimals:
        out = f"{value:.{decimals}f}".rstrip("0").rstrip(".")
    else:
        out = str(int(value))
    if out in ("", "-", "-0"):
        return "0"
    if out.startswith("0."):
        return out[1:]          # 0.5 -> .5
    if out.startswith("-0."):
        return "-" + out[2:]    # -0.5 -> -.5
    return out


def squeeze(d: str, decimals: int) -> str:
    """Round the numbers in one path's `d`, preserving every separator.

    Numbers are always re-joined with a single space. Eliding the separator is
    legal in SVG only in specific cases (a leading minus, or a second decimal
    point) and getting that wrong silently merges two coordinates into one —
    which renders as a mangled glyph and an "Expected number" console error.
    The saving is not worth the failure mode, so the compression here is purely
    in the digits: shorter numbers, same token count.

    Arcs are left alone entirely. Their large-arc and sweep flags are legally
    written with no separator at all (`a.77.77 0 00-.77.89` carries two flags in
    that `00`), so a plain number tokenizer reads two flags as one number and
    shifts every following parameter. Distinguishing them needs a full
    arity-aware parser, which is not worth a few hundred bytes per mark.
    """
    if "a" in d or "A" in d:
        return re.sub(r"\s+", " ", d).strip()

    out = []
    for match in TOKEN.finditer(d):
        command, number = match.group(1), match.group(2)
        if command:
            out.append(command)
        elif out and out[-1] not in COMMANDS:
            out.append(" " + _number(number, decimals))
        else:
            out.append(_number(number, decimals))
    return "".join(out)


def extract(path: pathlib.Path) -> tuple[str, str]:
    """Return (viewBox, concatenated <path> elements) for one source SVG."""
    src = path.read_text(encoding="utf-8")

    view_box = re.search(r'viewBox="([^"]+)"', src)
    if not view_box:
        sys.exit(f"{path.name}: no viewBox")

    # Drop <defs>, <style>, <title> and any full-canvas background rect.
    body = re.sub(r"<defs>.*?</defs>", "", src, flags=re.S)
    body = re.sub(r"<style>.*?</style>", "", body, flags=re.S)
    body = re.sub(r"<title>.*?</title>", "", body, flags=re.S)

    paths = re.findall(r'<path[^>]*\sd="([^"]+)"[^>]*/?>', body)
    if not paths:
        sys.exit(f"{path.name}: no <path> geometry")

    # A 24-unit box needs 2 decimals to stay under 0.1%; a 900/1080-unit box
    # is already finer than that at whole numbers.
    decimals = 2 if float(view_box.group(1).split()[-1]) <= 32 else 0
    return view_box.group(1), "".join(
        f'<path d="{squeeze(d, decimals)}"/>' for d in paths
    )


def main() -> None:
    sources = sorted(LOGOS.glob("*.svg"))
    if not sources:
        sys.exit("no .svg sources in assets/logos/")

    symbols = []
    for svg in sources:
        view_box, geometry = extract(svg)
        symbols.append(f'<symbol id="m-{svg.stem}" viewBox="{view_box}">{geometry}</symbol>')

    sprite = (
        f"{BEGIN}\n"
        '<svg class="sprite" aria-hidden="true" focusable="false" '
        'xmlns="http://www.w3.org/2000/svg">\n'
        + "\n".join(symbols)
        + f"\n</svg>\n{END}"
    )

    page = PAGE.read_text(encoding="utf-8")
    if BEGIN not in page or END not in page:
        sys.exit(f"index.html: missing {BEGIN} / {END} markers")

    page = re.sub(
        re.escape(BEGIN) + r".*?" + re.escape(END), lambda _: sprite, page, flags=re.S
    )
    PAGE.write_text(page, encoding="utf-8")

    print(f"{len(symbols)} marks -> index.html ({len(sprite):,} bytes)")


if __name__ == "__main__":
    main()
