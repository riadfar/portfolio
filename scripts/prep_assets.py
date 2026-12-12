"""Prepare privacy-redacted WebP assets and CV PDFs for the portfolio site.

Usage: python -I portfolio/scripts/prep_assets.py          generate (idempotent)
       python -I portfolio/scripts/prep_assets.py --check  verify outputs
"""
import hashlib
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
SRC, CV_SRC = ROOT / "assets", ROOT / "cv"
IMG, CV = ROOT / "portfolio/public/img", ROOT / "portfolio/public/cv"

# Phone shots are 1080x2400; drop the status bar (top) and gesture handle (bottom).
# Same crop for all 10 so every output shares one aspect ratio (540x1130).
PHONE_TOP, PHONE_BOTTOM, PHONE_W = 96, 2356, 540
STILL_W = 1400
PIXEL_BLOCK, BLUR_RADIUS, CORNER = 24, 14, 20
PHOTO_CROP = (0, 30, 960, 1230)  # 4:5, keeps headroom above the head and the upper body

# filename -> [(x0, y0, x1, y1, reason)] in full-resolution source pixels.
REDACT = {
    "bareq_captain_profile.png": [
        (668, 428, 898, 494, "full-name value"),
        (344, 582, 898, 648, "username e-mail (@albareq.com)"),
        (666, 740, 898, 800, "phone number value"),
    ],
    "bareq_captain_done.png": [
        (162, 352, 382, 420, "order code KIV8293"),
        (162, 2076, 382, 2144, "second order code YIO4557"),
        (152, 728, 418, 794, "customer phone number"),
        (782, 736, 894, 806, "customer first name"),
        (472, 808, 894, 872, "customer address text (Syria, Sahnaya ...)"),
        (696, 1704, 904, 1766, "captain name value"),
    ],
    "wadily_orders.png": [
        (744, 496, 962, 580, "order code XVD9178"),
        (756, 1160, 962, 1246, "order code IER4917"),
        (744, 1826, 962, 1912, "order code GGA3147"),
    ],
}

# output name -> (source relative to assets, kind)
OUTPUTS = {
    "photo": ("photo.jpg", "photo"),
    "menutek-tablet": ("menutek/tablet_hero.png", "still"),
    "menutek-grid": ("menutek/tablet_grid.png", "still"),
    "menutek-dashboard": ("menutek/dash_identity.png", "still"),
    "menutek-phone": ("menutek/phone.png", "still"),
    "albareq-home": ("shots/bareq_home.png", "phone"),
    "albareq-area": ("shots/bareq_region.png", "phone"),
    "albareq-skeleton": ("shots/bareq_skeleton.png", "phone"),
    "captain-queue": ("shots/bareq_captain_current.png", "phone"),
    "captain-order": ("shots/bareq_captain_done.png", "phone"),
    "captain-profile": ("shots/bareq_captain_profile.png", "phone"),
    "wadily-home": ("shots/wadily_home.png", "phone"),
    "wadily-stores": ("shots/wadily_stores.png", "phone"),
    "wadily-orders": ("shots/wadily_orders.png", "phone"),
    "wadily-tip": ("shots/wadily_coachmark.png", "phone"),
}
BUDGET_KB = {"phone": 70, "still": 200, "photo": 120}
CVS = [
    "Riad_Al_Farhan_Software_Engineer.pdf",
    "Riad_Al_Farhan_Technical_Product_Owner.pdf",
    "Riad_Al_Farhan_QA_Engineer.pdf",
]


def redact(img, regions):
    for x0, y0, x1, y1, _ in regions:
        box = (x0, y0, x1, y1)
        w, h = x1 - x0, y1 - y0
        patch = img.crop(box)
        small = patch.resize((max(1, w // PIXEL_BLOCK), max(1, h // PIXEL_BLOCK)), Image.BOX)
        patch = small.resize((w, h), Image.NEAREST).filter(ImageFilter.GaussianBlur(BLUR_RADIUS))
        mask = Image.new("L", (w, h), 0)
        ImageDraw.Draw(mask).rounded_rectangle((0, 0, w - 1, h - 1), CORNER, fill=255)
        img.paste(patch, box, mask)
    return img


def save(img, name, kind):
    # shortcut: quality steps down from 80 to 70 only; report if still over budget.
    for q in (80, 76, 72, 70):
        img.save(IMG / f"{name}.webp", "WEBP", quality=q, method=6)
        if (IMG / f"{name}.webp").stat().st_size <= BUDGET_KB[kind] * 1024:
            break


def generate():
    IMG.mkdir(parents=True, exist_ok=True)
    CV.mkdir(parents=True, exist_ok=True)
    for name, (rel, kind) in OUTPUTS.items():
        img = Image.open(SRC / rel).convert("RGB")
        img = redact(img, REDACT.get(Path(rel).name, []))
        if kind == "photo":
            img = img.crop(PHOTO_CROP).resize((800, 1000), Image.LANCZOS)
        elif kind == "phone":
            img = img.crop((0, PHONE_TOP, img.width, PHONE_BOTTOM))
            img = img.resize((PHONE_W, round(img.height * PHONE_W / img.width)), Image.BICUBIC)  # lighter than LANCZOS
        elif img.width > STILL_W:
            img = img.resize((STILL_W, round(img.height * STILL_W / img.width)), Image.LANCZOS)
        save(img, name, kind)
    for cv in CVS:
        shutil.copyfile(CV_SRC / cv, CV / cv)
    print(f"generated {len(OUTPUTS)} images, {len(CVS)} PDFs")


def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


def check():
    bad = []
    present = {p.name for p in IMG.glob("*")} if IMG.exists() else set()
    expected = {f"{n}.webp" for n in OUTPUTS}
    bad += [f"missing image {n}" for n in sorted(expected - present)]
    bad += [f"unexpected file img/{n}" for n in sorted(present - expected)]
    phone_heights = set()
    for name, (_, kind) in OUTPUTS.items():
        p = IMG / f"{name}.webp"
        if not p.exists():
            continue
        w, h = Image.open(p).size
        kb = p.stat().st_size / 1024
        if kind == "phone":
            phone_heights.add(h)
            if w != PHONE_W:
                bad.append(f"{name} width {w} != {PHONE_W}")
        elif kind == "photo" and (w, h) != (800, 1000):
            bad.append(f"{name} size {w}x{h} != 800x1000")
        elif kind == "still" and w > STILL_W:
            bad.append(f"{name} width {w} > {STILL_W}")
        if kb > BUDGET_KB[kind]:
            bad.append(f"{name} {kb:.1f} KB > {BUDGET_KB[kind]} KB")
    if len(phone_heights) > 1:
        bad.append(f"phone heights differ: {sorted(phone_heights)}")
    for cv in CVS:
        if not (CV / cv).exists():
            bad.append(f"missing pdf {cv}")
        elif sha(CV / cv) != sha(CV_SRC / cv):
            bad.append(f"pdf differs from source {cv}")
    if bad:
        sys.exit("CHECK FAILED: " + "; ".join(bad))
    print(f"OK: {len(expected)} images, {len(CVS)} PDFs, phone height {phone_heights.pop()}, budgets met")


if __name__ == "__main__":
    check() if "--check" in sys.argv else generate()
