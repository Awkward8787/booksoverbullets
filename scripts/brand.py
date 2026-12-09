"""Build favicons and the Open Graph image from the supplied seal.

The seal is not redrawn. Replace public/brand/logo.png, then run:

    python3 scripts/brand.py
"""

from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
LOGO = ROOT / "public" / "brand" / "logo.png"
PUBLIC = ROOT / "public"
INK = (18, 17, 15, 255)
GOLD = (214, 163, 39, 255)


def square_icon(size: int) -> Image.Image:
    logo = Image.open(LOGO).convert("RGBA")
    canvas = Image.new("RGBA", (size, size), INK)
    inset = max(2, round(size * 0.08))
    target = size - inset * 2
    logo.thumbnail((target, target), Image.Resampling.LANCZOS)
    x = (size - logo.width) // 2
    y = (size - logo.height) // 2
    canvas.alpha_composite(logo, (x, y))
    return canvas


def open_graph() -> Image.Image:
    width, height = 1200, 630
    canvas = Image.new("RGBA", (width, height), INK)
    draw = ImageDraw.Draw(canvas)
    draw.rectangle((0, 0, width, 10), fill=GOLD)
    draw.rectangle((0, height - 10, width, height), fill=GOLD)
    logo = Image.open(LOGO).convert("RGBA")
    logo.thumbnail((560, 520), Image.Resampling.LANCZOS)
    x = (width - logo.width) // 2
    y = (height - logo.height) // 2
    canvas.alpha_composite(logo, (x, y))
    return canvas


def main() -> None:
    if not LOGO.is_file():
        raise SystemExit(f"Missing seal: {LOGO}")
    icons = {
        16: "favicon-16.png",
        32: "favicon-32.png",
        180: "apple-touch-icon.png",
        192: "icon-192.png",
        512: "icon-512.png",
    }
    made = {size: square_icon(size) for size in icons}
    for size, name in icons.items():
        made[size].save(PUBLIC / name, format="PNG")
    made[32].save(
        PUBLIC / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32)],
        append_images=[made[16]],
    )
    open_graph().convert("RGB").save(PUBLIC / "og.png", format="PNG", optimize=True)
    print("Wrote icons and og.png from", LOGO.name)


if __name__ == "__main__":
    main()
