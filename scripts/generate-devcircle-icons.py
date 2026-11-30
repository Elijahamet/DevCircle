import os
import math
from PIL import Image, ImageDraw, ImageFilter

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "assets", "images")
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Color Palette
COLOR_BG = (7, 17, 31, 255)         # Deep Navy #07111F
COLOR_SLATE = (24, 37, 54, 255)     # Card Slate #182536
COLOR_GREEN = (25, 230, 140, 255)   # Electric Green #19E68C
COLOR_GREEN_GLOW = (25, 230, 140, 60)
COLOR_WHITE = (248, 250, 252, 255)  # #F8FAFC
COLOR_CYAN = (56, 189, 248, 255)    # #38BDF8

def draw_round_rectangle(draw, bounds, radius, fill, outline=None, width=1):
    x0, y0, x1, y1 = bounds
    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=fill, outline=outline, width=width)

def draw_code_emblem(draw, center_x, center_y, scale=1.0, color=COLOR_GREEN, slash_color=COLOR_GREEN):
    line_w = int(32 * scale)
    h_span = int(140 * scale)
    v_span = int(150 * scale)
    spacing = int(105 * scale)

    # Left bracket <
    # Tip at (center_x - spacing - h_span, center_y)
    # Top at (center_x - spacing, center_y - v_span)
    # Bottom at (center_x - spacing, center_y + v_span)
    lx_tip = center_x - spacing - h_span
    lx_base = center_x - spacing
    draw.line([(lx_base, center_y - v_span), (lx_tip, center_y)], fill=color, width=line_w)
    draw.line([(lx_tip, center_y), (lx_base, center_y + v_span)], fill=color, width=line_w)
    draw.ellipse([lx_tip - line_w//2, center_y - line_w//2, lx_tip + line_w//2, center_y + line_w//2], fill=color)
    draw.ellipse([lx_base - line_w//2, center_y - v_span - line_w//2, lx_base + line_w//2, center_y - v_span + line_w//2], fill=color)
    draw.ellipse([lx_base - line_w//2, center_y + v_span - line_w//2, lx_base + line_w//2, center_y + v_span + line_w//2], fill=color)

    # Center forward slash /
    slash_h = int(175 * scale)
    slash_x_off = int(60 * scale)
    draw.line(
        [(center_x + slash_x_off, center_y - slash_h), (center_x - slash_x_off, center_y + slash_h)],
        fill=slash_color,
        width=int(30 * scale)
    )
    draw.ellipse([center_x + slash_x_off - line_w//2, center_y - slash_h - line_w//2, center_x + slash_x_off + line_w//2, center_y - slash_h + line_w//2], fill=slash_color)
    draw.ellipse([center_x - slash_x_off - line_w//2, center_y + slash_h - line_w//2, center_x - slash_x_off + line_w//2, center_y + slash_h + line_w//2], fill=slash_color)

    # Right bracket >
    rx_tip = center_x + spacing + h_span
    rx_base = center_x + spacing
    draw.line([(rx_base, center_y - v_span), (rx_tip, center_y)], fill=color, width=line_w)
    draw.line([(rx_tip, center_y), (rx_base, center_y + v_span)], fill=color, width=line_w)
    draw.ellipse([rx_tip - line_w//2, center_y - line_w//2, rx_tip + line_w//2, center_y + line_w//2], fill=color)
    draw.ellipse([rx_base - line_w//2, center_y - v_span - line_w//2, rx_base + line_w//2, center_y - v_span + line_w//2], fill=color)
    draw.ellipse([rx_base - line_w//2, center_y + v_span - line_w//2, rx_base + line_w//2, center_y + v_span + line_w//2], fill=color)


def create_full_icon(size=1024):
    img = Image.new("RGBA", (size, size), COLOR_BG)
    draw = ImageDraw.Draw(img)

    cx, cy = size // 2, size // 2

    # Radar Glow Rings
    glow_img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow_img)
    glow_draw.ellipse([cx - 430, cy - 430, cx + 430, cy + 430], outline=(25, 230, 140, 30), width=6)
    glow_draw.ellipse([cx - 390, cy - 390, cx + 390, cy + 390], outline=(25, 230, 140, 50), width=10)
    glow_draw.ellipse([cx - 350, cy - 350, cx + 350, cy + 350], outline=(56, 189, 248, 40), width=6)
    glow_img = glow_img.filter(ImageFilter.GaussianBlur(8))
    img.alpha_composite(glow_img)

    draw = ImageDraw.Draw(img)

    # Rounded Squircle Plaque
    box_w = 560
    radius = 160
    x0 = cx - box_w // 2
    y0 = cy - box_w // 2
    x1 = cx + box_w // 2
    y1 = cy + box_w // 2

    # Plaque drop shadow
    shadow_img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    shadow_draw = ImageDraw.Draw(shadow_img)
    shadow_draw.rounded_rectangle([x0, y0 + 16, x1, y1 + 16], radius=radius, fill=(25, 230, 140, 55))
    shadow_img = shadow_img.filter(ImageFilter.GaussianBlur(24))
    img.alpha_composite(shadow_img)

    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=COLOR_SLATE, outline=COLOR_GREEN, width=14)

    # Tech Satellite Dot in Top Right
    dot_r = 34
    dot_cx = x1 - 24
    dot_cy = y0 + 24
    draw.ellipse([dot_cx - dot_r - 8, dot_cy - dot_r - 8, dot_cx + dot_r + 8, dot_cy + dot_r + 8], fill=(7, 17, 31, 255))
    draw.ellipse([dot_cx - dot_r, dot_cy - dot_r, dot_cx + dot_r, dot_cy + dot_r], fill=COLOR_GREEN)
    draw.ellipse([dot_cx - dot_r//2, dot_cy - dot_r//2, dot_cx + dot_r//2, dot_cy + dot_r//2], fill=COLOR_WHITE)

    # Center Emblem </>
    draw_code_emblem(draw, cx, cy, scale=1.0, color=COLOR_GREEN, slash_color=COLOR_CYAN)

    return img


def create_foreground_icon(size=1024):
    # Android Adaptive Foreground with transparent background
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    cx, cy = size // 2, size // 2

    # Scaled down to fit safe area (66% zone)
    scale = 0.8
    box_w = int(500 * scale)
    radius = int(140 * scale)
    x0 = cx - box_w // 2
    y0 = cy - box_w // 2
    x1 = cx + box_w // 2
    y1 = cy + box_w // 2

    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=COLOR_SLATE, outline=COLOR_GREEN, width=int(12 * scale))

    # Dot
    dot_r = int(30 * scale)
    dot_cx = x1 - int(20 * scale)
    dot_cy = y0 + int(20 * scale)
    draw.ellipse([dot_cx - dot_r - 6, dot_cy - dot_r - 6, dot_cx + dot_r + 6, dot_cy + dot_r + 6], fill=(7, 17, 31, 255))
    draw.ellipse([dot_cx - dot_r, dot_cy - dot_r, dot_cx + dot_r, dot_cy + dot_r], fill=COLOR_GREEN)
    draw.ellipse([dot_cx - dot_r//2, dot_cy - dot_r//2, dot_cx + dot_r//2, dot_cy + dot_r//2], fill=COLOR_WHITE)

    # Emblem
    draw_code_emblem(draw, cx, cy, scale=scale * 0.95, color=COLOR_GREEN, slash_color=COLOR_CYAN)

    return img


def create_monochrome_icon(size=1024):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    cx, cy = size // 2, size // 2
    scale = 0.8
    box_w = int(500 * scale)
    radius = int(140 * scale)
    x0 = cx - box_w // 2
    y0 = cy - box_w // 2
    x1 = cx + box_w // 2
    y1 = cy + box_w // 2

    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=(255, 255, 255, 40), outline=(255, 255, 255, 255), width=int(12 * scale))
    draw_code_emblem(draw, cx, cy, scale=scale * 0.95, color=(255, 255, 255, 255), slash_color=(255, 255, 255, 255))

    return img


def main():
    print("Generating DevCircle high-res mobile icons...")

    # 1. Main Icon (1024x1024)
    icon = create_full_icon(1024)
    icon_path = os.path.join(OUTPUT_DIR, "icon.png")
    icon.save(icon_path, "PNG")
    print(f"Saved: {icon_path}")

    # 2. Splash Icon (1024x1024)
    splash_path = os.path.join(OUTPUT_DIR, "splash-icon.png")
    icon.save(splash_path, "PNG")
    print(f"Saved: {splash_path}")

    # 3. Android Foreground (1024x1024)
    foreground = create_foreground_icon(1024)
    foreground_path = os.path.join(OUTPUT_DIR, "android-icon-foreground.png")
    foreground.save(foreground_path, "PNG")
    print(f"Saved: {foreground_path}")

    # 4. Android Background (1024x1024)
    bg = Image.new("RGBA", (1024, 1024), COLOR_BG)
    bg_path = os.path.join(OUTPUT_DIR, "android-icon-background.png")
    bg.save(bg_path, "PNG")
    print(f"Saved: {bg_path}")

    # 5. Android Monochrome (1024x1024)
    mono = create_monochrome_icon(1024)
    mono_path = os.path.join(OUTPUT_DIR, "android-icon-monochrome.png")
    mono.save(mono_path, "PNG")
    print(f"Saved: {mono_path}")

    # 6. Favicon (48x48)
    fav = icon.resize((48, 48), Image.Resampling.LANCZOS)
    fav_path = os.path.join(OUTPUT_DIR, "favicon.png")
    fav.save(fav_path, "PNG")
    print(f"Saved: {fav_path}")

    # 7. Also create a dedicated app logo badge
    logo_path = os.path.join(OUTPUT_DIR, "devcircle-logo.png")
    icon.save(logo_path, "PNG")
    print(f"Saved: {logo_path}")

    print("All DevCircle mobile icons successfully generated!")

if __name__ == "__main__":
    main()
