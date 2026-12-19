"""Edit decision list for the Lantern Festival NYE 2027 promo (9:16, 30fps).

Timeline is locked to the music grid: track "India" (Arulo, Mixkit) at 128 BPM.
Video t=0 == music 22.54s, so the drop lands at V=7.5s (4 bars in).
"""
import os

S = "/tmp/claude-0/s/672852073575/scratchpad"
FPS = 30
BAR = 1.875
W, H = 1080, 1920
WORK_W, WORK_H = 1188, 2112  # 10% oversize for Ken Burns headroom

CLIPA = f"{S}/src/clipA.mp4"
CLIPB = f"{S}/src/clipB.mp4"
CLIPBC = f"{S}/src/clipB_clean.mp4"  # captions erased, upscaled
def stock(n): return f"{S}/stock/v/{n}.mp4"

# Grades (ffmpeg filter snippets)
G_OWN = "eq=contrast=1.06:saturation=1.08:gamma=1.04,colorbalance=rs=0.03:bs=-0.03:rh=0.03:bh=-0.04"
G_NIGHT = "eq=contrast=1.05:saturation=1.05,colorbalance=rs=0.02:bs=0.02:rh=0.05:bh=-0.05"
G_WARM = "eq=contrast=1.04:saturation=1.08,colorbalance=rm=0.03:bm=-0.04:rh=0.04:bh=-0.05"
G_CROWD = "eq=contrast=1.08:saturation=0.95,colorbalance=rs=0.05:gs=-0.04:rm=0.08:gm=-0.07:bm=-0.04:rh=0.06:gh=-0.05"
G_DAY = "eq=contrast=1.05:saturation=1.05:gamma=1.02,colorbalance=rm=0.03:bm=-0.03:rh=0.03:bh=-0.04"
G_OWNB = "eq=contrast=1.08:saturation=1.10:gamma=1.0,colorbalance=rs=0.02:bs=-0.02:rh=0.03:bh=-0.04,unsharp=5:5:0.6"
G_DRONE = "eq=gamma=1.45:contrast=1.12:saturation=1.3:brightness=0.01,colorbalance=rs=0.02:bs=0.03:rh=0.06:bh=-0.06"
G_BOKEH = "eq=contrast=1.0:saturation=1.0:brightness=-0.06,colorbalance=rm=0.04:bm=-0.02"

# id, source, src_in, out_start(bars or s), out_end, speed, crop_cx, grade, zoom(start,end), extra
# out times are in seconds on the video timeline.
b = BAR
SHOTS = [
    # --- HOOK (music build) : own clip A ---
    dict(id="s01_lantern",   src=CLIPA, src_in=4.50,  t0=0*b,  t1=1*b, cx=0.5, grade=G_OWN, zoom=(1.00, 1.07)),
    dict(id="s02_hands",     src=CLIPA, src_in=6.86,  t0=1*b,  t1=2*b, cx=0.5, grade=G_OWN, zoom=(1.07, 1.00)),
    dict(id="s03_red",       src=CLIPA, src_in=8.90,  t0=2*b,  t1=3*b, cx=0.5, grade=G_OWN, zoom=(1.00, 1.06)),
    dict(id="s04_drone",     src=CLIPA, src_in=17.95, t0=3*b,  t1=4*b, cx=0.5, grade=G_DRONE, zoom=(1.00, 1.05)),
    # --- DROP: title : own clip A ---
    dict(id="s05_girl",      src=CLIPA, src_in=13.24, t0=4*b,  t1=5*b, cx=0.5, grade=G_OWN, zoom=(1.08, 1.02)),
    dict(id="s06_release",   src=CLIPA, src_in=15.16, t0=5*b,  t1=6*b, cx=0.5, grade=G_OWN, zoom=(1.00, 1.06)),
    # --- HIGHLIGHTS checklist (8 x 1 bar) ---
    dict(id="h1_wish",       src=CLIPA, src_in=11.18, t0=6*b,  t1=7*b, cx=0.5, grade=G_OWN, zoom=(1.00, 1.06)),
    dict(id="h2_tents",      src=stock("15814-720"), src_in=0.30, t0=7*b, t1=8*b, cx=0.31, grade=G_NIGHT, zoom=(1.08, 1.00)),
    dict(id="h3a_drummer",   src=CLIPBC, src_in=6.08, t0=8*b, t1=8*b + 0.65, cx=0.5, grade=G_OWNB, zoom=(1.00, 1.03)),
    dict(id="h3b_djembe",    src=stock("45565-720"), src_in=2.00, t0=8*b + 0.65, t1=9*b, cx=0.56, grade=G_WARM, zoom=(1.00, 1.05)),
    dict(id="h4a_dj",        src=stock("42398-2160"), src_in=1.00, t0=9*b, t1=9*b + 1.125, cx=0.47, grade=G_WARM, zoom=(1.06, 1.00)),
    dict(id="h4b_crowd",     src=CLIPBC, src_in=6.85, t0=9*b + 1.125, t1=10*b, cx=0.5, grade=G_OWNB, zoom=(1.00, 1.03)),
    dict(id="h5_dinner",     src=stock("31741-720"), src_in=5.00, t0=10*b, t1=11*b, cx=0.58, grade=G_WARM, zoom=(1.00, 1.07)),
    dict(id="h6a_camping",   src=CLIPBC, src_in=7.63, t0=11*b, t1=11*b + 0.73, cx=0.5, grade=G_OWNB, zoom=(1.00, 1.03)),
    dict(id="h6b_bluetent",  src=stock("15814-720"), src_in=2.80, t0=11*b + 0.73, t1=12*b, cx=0.72, grade=G_NIGHT, zoom=(1.00, 1.06)),
    # own trail + trek footage (captions erased; banner sits over the patch, so no zoom)
    dict(id="h7a_trail",     src=CLIPBC, src_in=0.03, t0=12*b, t1=12*b + 0.97, cx=0.5, grade=G_DAY, zoom=(1.0, 1.0)),
    dict(id="h7b_trek",      src=CLIPBC, src_in=3.48, t0=12*b + 0.97, t1=13*b, cx=0.5, grade=G_DAY, zoom=(1.0, 1.0)),
    dict(id="h8_breakfast",  src=stock("14218-720"), src_in=0.80, t0=13*b, t1=14*b, cx=0.33, grade=G_DAY, zoom=(1.00, 1.06)),
    # --- CELEBRATION ---
    dict(id="c1_crowd",      src=stock("14088-720"), src_in=3.00, t0=14*b, t1=15*b, cx=0.45, grade=G_CROWD, zoom=(1.00, 1.08)),
    dict(id="c2a_hug",       src=CLIPBC, src_in=8.40, t0=15*b, t1=15*b + 0.75, cx=0.5, grade=G_OWNB, zoom=(1.00, 1.03)),
    dict(id="c2b_drone",     src=CLIPA, src_in=19.83, t0=15*b + 0.75, t1=16*b, cx=0.5, grade=G_DRONE, zoom=(1.05, 1.09)),
    dict(id="c3_stars",      src=stock("1704-2160"), src_in=0.50, t0=16*b, t1=20*b, cx=0.5, grade=G_NIGHT, zoom=(1.00, 1.10)),
    # --- PACKAGES (breakdown): own lantern footage, slowed + blurred as a bokeh bed ---
    dict(id="p1_bg",         src=CLIPA, src_in=6.86, t0=20*b, t1=24*b, cx=0.5, grade=G_BOKEH + ",gblur=sigma=16", zoom=(1.00, 1.06), speed=0.57),
    # --- CTA (drop 2) --- bookend on the opening lantern, slowed
    dict(id="z1_cta",        src=CLIPA, src_in=4.48,  t0=24*b, t1=24*b + 4.0, cx=0.5, grade=G_OWN, zoom=(1.02, 1.10), speed=0.59),
]

TOTAL = SHOTS[-1]["t1"]


def frames(t):
    return int(round(t * FPS))


for s in SHOTS:
    s.setdefault("speed", 1.0)
    s["f0"], s["f1"] = frames(s["t0"]), frames(s["t1"])
    s["n"] = s["f1"] - s["f0"]
    s["out"] = f"{S}/edit/shots/{s['id']}.mp4"

if __name__ == "__main__":
    for s in SHOTS:
        print(f"{s['id']:14s} V{s['t0']:6.3f}-{s['t1']:6.3f}  frames {s['f0']:4d}-{s['f1']:4d} n={s['n']:3d}  src {os.path.basename(s['src'])}@{s['src_in']}")
    print("TOTAL", TOTAL, frames(TOTAL))
