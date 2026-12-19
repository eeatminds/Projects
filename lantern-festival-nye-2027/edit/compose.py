"""Compose final video frames: shots + Ken Burns + motion graphics + embers + grain.

usage:
  python3 compose.py                 # full render -> out/video_nosound.mp4
  python3 compose.py --stills 1.0,8.2  # render PNG stills at given times -> out/still_*.png
"""
import sys, os, math, subprocess
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
from edl import SHOTS, FPS, W, H, WORK_W, WORK_H, S, BAR, TOTAL
from gfx import *

OUT = f"{S}/edit/out"
os.makedirs(OUT, exist_ok=True)
b = BAR
q = BAR / 4  # one beat

PUNCH = {"s05_girl", "s06_release", "h1_wish", "h2_tents", "h3a_drummer", "h3b_djembe", "h4a_dj", "h4b_crowd",
         "h5_dinner", "h6a_camping", "h6b_bluetent", "h8_breakfast", "c1_crowd", "c2a_hug", "c2b_drone", "z1_cta"}


# =====================================================================
# Element: a sprite with in/out animation
# =====================================================================
class El:
    def __init__(self, spr, cx, cy, t0, t1, fin="fade", din=0.3, fout="fade", dout=0.2,
                 dist=50, amt=0.35, soft=80, pulse_from=None):
        self.spr, self.cx, self.cy, self.t0, self.t1 = spr, cx, cy, t0, t1
        self.fin, self.din, self.fout, self.dout = fin, din, fout, dout
        self.dist, self.amt, self.soft, self.pulse_from = dist, amt, soft, pulse_from

    def state(self, t):
        if t < self.t0 or t >= self.t1:
            return None
        a, dx, dy, sc, wipe = 1.0, 0.0, 0.0, 1.0, 1.0
        p = clamp((t - self.t0) / self.din) if self.din > 0 else 1.0
        k = self.fin
        if k == "fade":
            a = e_out_cubic(p)
        elif k == "rise":
            e = e_out_cubic(p); a = e; dy = (1 - e) * self.dist
        elif k == "slam":
            sc = 1 + self.amt * (1 - e_out_expo(p)); a = clamp(p * 5)
        elif k == "pop":
            sc = 0.55 + 0.45 * e_out_back(p); a = clamp(p * 4)
        elif k == "zoomin":
            e = e_out_cubic(p); sc = 0.86 + 0.14 * e; a = e
        elif k == "wipe":
            wipe = e_io_cubic(p)
        elif k == "left":
            e = e_out_cubic(p); dx = -(1 - e) * self.dist; a = e
        elif k == "right":
            e = e_out_cubic(p); dx = (1 - e) * self.dist; a = e
        if self.dout > 0:
            qq = clamp((t - (self.t1 - self.dout)) / self.dout)
            if qq > 0:
                ko = self.fout
                if ko == "fade":
                    a *= 1 - qq
                elif ko == "up":
                    e = e_in_cubic(qq); a *= 1 - e; dy -= e * self.dist
                elif ko == "grow":
                    a *= 1 - qq; sc *= 1 + 0.35 * e_in_cubic(qq)
                elif ko == "shrink":
                    a *= 1 - qq; sc *= 1 - 0.25 * qq
                elif ko == "right":
                    dx += e_in_cubic(qq) * 1300
                elif ko == "left":
                    dx -= e_in_cubic(qq) * 1300
        if self.pulse_from is not None and t > self.pulse_from:
            ph = ((t - self.pulse_from) % q) / q
            sc *= 1 + 0.03 * math.exp(-ph * 6)
        return a, dx, dy, sc, wipe

    def draw(self, frame, t):
        st = self.state(t)
        if not st:
            return
        a, dx, dy, sc, wipe = st
        if a <= 0.004:
            return
        spr = self.spr
        if abs(sc - 1) > 1e-3:
            spr = spr.resize((max(1, int(spr.width * sc)), max(1, int(spr.height * sc))), Image.BICUBIC)
        if wipe < 0.999:
            w = spr.width
            edge = wipe * (w + self.soft)
            ramp = np.clip((edge - np.arange(w)) / self.soft, 0, 1).astype(np.float32)
            al = (np.asarray(spr.getchannel("A"), np.float32) * ramp[None, :]).astype(np.uint8)
            spr = spr.copy(); spr.putalpha(Image.fromarray(al))
        spr = with_alpha(spr, a)
        comp(frame, spr, self.cx + dx - spr.width / 2, self.cy + dy - spr.height / 2)


# =====================================================================
# Highlights checklist banner (persistent torn-paper strip)
# =====================================================================
HL_ITEMS = [
    "GRAND WISH\nLANTERN CEREMONY",
    "CAMPING UNDER\nTHE STARS",
    "INTERACTIVE\nDRUM CIRCLE",
    "LIVE DJ & NEW YEAR\nCOUNTDOWN",
    "BUFFET DINNER\n(VEG & NON-VEG)",
    "TENT / COTTAGE\nSTAY",
    "MORNING\nTREK",
    "COMPLIMENTARY\nBREAKFAST",
]


class Banner:
    T_IN, T_OUT = 6 * b, 14 * b
    TOP, BOT = 575, 895  # torn edge means (screen y); patch on clip B trail/trek lives inside this

    def __init__(self):
        self.strip, self.pad = torn_strip(1240, 0, self.BOT - self.TOP, seed=7)
        self.x0 = -80
        self.y0 = self.TOP - self.pad
        f = oswald(88, 600)
        self.items = [make_text(s, f, fill=CREAM, align="left", line_h=96, shadow=(0, 3, 6, 0.35), max_w=780)
                      for s in HL_ITEMS]
        cf = poppins(26, "SemiBold")
        self.counters = [make_text(f"{i + 1:02d} / 08", cf, fill=CREAM, tracking=4, shadow=None) for i in range(8)]
        self.box = self._box(96)

    def _box(self, s):
        ss = 4
        im = Image.new("RGBA", (s * ss, s * ss), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        lw = 7 * ss
        d.rounded_rectangle([lw // 2, lw // 2, s * ss - lw // 2, s * ss - lw // 2], 18 * ss, outline=CREAM, width=lw)
        return im.resize((s, s), Image.LANCZOS)

    def _check(self, s, prog):
        ss = 4
        im = Image.new("RGBA", (s * ss, s * ss), (0, 0, 0, 0))
        if prog <= 0:
            return im.resize((s, s))
        d = ImageDraw.Draw(im)
        pts = [(0.24, 0.52), (0.43, 0.71), (0.80, 0.30)]
        pts = [(x * s * ss, y * s * ss) for x, y in pts]
        L1 = math.dist(pts[0], pts[1]); L2 = math.dist(pts[1], pts[2]); L = (L1 + L2) * prog
        lw = 12 * ss
        if L <= L1:
            e = (pts[0][0] + (pts[1][0] - pts[0][0]) * L / L1, pts[0][1] + (pts[1][1] - pts[0][1]) * L / L1)
            d.line([pts[0], e], fill=GOLD, width=lw, joint="curve")
        else:
            r = (L - L1) / L2
            e = (pts[1][0] + (pts[2][0] - pts[1][0]) * r, pts[1][1] + (pts[2][1] - pts[1][1]) * r)
            d.line([pts[0], pts[1], e], fill=GOLD, width=lw, joint="curve")
        for p in [pts[0], e]:
            d.ellipse([p[0] - lw / 2, p[1] - lw / 2, p[0] + lw / 2, p[1] + lw / 2], fill=GOLD)
        return im.resize((s, s), Image.LANCZOS)

    def draw(self, frame, t):
        if t < self.T_IN or t >= self.T_OUT:
            return
        # strip slide in / out
        pin = clamp((t - self.T_IN) / 0.28)
        pout = clamp((t - (self.T_OUT - 0.24)) / 0.24)
        dx = -(1 - e_out_cubic(pin)) * 1300 + e_in_cubic(pout) * 1300
        layer = self.strip.copy()
        i = min(7, int((t - self.T_IN) / b))
        ti = self.T_IN + i * b
        lt = t - ti
        cy = self.pad + (self.BOT - self.TOP) / 2  # banner centre in layer coords
        # checkbox + animated tick
        bx = 150 - self.x0 - 48
        comp(layer, self.box, bx, cy - 48 - 2)
        comp(layer, self._check(96, clamp((lt - 0.10) / 0.22)), bx, cy - 48 - 2)
        # title text: rise in, exit up (clipped to strip core)
        spr = self.items[i]
        e = e_out_cubic(clamp(lt / 0.24))
        a = e
        oy = (1 - e) * 70
        if i < 7 and lt > b - 0.14:
            k = clamp((lt - (b - 0.14)) / 0.14)
            oy -= e_in_cubic(k) * 60; a *= 1 - k
        txt = with_alpha(spr, a)
        core = Image.new("RGBA", (layer.width, self.BOT - self.TOP - 24), (0, 0, 0, 0))
        tx = 228 - self.x0 - 6
        comp(core, txt, tx, (core.height - spr.height) / 2 + oy)
        layer.alpha_composite(core, (0, self.pad + 12))
        # counter (top right) + progress segments (bottom)
        cnt = with_alpha(self.counters[i], 0.75 * e_out_cubic(clamp(lt / 0.2)))
        comp(layer, cnt, 1010 - self.x0 - cnt.width, self.pad + 26)
        d = ImageDraw.Draw(layer)
        segw, gap = 74, 10
        sx = 1010 - self.x0 - (8 * segw + 7 * gap)
        sy = self.pad + (self.BOT - self.TOP) - 34
        for k in range(8):
            col = GOLD + (255,) if k < i or (k == i and lt > 0.1) else CREAM + (70,)
            d.rounded_rectangle([sx + k * (segw + gap), sy, sx + k * (segw + gap) + segw, sy + 7], 3, fill=col)
        comp(frame, layer, self.x0 + dx, self.y0)


# =====================================================================
# Particles: drifting lantern embers + spark bursts
# =====================================================================
EMBER_SPR = [glow_dot(r, EMBER) for r in (2.2, 3.0, 4.0, 5.5, 7.5)]
SPARK_SPR = [glow_dot(r, GOLD, core=(255, 250, 235)) for r in (1.8, 2.6, 3.6)]
_rnd = np.random.RandomState(11)
EMBERS = [dict(x=_rnd.uniform(0, W), y=_rnd.uniform(0, H + 300), v=_rnd.uniform(35, 120), amp=_rnd.uniform(10, 45),
               w=_rnd.uniform(0.4, 1.3), ph=_rnd.uniform(0, 6.28), s=_rnd.randint(0, 5), fl=_rnd.uniform(2, 6),
               th=_rnd.uniform(0, 1)) for _ in range(70)]


def ember_density(t):
    pts = [(0, 0.55), (7.4, 0.7), (7.5, 1.0), (11.2, 0.9), (11.4, 0.18), (26.2, 0.18), (26.3, 0.5), (28.1, 0.6),
           (28.2, 1.0), (30, 0.8), (33.7, 0.6), (37.5, 0.35), (44.9, 0.35), (45.0, 1.0), (49, 1.0)]
    xs, ys = zip(*pts)
    return float(np.interp(t, xs, ys))


def draw_embers(frame, t):
    dens = ember_density(t)
    for i, e in enumerate(EMBERS):
        if e["th"] > dens:
            continue
        y = (e["y"] - e["v"] * t) % (H + 300) - 150
        x = e["x"] + e["amp"] * math.sin(e["w"] * t + e["ph"])
        fl = 0.55 + 0.45 * math.sin(e["fl"] * t + e["ph"] * 3)
        spr = with_alpha(EMBER_SPR[e["s"]], 0.85 * fl)
        comp(frame, spr, x - spr.width / 2, y - spr.height / 2)


class Burst:
    def __init__(self, t0, cx, cy, n, seed, vmin=380, vmax=1250, life=(1.0, 1.9)):
        r = np.random.RandomState(seed)
        self.t0, self.cx, self.cy = t0, cx, cy
        ang = r.uniform(0, 2 * math.pi, n)
        sp = r.uniform(vmin, vmax, n)
        self.vx, self.vy = np.cos(ang) * sp, np.sin(ang) * sp - 250
        self.life = r.uniform(*life, n)
        self.s = r.randint(0, 3, n)

    def draw(self, frame, t):
        tau = t - self.t0
        if tau < 0 or tau > 2.2:
            return
        for k in range(len(self.vx)):
            if tau > self.life[k]:
                continue
            drag = (1 - math.exp(-2.2 * tau)) / 2.2
            for j, back in enumerate((0.0, 0.025, 0.05)):  # short trail
                tt = max(0, tau - back)
                dr = (1 - math.exp(-2.2 * tt)) / 2.2
                x = self.cx + self.vx[k] * dr
                y = self.cy + self.vy[k] * dr + 420 * tt * tt
                a = (1 - tau / self.life[k]) * (1.0, 0.5, 0.25)[j]
                spr = with_alpha(SPARK_SPR[self.s[k]], a)
                comp(frame, spr, x - spr.width / 2, y - spr.height / 2)


# =====================================================================
# Timeline
# =====================================================================
def build():
    E = []
    big_glow = (EMBER, 30, 0.95)
    scrim = radial_scrim(W, H, 540, 960, 760, 720, 0.55)
    full_dark = Image.new("RGBA", (W, H), (0, 0, 0, 120))

    # ---------------- HOOK ----------------
    E.append(El(scrim, 540, 960, 0.0, 5.6, fin="fade", din=0.3, fout="fade", dout=0.2))
    E.append(El(make_text("This New Year's Eve,", script(96), glow=(EMBER, 18, 0.7)), 540, 770, 0.12, 1.86,
                fin="wipe", din=0.55, fout="fade", dout=0.1))
    f = fit_font("LIGHT UP", lambda s: oswald(s, 700), 220, 900)
    E.append(El(make_text("LIGHT UP", f, glow=big_glow), 540, 935, 0.40, 1.86, fin="slam", din=0.35, amt=0.3,
                fout="fade", dout=0.1))
    E.append(El(make_text("THE SKY", f, glow=big_glow), 540, 1160, 0.60, 1.86, fin="slam", din=0.35, amt=0.3,
                fout="fade", dout=0.1))
    E.append(El(make_text("Make a wish", script(158), glow=(EMBER, 22, 0.8)), 540, 930, 1.98, 3.72,
                fin="wipe", din=0.65, fout="fade", dout=0.12))
    E.append(El(make_text("WRITE IT ON A LANTERN", poppins(34), tracking=9), 540, 1085, 2.45, 3.72,
                fin="rise", din=0.4, fout="fade", dout=0.12))
    E.append(El(make_text("& let it fly.", script(158), glow=(EMBER, 22, 0.8)), 540, 930, 3.85, 5.58,
                fin="wipe", din=0.65, fout="fade", dout=0.12))
    E.append(El(make_text("INTO THE NEW YEAR", poppins(34), tracking=9), 540, 1085, 4.3, 5.58,
                fin="rise", din=0.4, fout="fade", dout=0.12))
    # logo reveal on drone
    E.append(El(logo(440), 540, 880, 5.66, 7.5, fin="zoomin", din=0.8, fout="grow", dout=0.22))
    E.append(El(make_text("PRESENTS", poppins(32, "Medium"), tracking=16), 540, 1185, 6.25, 7.5,
                fin="rise", din=0.45, fout="grow", dout=0.22))

    # ---------------- TITLE (drop) ----------------
    T0, T1 = 4 * b, 6 * b - 0.05
    E.append(El(scrim, 540, 960, T0, T1 + 0.05, fin="fade", din=0.1, fout="fade", dout=0.2))
    E.append(El(make_text("Celebrate with Music, Adventure & Nature", script(56), glow=(EMBER, 14, 0.6), max_w=960),
                540, 640, T0 + 0.15, T1, fin="rise", din=0.4, fout="up", dout=0.18))
    ft = fit_font("FESTIVAL", lambda s: oswald(s, 700), 250, 960)
    E.append(El(make_text("LANTERN", ft, glow=(EMBER, 34, 1.0)), 540, 835, T0, T1, fin="slam", din=0.3, amt=0.5,
                fout="up", dout=0.18))
    E.append(El(make_text("FESTIVAL", ft, glow=(EMBER, 34, 1.0)), 540, 1075, T0 + q, T1, fin="slam", din=0.3,
                amt=0.5, fout="up", dout=0.18))
    E.append(El(pill("NEW YEAR'S EVE 2027", oswald(74, 600), ORANGE, CREAM, padx=46, pady=20, tracking=2),
                540, 1290, T0 + 2 * q, T1, fin="pop", din=0.35, fout="up", dout=0.18))
    E.append(El(make_text("31 DEC 2026   •   KANAKAPURA", poppins(38), tracking=5), 540, 1420, T0 + b, T1,
                fin="rise", din=0.4, fout="up", dout=0.18))

    # ---------------- HIGHLIGHTS header ----------------
    E.append(El(make_text("FESTIVAL HIGHLIGHTS", poppins(32), tracking=11, shadow=(0, 3, 10, 0.8)), 540, 520,
                6 * b + 0.1, 14 * b, fin="rise", din=0.35, fout="fade", dout=0.2))

    # ---------------- COUNTDOWN ----------------
    C0 = 14 * b
    E.append(El(scrim, 540, 960, C0, 16 * b, fin="fade", din=0.15, fout="fade", dout=0.2))
    E.append(El(make_text("THE COUNTDOWN", poppins(38), tracking=14, shadow=(0, 3, 10, 0.8)), 540, 640, C0 + 0.05,
                C0 + b, fin="rise", din=0.3, fout="fade", dout=0.15))
    fn = oswald(560, 700)
    for k, n in enumerate("321"):
        t1 = C0 + (k + 1) * q if k < 2 else C0 + b
        E.append(El(make_text(n, fn, glow=(EMBER, 40, 1.1)), 540, 1010, C0 + k * q, t1, fin="slam", din=0.22,
                    amt=0.55, fout="fade" if k < 2 else "grow", dout=0.1 if k < 2 else 0.5))
    # HAPPY NEW YEAR 2027
    N0 = 15 * b
    E.append(El(make_text("HAPPY NEW YEAR", oswald(118, 600), tracking=6, glow=(EMBER, 24, 0.9)), 540, 760,
                N0, 16 * b - 0.04, fin="slam", din=0.3, amt=0.3, fout="fade", dout=0.12))
    E.append(El(make_text("2027", oswald(420, 700), gradient=(GOLD_L, ORANGE), glow=(EMBER, 46, 1.15)), 540, 1030,
                N0 + 0.07, 16 * b - 0.04, fin="slam", din=0.35, amt=0.55, fout="fade", dout=0.12))
    # Welcome 2027 in nature (stars)
    W0 = 16 * b
    E.append(El(make_text("Welcome 2027", script(150), glow=(EMBER, 22, 0.75)), 540, 820, W0 + 0.05, 18 * b - 0.1,
                fin="wipe", din=0.75, fout="up", dout=0.25))
    E.append(El(make_text("IN NATURE", oswald(124, 600), tracking=20, glow=(EMBER, 18, 0.5)), 540, 995,
                W0 + 2 * q, 18 * b - 0.1, fin="rise", din=0.45, fout="up", dout=0.25))
    E.append(El(make_text("Celebrate under the stars", poppins(40, "Medium")), 540, 1110, W0 + 4 * q,
                18 * b - 0.1, fin="rise", din=0.45, fout="up", dout=0.25))

    # ---------------- DETAILS card ----------------
    D0, D1 = 18 * b, 20 * b
    card = rounded_box(920, 560, 44, OLIVE + (244,), outline=CREAM + (90,), ow=2, shadow=(14, 26, 0.6))
    E.append(El(card, 540, 975, D0, D1, fin="pop", din=0.4, fout="fade", dout=0.2))
    E.append(El(make_text("SAVE THE DATE", oswald(72, 600), tracking=8, shadow=None), 540, 790, D0 + 0.12, D1,
                fin="rise", din=0.35, fout="fade", dout=0.2, dist=30))
    E.append(El(rounded_box(120, 6, 3, GOLD + (255,)), 540, 858, D0 + 0.2, D1, fin="fade", din=0.3, fout="fade",
                dout=0.2))
    rows = [("calendar", "31st December 2026", poppins(50, "SemiBold")),
            ("clock", "Check-in 6:00 PM onwards", poppins(44, "Medium")),
            ("pin", "Nature Trails, Kanakapura", poppins(44, "Medium"))]
    for k, (ic, txt, fnt) in enumerate(rows):
        tm = make_text(txt, fnt, shadow=None)
        icn = icon(ic, 64, GOLD)
        rw = 64 + 26 + tm.width
        row = Image.new("RGBA", (rw, max(64, tm.height)), (0, 0, 0, 0))
        comp(row, icn, 0, (row.height - 64) / 2)
        comp(row, tm, 90, (row.height - tm.height) / 2)
        # left-align rows at x=170
        E.append(El(row, 170 + rw / 2, 950 + k * 105, D0 + (k + 1) * q, D1, fin="left", din=0.35, dist=70,
                    fout="fade", dout=0.2))

    # ---------------- PACKAGES ----------------
    P0, P1 = 20 * b, 24 * b
    E.append(El(full_dark, 540, 960, P0, P1, fin="fade", din=0.3, fout="fade", dout=0.15))
    E.append(El(make_text("CELEBRATION & STAY", oswald(86, 700), tracking=2), 540, 330, P0 + 0.05, P1,
                fin="rise", din=0.4, fout="fade", dout=0.15))
    E.append(El(make_text("PACKAGES", oswald(86, 700), tracking=10, fill=ORANGE, glow=(EMBER, 18, 0.5)), 540, 430,
                P0 + 0.2, P1, fin="rise", din=0.4, fout="fade", dout=0.15))
    pk = [("Solo Celebration Pass", "NYE celebration + buffet dinner", "₹2,500", "per person"),
          ("Children (5–11 yrs)", "Cottage stay, with parents", "₹2,600", "per person"),
          ("Family Room Stay", "Groups of 4 or 6 guests", "₹5,500", "per person"),
          ("A-Frame Cottage Stay", "4 guests per cottage", "₹6,500", "per person"),
          ("Couple Tent Package", "Tent + dinner & breakfast", "₹6,500", "per couple"),
          ("Group Tent (3 Guests)", "Tent + dinner & breakfast", "₹8,500", "for 3 persons")]
    fn_name, fn_sub, fn_price, fn_unit = poppins(40, "SemiBold"), poppins(27, "Regular"), oswald(64, 600), poppins(24, "Medium")
    for k, (name, sub, price, unit) in enumerate(pk):
        rw, rh = 968, 118
        row = rounded_box(rw, rh, 26, (20, 27, 8, 222), outline=OLIVE + (255,), ow=2)
        nm = make_text(name, fn_name, shadow=None)
        sb = make_text(sub, fn_sub, fill=(222, 214, 196), shadow=None)
        pr = make_text(price, fn_price, fill=GOLD, shadow=None)
        un = make_text(unit, fn_unit, fill=(222, 214, 196), shadow=None)
        comp(row, nm, 36, 20)
        comp(row, sb, 36, 72)
        comp(row, pr, rw - 36 - pr.width, 14)
        comp(row, un, rw - 36 - un.width, 82)
        # accent bar
        comp(row, rounded_box(8, 70, 4, ORANGE + (255,)), 14, (rh - 70) / 2)
        E.append(El(row, 540, 560 + k * 134, P0 + (k + 2) * q, P1, fin="right", din=0.38, dist=160,
                    fout="fade", dout=0.15))
    E.append(El(make_text("Kids below 5 years free (without extra bedding)", poppins(30, "Medium"),
                          fill=(235, 228, 210)), 540, 1360, P0 + 8 * q, P1, fin="rise", din=0.4, fout="fade", dout=0.15))

    # ---------------- CTA ----------------
    Z0 = 24 * b
    E.append(El(radial_scrim(W, H, 540, 940, 820, 900, 0.7), 540, 960, Z0, TOTAL + 1, fin="fade", din=0.15, dout=0))
    E.append(El(make_text("BOOK NOW", fit_font("BOOK NOW", lambda s: oswald(s, 700), 230, 940), glow=(EMBER, 36, 1.0)),
                540, 985, Z0, TOTAL + 1, fin="slam", din=0.35, amt=0.5, dout=0))
    E.append(El(logo(300), 540, 555, Z0 + q, TOTAL + 1, fin="pop", din=0.4, dout=0))
    E.append(El(pill("LIMITED SLOTS", oswald(54, 600), ORANGE, CREAM, padx=40, pady=16, tracking=5), 540, 805,
                Z0 + 2 * q, TOTAL + 1, fin="pop", din=0.35, dout=0))
    ph_icon = Image.new("RGBA", (92, 92), (0, 0, 0, 0))
    comp(ph_icon, rounded_box(92, 92, 46, OLIVE + (255,)), 0, 0)
    comp(ph_icon, icon("phone", 52, CREAM), 20, 20)
    E.append(El(pill("+91 94296 92788", oswald(84, 600), CREAM, FOREST, padx=26, pady=20, tracking=2, icon=ph_icon,
                     icon_gap=26), 540, 1200, Z0 + 3 * q, TOTAL + 1, fin="pop", din=0.4, dout=0, pulse_from=Z0 + 4 * q))
    E.append(El(make_text("31 Dec 2026  •  Nature Trails, Kanakapura", poppins(36, "Medium")), 540, 1350,
                Z0 + 5 * q, TOTAL + 1, fin="rise", din=0.45, dout=0))
    return E


ELEMENTS = None
BANNER = None
BURSTS = [Burst(15 * b, 540, 1030, 90, 5), Burst(24 * b, 540, 985, 60, 9, vmin=300, vmax=1000)]
FLASHES = [(4 * b, 0.85, 0.32), (15 * b, 0.95, 0.45), (24 * b, 0.8, 0.35), (6 * b, 0.25, 0.15), (14 * b, 0.3, 0.15),
           (16 * b, 0.35, 0.25), (20 * b, 0.2, 0.2)]

# vignette + grain
_yy, _xx = np.mgrid[0:H, 0:W].astype(np.float32)
_d = np.sqrt(((_xx - W / 2) / (W * 0.62)) ** 2 + ((_yy - H / 2) / (H * 0.58)) ** 2)
VIG = (np.clip(1 - 0.42 * np.clip(_d - 0.45, 0, 1) ** 1.6, 0, 1) * 256).astype(np.uint16)[..., None]
_g = np.random.RandomState(3)
GRAIN = []
for _ in range(8):
    n = _g.normal(0, 1, (H // 2, W // 2)).astype(np.float32)
    n = np.asarray(Image.fromarray(((n * 40) + 128).clip(0, 255).astype(np.uint8)).resize((W, H), Image.BILINEAR),
                   np.int16) - 128
    GRAIN.append((n * 0.16).astype(np.int16)[..., None])


def shot_at(fi):
    for s in SHOTS:
        if s["f0"] <= fi < s["f1"]:
            return s
    return SHOTS[-1]


def base_frame(s, work, j):
    """Ken Burns + punch-in from a WORK-sized frame -> W x H PIL RGB."""
    p = j / max(1, s["n"] - 1)
    z0, z1 = s["zoom"]
    z = z0 + (z1 - z0) * e_io_cubic(p) if s["n"] > 90 else z0 + (z1 - z0) * p
    if s["id"] in PUNCH:
        z *= 1 + 0.07 * (1 - e_out_cubic(clamp(j / 8)))
    cw, ch = WORK_W / z, WORK_H / z
    x0, y0 = (WORK_W - cw) / 2, (WORK_H - ch) / 2
    im = Image.fromarray(work)
    return im.resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + cw, y0 + ch))


def finish(rgba, t, fi):
    arr = np.asarray(rgba.convert("RGB")).astype(np.int16)
    fl = 0.0
    for t0, a, d in FLASHES:
        if t0 <= t < t0 + d:
            fl = max(fl, a * (1 - (t - t0) / d) ** 2)
    if fl > 0:
        arr = arr + ((255 - arr) * fl).astype(np.int16)
    arr = arr + GRAIN[fi % 8]
    return np.clip(arr, 0, 255).astype(np.uint8)


def render_frame(fi, work):
    global ELEMENTS, BANNER
    if ELEMENTS is None:
        ELEMENTS, BANNER = build(), Banner()
    t = fi / FPS
    s = shot_at(fi)
    im = base_frame(s, work, fi - s["f0"])
    arr = (np.asarray(im).astype(np.uint16) * VIG >> 8).astype(np.uint8)
    frame = Image.fromarray(arr).convert("RGBA")
    # scrims first (they're full-frame elements at index order), then embers, then the rest
    scrims = [e for e in ELEMENTS if e.spr.size == (W, H)]
    others = [e for e in ELEMENTS if e.spr.size != (W, H)]
    for e in scrims:
        e.draw(frame, t)
    draw_embers(frame, t)
    for bu in BURSTS:
        bu.draw(frame, t)
    BANNER.draw(frame, t)
    for e in others:
        e.draw(frame, t)
    return finish(frame, t, fi)


def read_work_frames(s):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", s["out"], "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                         stdout=subprocess.PIPE)
    sz = WORK_W * WORK_H * 3
    for _ in range(s["n"]):
        buf = p.stdout.read(sz)
        if len(buf) < sz:
            break
        yield np.frombuffer(buf, np.uint8).reshape(WORK_H, WORK_W, 3)
    p.stdout.close(); p.wait()


def work_frame_at(s, j):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", s["out"], "-vf", f"select=eq(n\\,{j})", "-vframes", "1",
                          "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(WORK_H, WORK_W, 3)


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "--stills":
        for ts in sys.argv[2].split(","):
            t = float(ts)
            fi = int(round(t * FPS))
            s = shot_at(fi)
            arr = render_frame(fi, work_frame_at(s, fi - s["f0"]))
            Image.fromarray(arr).save(f"{OUT}/still_{t:06.2f}.png")
            print("still", t, s["id"])
        sys.exit()

    import time
    t_start = time.time()
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                            "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "slow", "-crf", "15",
                            "-pix_fmt", "yuv420p", f"{OUT}/video_nosound.mp4"], stdin=subprocess.PIPE)
    total = int(round(TOTAL * FPS))
    fi = 0
    for s in SHOTS:
        for work in read_work_frames(s):
            enc.stdin.write(render_frame(fi, work).tobytes())
            fi += 1
            if fi % 150 == 0:
                print(f"frame {fi}/{total}  {time.time() - t_start:.0f}s", flush=True)
    enc.stdin.close(); enc.wait()
    print("done", fi, "frames", f"{time.time() - t_start:.0f}s")
