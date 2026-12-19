"""Graphics toolkit: text sprites, pills, torn-paper banner, icons, easing, compositing."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops

S = "/tmp/claude-0/s/672852073575/scratchpad"
FONTS = f"{S}/fonts"

# Brand palette (sampled from the brochure)
CREAM = (255, 246, 230)
OLIVE = (111, 115, 20)
OLIVE_D = (74, 78, 12)
FOREST = (26, 34, 9)
ORANGE = (243, 112, 33)
GOLD = (255, 196, 92)
GOLD_L = (255, 232, 170)
EMBER = (255, 140, 40)
BLACK = (0, 0, 0)


# ---------------- fonts ----------------
def oswald(size, wght=700):
    f = ImageFont.truetype(f"{FONTS}/Oswald[wght].ttf", size)
    f.set_variation_by_axes([wght])
    return f


def poppins(size, w="SemiBold"):
    return ImageFont.truetype(f"{FONTS}/Poppins-{w}.ttf", size)


def script(size):
    return ImageFont.truetype(f"{FONTS}/KaushanScript-Regular.ttf", size)


# ---------------- easing ----------------
def clamp(x, a=0.0, b=1.0):
    return a if x < a else b if x > b else x


def e_out_cubic(p): return 1 - (1 - p) ** 3
def e_in_cubic(p): return p ** 3
def e_io_cubic(p): return 4 * p ** 3 if p < .5 else 1 - (-2 * p + 2) ** 3 / 2
def e_out_back(p, s=1.70158):
    p -= 1
    return 1 + (s + 1) * p ** 3 + s * p ** 2
def e_out_expo(p): return 1.0 if p >= 1 else 1 - 2 ** (-10 * p)


# ---------------- compositing helpers ----------------
def comp(dst, spr, x, y):
    """alpha-composite spr onto dst at integer (x,y), clipping to bounds."""
    W, H = dst.size
    w, h = spr.size
    x, y = int(round(x)), int(round(y))
    x0, y0, x1, y1 = max(0, x), max(0, y), min(W, x + w), min(H, y + h)
    if x1 <= x0 or y1 <= y0:
        return
    if (x0, y0, x1, y1) != (x, y, x + w, y + h):
        spr = spr.crop((x0 - x, y0 - y, x1 - x, y1 - y))
    dst.alpha_composite(spr, (x0, y0))


def with_alpha(spr, a):
    if a >= 0.999:
        return spr
    s = spr.copy()
    al = np.asarray(s.getchannel("A"), dtype=np.uint16)
    s.putalpha(Image.fromarray(((al * int(a * 256)) >> 8).astype(np.uint8)))
    return s


def colorize(mask_rgba, color):
    """Take alpha of an RGBA icon and fill it with color."""
    a = mask_rgba.getchannel("A")
    out = Image.new("RGBA", mask_rgba.size, color + (0,))
    out.putalpha(a)
    return out


# ---------------- text ----------------
def _measure(line, font, tracking):
    if tracking == 0:
        return font.getlength(line)
    return sum(font.getlength(c) for c in line) + tracking * (len(line) - 1)


def text_mask(text, font, tracking=0, align="center", line_h=None):
    lines = text.split("\n")
    asc, desc = font.getmetrics()
    lh = line_h or (asc + desc)
    widths = [_measure(l, font, tracking) for l in lines]
    Wt = int(max(widths)) + 8
    Ht = int(lh * (len(lines) - 1) + asc + desc) + 8
    m = Image.new("L", (Wt, Ht), 0)
    d = ImageDraw.Draw(m)
    for i, (ln, w) in enumerate(zip(lines, widths)):
        x = {"center": (Wt - w) / 2, "left": 4, "right": Wt - w - 4}[align]
        y = 4 + i * lh
        if tracking == 0:
            d.text((x, y), ln, font=font, fill=255)
        else:
            for c in ln:
                d.text((x, y), c, font=font, fill=255)
                x += font.getlength(c) + tracking
    bb = m.getbbox()
    return m.crop(bb) if bb else m


def make_text(text, font, fill=CREAM, tracking=0, align="center", line_h=None,
              glow=None, shadow=(0, 6, 14, 0.55), gradient=None, max_w=None):
    m = text_mask(text, font, tracking, align, line_h)
    if max_w and m.width > max_w:
        sc = max_w / m.width
        m = m.resize((int(m.width * sc), int(m.height * sc)), Image.LANCZOS)
    rad = 0
    if glow:
        rad = max(rad, glow[1] * 3)
    if shadow:
        rad = max(rad, shadow[2] * 3 + max(abs(shadow[0]), abs(shadow[1])))
    P = int(rad) + 6
    Wc, Hc = m.width + 2 * P, m.height + 2 * P
    big = Image.new("L", (Wc, Hc), 0)
    big.paste(m, (P, P))
    out = Image.new("RGBA", (Wc, Hc), (0, 0, 0, 0))
    if shadow:
        dx, dy, bl, al = shadow
        sh = big.filter(ImageFilter.GaussianBlur(bl)) if bl > 0 else big
        sh = ImageChops.offset(sh, dx, dy)
        layer = Image.new("RGBA", (Wc, Hc), (0, 0, 0, 0))
        layer.putalpha(sh.point(lambda v: int(v * al)))
        out = Image.alpha_composite(out, layer)
    if glow:
        col, bl, al = glow
        g = big.filter(ImageFilter.GaussianBlur(bl))
        layer = Image.new("RGBA", (Wc, Hc), col + (0,))
        layer.putalpha(g.point(lambda v: min(255, int(v * al))))
        out = Image.alpha_composite(out, layer)
    if gradient:
        top, bot = gradient
        g = np.clip((np.arange(Hc) - P) / max(1, m.height), 0, 1)[:, None]
        arr = np.zeros((Hc, Wc, 4), np.uint8)
        for c in range(3):
            arr[..., c] = (top[c] * (1 - g) + bot[c] * g).astype(np.uint8)
        arr[..., 3] = np.asarray(big)
        fl = Image.fromarray(arr, "RGBA")
    else:
        fl = Image.new("RGBA", (Wc, Hc), fill + (0,))
        fl.putalpha(big)
    return Image.alpha_composite(out, fl)


def fit_font(text, maker, size, max_w, tracking=0):
    while size > 10:
        f = maker(size)
        if max(_measure(l, f, tracking) for l in text.split("\n")) <= max_w:
            return f
        size -= 4
    return maker(size)


def rounded_box(w, h, r, fill, outline=None, ow=0, shadow=None):
    """RGBA rounded rect, optional soft drop shadow (dy, blur, alpha)."""
    P = 0 if not shadow else int(shadow[1] * 3 + abs(shadow[0]))
    Wc, Hc = w + 2 * P, h + 2 * P
    out = Image.new("RGBA", (Wc, Hc), (0, 0, 0, 0))
    if shadow:
        dy, bl, al = shadow
        m = Image.new("L", (Wc, Hc), 0)
        ImageDraw.Draw(m).rounded_rectangle([P, P + dy, P + w, P + h + dy], r, fill=int(255 * al))
        m = m.filter(ImageFilter.GaussianBlur(bl))
        sh = Image.new("RGBA", (Wc, Hc), (0, 0, 0, 0))
        sh.putalpha(m)
        out = Image.alpha_composite(out, sh)
    # supersample the box for smooth corners
    ss = 3
    box = Image.new("RGBA", (w * ss, h * ss), (0, 0, 0, 0))
    d = ImageDraw.Draw(box)
    d.rounded_rectangle([0, 0, w * ss - 1, h * ss - 1], r * ss, fill=fill,
                        outline=outline, width=ow * ss if outline else 0)
    box = box.resize((w, h), Image.LANCZOS)
    out.alpha_composite(box, (P, P))
    return out


def pill(text, font, bg, fg, padx=40, pady=16, tracking=0, shadow=(8, 16, 0.45), icon=None, icon_gap=22):
    tm = make_text(text, font, fill=fg, tracking=tracking, shadow=None)
    iw = 0
    if icon is not None:
        iw = icon.width + icon_gap
    w = tm.width + 2 * padx + iw
    h = tm.height + 2 * pady
    box = rounded_box(w, h, h // 2, bg + (255,), shadow=shadow)
    P = (box.width - w) // 2
    if icon is not None:
        comp(box, icon, P + padx, P + (h - icon.height) // 2)
    comp(box, tm, P + padx + iw, P + (h - tm.height) // 2)
    return box


# ---------------- torn paper banner ----------------
def _fractal_edge(n, rnd, amp):
    x = np.zeros(n)
    for octave, a in [(5, 0.45), (18, 0.30), (55, 0.18), (170, 0.10), (520, 0.06)]:
        pts = rnd.uniform(-1, 1, octave + 2)
        xi = np.linspace(0, octave + 1, n)
        x += np.interp(xi, np.arange(octave + 2), pts) * a
    x += rnd.uniform(-0.07, 0.07, n)
    return x * amp


def torn_strip(w, top, bot, color=OLIVE, seed=3, amp=9, rim=CREAM, shadow=(10, 14, 0.5)):
    """Full-width torn paper strip. top/bot are the edge mean y in sprite coords (before pad).
    Returns (sprite, pad) where sprite y=0 corresponds to (top - pad)."""
    rnd = np.random.RandomState(seed)
    pad = 60
    h = int(bot - top) + 2 * pad
    yy = np.arange(h)[:, None].astype(np.float32)
    te = pad + _fractal_edge(w, rnd, amp)[None, :]
    be = pad + (bot - top) + _fractal_edge(w, rnd, amp)[None, :]
    alpha = np.clip(yy - te + 0.5, 0, 1) * np.clip(be - yy + 0.5, 0, 1)
    # fibrous lighter rim where paper tore
    rw_t = (2.0 + np.abs(_fractal_edge(w, rnd, 6)))[None, :]
    rw_b = (2.0 + np.abs(_fractal_edge(w, rnd, 6)))[None, :]
    rim_m = np.clip(1 - (yy - te) / rw_t, 0, 1) + np.clip(1 - (be - yy) / rw_b, 0, 1)
    rim_m = np.clip(rim_m, 0, 1) * alpha
    # paper texture
    tex = rnd.normal(0, 1, (h, w)).astype(np.float32)
    tex = np.asarray(Image.fromarray(((tex * 30) + 128).clip(0, 255).astype(np.uint8)).filter(
        ImageFilter.GaussianBlur(1.2)), np.float32) / 128 - 1
    fib = rnd.normal(0, 1, (h // 6 + 1, w // 40 + 1)).astype(np.float32)
    fib = np.asarray(Image.fromarray(((fib * 40) + 128).clip(0, 255).astype(np.uint8)).resize((w, h), Image.BICUBIC),
                     np.float32) / 128 - 1
    shade = 1.06 - 0.12 * (yy / h)
    col = np.array(color, np.float32)[None, None, :] * (shade[..., None]) * (1 + 0.035 * tex[..., None] + 0.04 * fib[..., None])
    col = col * (1 - 0.85 * rim_m[..., None]) + np.array(rim, np.float32)[None, None, :] * 0.85 * rim_m[..., None]
    rgba = np.zeros((h, w, 4), np.uint8)
    rgba[..., :3] = col.clip(0, 255).astype(np.uint8)
    rgba[..., 3] = (alpha * 255).astype(np.uint8)
    strip = Image.fromarray(rgba, "RGBA")
    if shadow:
        dy, bl, al = shadow
        m = Image.fromarray((alpha * 255 * al).astype(np.uint8)).filter(ImageFilter.GaussianBlur(bl))
        m = ImageChops.offset(m, 0, dy)
        sh = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        sh.putalpha(m)
        strip = Image.alpha_composite(sh, strip)
    return strip, pad


# ---------------- icons ----------------
def icon(name, size, color=CREAM):
    im = Image.open(f"{S}/brand/icons/{name}.png").convert("RGBA").resize((size, size), Image.LANCZOS)
    return colorize(im, color)


def logo(height, glow=True):
    im = Image.open(f"{S}/brand/logo_white.png").convert("RGBA")
    w = int(im.width * height / im.height)
    im = im.resize((w, height), Image.LANCZOS)
    if not glow:
        return im
    P = 50
    out = Image.new("RGBA", (w + 2 * P, height + 2 * P), (0, 0, 0, 0))
    a = Image.new("L", out.size, 0)
    a.paste(im.getchannel("A"), (P, P))
    sh = a.filter(ImageFilter.GaussianBlur(14)).point(lambda v: int(v * 0.6))
    shl = Image.new("RGBA", out.size, (0, 0, 0, 0)); shl.putalpha(sh)
    gl = a.filter(ImageFilter.GaussianBlur(26)).point(lambda v: int(min(255, v * 0.55)))
    gll = Image.new("RGBA", out.size, EMBER + (0,)); gll.putalpha(gl)
    out = Image.alpha_composite(out, shl)
    out = Image.alpha_composite(out, gll)
    out.alpha_composite(im, (P, P))
    return out


def radial_scrim(W, H, cx, cy, rx, ry, alpha, color=(0, 0, 0)):
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    d = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)
    a = np.clip(1 - d, 0, 1) ** 1.4 * alpha
    arr = np.zeros((H, W, 4), np.uint8)
    arr[..., :3] = color
    arr[..., 3] = (a * 255).astype(np.uint8)
    return Image.fromarray(arr, "RGBA")


def glow_dot(r, color, core=(255, 240, 210)):
    """Soft ember sprite of radius r."""
    s = int(r * 6) | 1
    yy, xx = np.mgrid[0:s, 0:s].astype(np.float32)
    c = s / 2
    d = np.sqrt((xx - c) ** 2 + (yy - c) ** 2) / r
    halo = np.exp(-(d ** 2) / 2.2) * 0.55
    coreA = np.clip(1.2 - d, 0, 1)
    a = np.clip(halo + coreA, 0, 1)
    mix = np.clip(coreA, 0, 1)[..., None]
    rgb = np.array(color, np.float32) * (1 - mix) + np.array(core, np.float32) * mix
    arr = np.zeros((s, s, 4), np.uint8)
    arr[..., :3] = rgb.clip(0, 255).astype(np.uint8)
    arr[..., 3] = (a * 255).astype(np.uint8)
    return Image.fromarray(arr, "RGBA")
