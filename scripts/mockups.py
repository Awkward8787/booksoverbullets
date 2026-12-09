"""Composite the supplied seal onto blank studio garments.

The seal file is not redrawn. Replace a blank in assets and rerun:

    python3 scripts/mockups.py
"""

from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
LOGO = ROOT / "public" / "brand" / "logo.png"
OUT = ROOT / "public" / "shop"
ASSETS = ROOT / "assets" / "blanks"

# center x, center y, logo width, patch behind the seal
PLACEMENTS = {
    "badge-tee-white": ("blank-tee-white.jpg", 432, 530, 268, False),
    "badge-tee-ivory": ("blank-tee-ivory.jpg", 432, 520, 268, False),
    "badge-tee-black": ("blank-tee-black.jpg", 432, 530, 260, False),
    "crewneck-black": ("blank-crew-black.jpg", 432, 545, 214, False),
    "carryall-tote": ("blank-tote-natural.jpg", 432, 710, 300, False),
}


def curve(image: Image.Image, bow: float) -> Image.Image:
    width, height = image.size
    curved = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    for y in range(height):
        scale = 1 - bow * (1 - y / max(height - 1, 1))
        row_width = max(1, int(width * scale))
        row = image.crop((0, y, width, y + 1)).resize((row_width, 1), Image.Resampling.LANCZOS)
        curved.paste(row, ((width - row_width) // 2, y), row)
    return curved


def shade(mark: Image.Image, fabric: Image.Image, strength: float) -> Image.Image:
    fabric = fabric.resize(mark.size, Image.Resampling.LANCZOS).convert("RGB")
    pixels = mark.load()
    cloth = fabric.load()
    width, height = mark.size
    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            if a < 8:
                continue
            fr, fg, fb = cloth[x, y]
            lum = (0.2126 * fr + 0.7152 * fg + 0.0722 * fb) / 255
            factor = (1 - strength) + strength * (0.55 + 0.45 * lum)
            pixels[x, y] = (
                min(255, int(r * factor)),
                min(255, int(g * factor)),
                min(255, int(b * factor)),
                a,
            )
    return mark


def shadow_from(mark: Image.Image, opacity: int = 36) -> Image.Image:
    alpha = mark.getchannel("A").filter(ImageFilter.GaussianBlur(4))
    alpha = alpha.point(lambda value: int(value * opacity / 255))
    shadow = Image.new("RGBA", mark.size, (0, 0, 0, 255))
    shadow.putalpha(alpha)
    return shadow


def rounded_patch(size: int, color: tuple[int, int, int]) -> Image.Image:
    patch = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    mask = Image.new("L", (size, size), 0)
    # soft rounded square via ellipse corners and a filled center
    from PIL import ImageDraw

    draw = ImageDraw.Draw(mask)
    radius = int(size * 0.08)
    draw.rounded_rectangle((0, 0, size - 1, size - 1), radius=radius, fill=255)
    color_layer = Image.new("RGBA", (size, size), color + (255,))
    color_layer.putalpha(mask)
    return color_layer


def composite(base: Image.Image, center: tuple[int, int], logo_width: int, use_patch: bool) -> Image.Image:
    canvas = base.convert("RGBA")
    logo = Image.open(LOGO).convert("RGBA")
    logo.thumbnail((logo_width, logo_width), Image.Resampling.LANCZOS)
    logo = curve(logo, 0.045)
    if use_patch:
        patch = rounded_patch(int(logo.width * 1.22), (244, 239, 228))
        patch = curve(patch, 0.045)
        layer = patch
        # center the seal on the patch
        inset = Image.new("RGBA", patch.size, (0, 0, 0, 0))
        inset.paste(logo, ((patch.width - logo.width) // 2, (patch.height - logo.height) // 2), logo)
        layer = Image.alpha_composite(patch, inset)
    else:
        layer = logo

    cx, cy = center
    left = cx - layer.width // 2
    top = cy - layer.height // 2
    fabric = canvas.crop((left, top, left + layer.width, top + layer.height))
    layer = shade(layer, fabric, 0.08)
    shade_layer = shadow_from(layer)
    canvas.alpha_composite(shade_layer, (left, top + 3))
    canvas.alpha_composite(layer, (left, top))
    return canvas.convert("RGB")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    if not LOGO.is_file():
        raise SystemExit(f"Missing seal: {LOGO}")
    for name, (blank, x, y, width, patch) in PLACEMENTS.items():
        source = ASSETS / blank
        if not source.is_file():
            raise SystemExit(f"Missing blank: {source}")
        image = composite(Image.open(source), (x, y), width, patch)
        image.save(OUT / f"{name}.jpg", quality=90, optimize=True)
        print("wrote", name)
    reading = ASSETS / "still-life-books.jpg"
    images = ROOT / "public" / "images"
    images.mkdir(parents=True, exist_ok=True)
    if reading.is_file():
        Image.open(reading).save(images / "reading.jpg", quality=90, optimize=True)
        print("wrote reading.jpg")


if __name__ == "__main__":
    main()
