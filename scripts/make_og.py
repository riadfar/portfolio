"""Generate the link-preview image, favicon and apple-touch-icon from the site's tokens.

Usage: python -I portfolio/scripts/make_og.py
Writes portfolio/public/{og.png, favicon.svg, apple-touch-icon.png}.
"""
import io
import math
import os
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

APP = Path(__file__).resolve().parents[1]
PUBLIC = APP / "public"
FONTS = APP / "node_modules/@fontsource-variable"
SERIF = APP / "node_modules/@fontsource/instrument-serif/files"


def oklch(L, C, h):
    """OKLCH -> sRGB hex (same maths as CSS Color 4)."""
    a, b = C * math.cos(math.radians(h)), C * math.sin(math.radians(h))
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    lin = (
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
    )
    enc = [12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055 for c in lin]
    return "#" + "".join(f"{round(min(max(c, 0), 1) * 255):02x}" for c in enc)


# Tokens from src/index.css (dark theme, the default).
BG = oklch(0.16, 0.008, 260)
FG = oklch(0.96, 0.006, 260)
MUTED = oklch(0.72, 0.012, 260)
LINE = oklch(0.28, 0.01, 260)
ACCENT = oklch(0.80, 0.15, 75)
LIGHT_BG = oklch(0.985, 0.004, 85)


def font(path, size, weight=None):
    # Read bytes ourselves: node_modules paths here exceed Windows MAX_PATH, which FreeType can't open.
    p = str(path.resolve())
    if os.name == "nt":
        p = "\\\\?\\" + p
    f = ImageFont.truetype(io.BytesIO(open(p, "rb").read()), size)
    if weight:
        f.set_variation_by_axes([weight])
    return f


def sans(size, weight=400):
    return font(FONTS / "geist/files/geist-latin-wght-normal.woff2", size, weight)


def mono(size, weight=400):
    return font(FONTS / "geist-mono/files/geist-mono-latin-wght-normal.woff2", size, weight)


# "RA" monogram on a 32-unit grid, shared by favicon.svg and apple-touch-icon.png.
# R: stem, bowl (half circle), leg. A: two strokes; its crossbar is the amber detail.
STROKE = 2.4
R_STEM = [(7, 23.5), (7, 8.5), (11, 8.5)]
R_BOWL = (11, 12.25, 3.75)  # cx, cy, r: right half-circle from top (8.5) to middle (16)
R_MID = [(11, 16), (7, 16)]
R_LEG = [(11, 16), (14.5, 23.5)]
A_SIDES = [(17.5, 23.5), (21.25, 8.5), (25, 23.5)]
A_BAR = [(19.25, 19), (23.25, 19)]


def svg_path(*polys):
    return "".join("M" + "L".join(f"{x:g} {y:g}" for x, y in p) for p in polys)


_cx, _cy, _r = R_BOWL
FAVICON = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect x="0.5" y="0.5" width="31" height="31" rx="7" fill="{BG}" stroke="{LINE}"/>
  <g fill="none" stroke-width="{STROKE}" stroke-linejoin="round">
    <path stroke="{FG}" d="{svg_path(R_STEM, R_MID, R_LEG, A_SIDES)}M{_cx:g} {_cy - _r:g}A{_r:g} {_r:g} 0 0 1 {_cx:g} {_cy + _r:g}"/>
    <path stroke="{ACCENT}" d="{svg_path(A_BAR)}"/>
  </g>
</svg>
"""


def monogram_png(px):
    ss = 4  # supersample, then downscale for clean anti-aliased strokes
    k = px * ss / 32
    im = Image.new("RGB", (px * ss, px * ss), BG)  # full-bleed: iOS rounds the corners itself
    d = ImageDraw.Draw(im)
    w = round(STROKE * k)
    pts = lambda seq: [(x * k, y * k) for x, y in seq]
    for seq in (R_STEM, R_MID, R_LEG, A_SIDES):
        d.line(pts(seq), fill=FG, width=w, joint="curve")
    cx, cy, r = R_BOWL
    d.arc([(cx - r) * k - w / 2, (cy - r) * k - w / 2, (cx + r) * k + w / 2, (cy + r) * k + w / 2],
          -90, 90, fill=FG, width=w)
    d.line(pts(A_BAR), fill=ACCENT, width=w)
    return im.resize((px, px), Image.LANCZOS)


def og_image():
    W, H, PAD = 1200, 630, 40
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    d.rectangle([PAD, PAD, W - PAD - 1, H - PAD - 1], outline=LINE, width=1)

    # Portrait, right side, 4:5 with a hairline border.
    pw, ph = 300, 375
    px, py = W - PAD - 56 - pw, (H - ph) // 2
    # Crop 4:5 to head and shoulders, away from the bright flowers on the left edge.
    photo = Image.open(PUBLIC / "img/photo.webp").convert("RGB").crop((256, 110, 776, 760))
    photo = photo.resize((pw, ph), Image.LANCZOS)
    im.paste(photo, (px, py))
    d.rectangle([px - 1, py - 1, px + pw, py + ph], outline=LINE, width=1)

    x = PAD + 56
    d.text((x, PAD + 40), "riad-alfarhan.netlify.app", font=mono(24), fill=MUTED)
    d.rectangle([x, 178, x + 64, 181], fill=ACCENT)  # the accent, used once
    d.text((x - 4, 196), "Riad Al Farhan", font=sans(80, 600), fill=FG)
    d.text((x, 302), "Software Engineer", font=mono(30), fill=MUTED)
    body = sans(30, 400)
    d.text((x, 384), "Flutter delivery apps · 15K+ Google Play users", font=body, fill=FG)
    d.text((x, 426), "3,000+ automated tests written", font=body, fill=FG)
    d.text((x, H - PAD - 40 - 24), "Damascus, Syria · Open to remote & relocation", font=mono(24), fill=MUTED)
    return im


if __name__ == "__main__":
    og = og_image()
    og.save(PUBLIC / "og.png", optimize=True)
    monogram_png(180).save(PUBLIC / "apple-touch-icon.png", optimize=True)
    (PUBLIC / "favicon.svg").write_text(FAVICON, encoding="utf-8")

    # Self-check
    assert Image.open(PUBLIC / "og.png").size == (1200, 630)
    assert Image.open(PUBLIC / "apple-touch-icon.png").size == (180, 180)
    size = (PUBLIC / "og.png").stat().st_size
    assert size < 300_000, size
    print(f"og.png {size // 1024} KB; theme-color dark {BG}, light {LIGHT_BG}")
