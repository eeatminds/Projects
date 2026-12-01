"""Original 23.4 s instrumental for the RNS Reel: 92.3 BPM desi-reggaeton / dhol-pop.

One bar = 2.6 s, matching every scene in reel.html, so cuts land on downbeats.
Bar 0 = hook (flute intro + riser), bars 1-5 groove, bar 6 build, bars 7-8 drop on the end card.
Everything is synthesised here (no samples, no third-party music), so there is nothing to license.

Usage:  python music.py            -> music.wav next to this file (48 kHz stereo, loudness-normalised to -14 LUFS)
Needs numpy + scipy.
"""
import os, subprocess, tempfile
import numpy as np
from scipy.signal import butter, sosfilt, stft, istft, fftconvolve
from scipy.io import wavfile

SR = 48000
BAR = 2.6
BEAT = BAR / 4
S16 = BAR / 16
BARS = 9
LEN = BAR * BARS                       # 23.4 s, same as the reel
N = int(LEN * SR) + SR                 # one second of tail room, trimmed at the end
rng = np.random.default_rng(7)

mix = {k: np.zeros((N, 2)) for k in ['kick', 'drums', 'dhol', 'bass', 'pad', 'pluck', 'flute', 'fx']}


def t_axis(dur):
    return np.arange(int(dur * SR)) / SR


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def filt(x, kind, f, order=2):
    wn = [v / (SR / 2) for v in f] if np.ndim(f) else f / (SR / 2)
    sos = butter(order, wn, btype=kind, output='sos')
    return sosfilt(sos, x)


def place(bus, sig, t0, gain=1.0, pan=0.0):
    i = int(round(t0 * SR))
    if i >= N or i + len(sig) <= 0:
        return
    sig = sig[:max(0, N - i)]
    if sig.ndim == 1:
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        sig = np.stack([sig * l, sig * r], 1) * np.sqrt(2)
    mix[bus][i:i + len(sig)] += sig * gain


def saw(phase):
    return 2 * (phase % 1.0) - 1


# ---------------------------------------------------------------- instruments
def kick():
    t = t_axis(0.5)
    f = 46 + 120 * np.exp(-t / 0.028)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.2)
    click = filt(rng.standard_normal(len(t)), 'highpass', 2500) * np.exp(-t / 0.004) * 0.35
    return np.tanh(1.8 * (body + click))


def snare():                                   # dembow snare / rim
    t = t_axis(0.3)
    noise = filt(rng.standard_normal(len(t)), 'bandpass', [1500, 9000]) * np.exp(-t / 0.055)
    tone = np.sin(2 * np.pi * 210 * t) * np.exp(-t / 0.035) * 0.6
    return np.tanh(1.5 * (noise + tone))


def clap():
    t = t_axis(0.35)
    env = np.zeros(len(t))
    for d in (0, 0.011, 0.023):
        j = int(d * SR)
        env[j:] += np.exp(-(t[:len(t) - j]) / 0.007)
    env += 0.7 * np.exp(-np.maximum(t - 0.03, 0) / 0.1) * (t > 0.03)
    return filt(rng.standard_normal(len(t)), 'bandpass', [900, 6000]) * env


def hat(open_=False):
    t = t_axis(0.25 if open_ else 0.06)
    return filt(rng.standard_normal(len(t)), 'highpass', 7500, 4) * np.exp(-t / (0.11 if open_ else 0.018))


def dagga():                                   # dhol bass side
    t = t_axis(0.4)
    f = 62 + 40 * np.exp(-t / 0.04)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.16)
    slap = filt(rng.standard_normal(len(t)), 'lowpass', 900) * np.exp(-t / 0.015) * 0.6
    return np.tanh(1.6 * (body + slap))


def tilli():                                   # dhol treble stick
    t = t_axis(0.18)
    tone = (np.sin(2 * np.pi * 430 * t) + 0.5 * np.sin(2 * np.pi * 680 * t)) * np.exp(-t / 0.045)
    click = filt(rng.standard_normal(len(t)), 'bandpass', [2000, 7000]) * np.exp(-t / 0.005)
    return 0.6 * tone + 0.8 * click


def bass808(m, dur):
    t = t_axis(dur + 0.08)
    f0 = mtof(m)
    f = f0 * (1 + 0.6 * np.exp(-t / 0.025))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR)
    env = np.minimum(t / 0.004, 1) * np.where(t < dur, 1.0, np.exp(-(t - dur) / 0.03))
    return np.tanh(1.5 * x) * env              # mild saturation adds harmonics phone speakers can play


def supersaw(notes, dur, cutoff, voices=5, spread=0.18):
    t = t_axis(dur)
    out = np.zeros(len(t))
    for m in notes:
        for v in range(voices):
            det = (v - (voices - 1) / 2) / ((voices - 1) / 2) * spread
            ph = mtof(m + det) * t + rng.random()
            out += saw(ph)
    out /= (len(notes) * voices) ** 0.5
    return filt(out, 'lowpass', cutoff, 2)


def pluck(m):
    t = t_axis(0.35)
    x = saw(mtof(m) * t) + 0.6 * saw(mtof(m + 0.08) * t) + 0.4 * np.sin(2 * np.pi * mtof(m + 12) * t)
    return filt(x, 'lowpass', 3200) * np.exp(-t / 0.1)


def flute(m, dur):
    t = t_axis(dur + 0.12)
    f0 = mtof(m)
    slide = 2 ** (-1 / 12 * np.exp(-t / 0.035))                 # grace slide up from a semitone below
    vib = 1 + 0.0045 * np.sin(2 * np.pi * 5.4 * t) * np.clip((t - 0.15) / 0.2, 0, 1)
    ph = np.cumsum(f0 * slide * vib) / SR
    tone = np.sin(2 * np.pi * ph) + 0.22 * np.sin(4 * np.pi * ph) + 0.07 * np.sin(6 * np.pi * ph)
    breath = filt(rng.standard_normal(len(t)), 'bandpass', [f0 * 1.5, min(f0 * 4, 20000)]) * 0.12
    env = np.minimum(t / 0.035, 1) * np.where(t < dur, 1.0, np.exp(-(t - dur) / 0.05))
    return (tone + breath * (0.6 + 0.4 * np.exp(-t / 0.08))) * env


def swept_noise(dur, f_start, f_end, shape):
    """Noise through a band that moves from f_start to f_end, amplitude curve given by shape(p)."""
    x = rng.standard_normal(int(dur * SR))
    f, tt, Z = stft(x, SR, nperseg=1024)
    p = np.clip(tt / dur, 0, 1)
    centre = f_start * (f_end / f_start) ** p
    mask = np.exp(-0.5 * (np.log2(np.maximum(f[:, None], 1) / centre[None, :]) / 0.6) ** 2)
    _, y = istft(Z * mask, SR, nperseg=1024)
    y = y[:len(x)]
    return y / (np.abs(y).max() + 1e-9) * shape(np.arange(len(y)) / len(y))


def riser(dur):
    t = t_axis(dur)
    tone = np.sin(2 * np.pi * np.cumsum(220 * 4 ** (t / dur)) / SR) * 0.25
    return swept_noise(dur, 300, 9000, lambda p: p ** 2.2) + tone * (t / dur) ** 2


def whoosh():
    return swept_noise(0.55, 600, 5000, lambda p: np.sin(np.pi * p) ** 2)


def impact():
    t = t_axis(1.8)
    boom = np.sin(2 * np.pi * np.cumsum(38 + 50 * np.exp(-t / 0.08)) / SR) * np.exp(-t / 0.6)
    crash = filt(rng.standard_normal(len(t)), 'highpass', 4000) * np.exp(-t / 0.7) * 0.35
    return np.tanh(1.4 * boom) + crash


# ---------------------------------------------------------------- song data
A_MIN, F_MAJ, C_MAJ, G_MAJ = [57, 60, 64, 69], [53, 57, 60, 65], [55, 60, 64, 67], [55, 59, 62, 67]
CHORDS = [A_MIN, F_MAJ, C_MAJ, G_MAJ, A_MIN, F_MAJ, C_MAJ, G_MAJ, C_MAJ]
ROOTS = [33, 29, 36, 31, 33, 29, 36, 31, 36]
FLUTE = {                                       # bar: [(16th position, length in 16ths, midi)]
    0: [(0, 3, 88), (3, 1, 86), (4, 2, 84), (6, 2, 86), (8, 8, 81)],
    4: [(0, 2, 81), (2, 2, 84), (4, 4, 88), (8, 2, 86), (10, 2, 84), (12, 4, 81)],
    5: [(0, 2, 84), (2, 2, 81), (4, 2, 84), (6, 2, 86), (8, 6, 88), (14, 2, 86)],
    6: [(0, 2, 84), (2, 2, 86), (4, 4, 88), (8, 2, 91), (10, 6, 88)],
    7: [(0, 2, 86), (2, 2, 88), (4, 4, 91), (8, 2, 93), (10, 2, 91), (12, 4, 88)],
    8: [(0, 2, 91), (2, 2, 88), (4, 2, 86), (6, 6, 84)],
}
DROP = (7, 8)
END_HIT = 8 * BAR + 12 * S16                    # last beat of the reel: final stab + boom

K, SN, CL, HC, HO, DG, TL = kick(), snare(), clap(), hat(), hat(True), dagga(), tilli()
kick_times = []

for b in range(BARS):
    T = b * BAR
    drop = b in DROP
    last_bar = b == BARS - 1
    stop = 12 if last_bar else 16              # drums stop at the final hit
    # pad: filtered in the intro, opens up over the song, bright in the drop
    cutoff = 700 + 1600 * (T / BAR / 9) if not drop else 5200
    padsig = filt(supersaw(CHORDS[b] if b else A_MIN, BAR if not last_bar else 12 * S16, cutoff), 'highpass', 180)
    if b == 6:                                  # build: pad opens up across the bar
        padsig = supersaw(CHORDS[b], BAR, 900) * np.linspace(0.6, 1.0, int(BAR * SR)) + filt(supersaw(CHORDS[b], BAR, 6000), 'highpass', 180) * np.linspace(0, 0.8, int(BAR * SR))
    place('pad', padsig, T, 0.32 if not drop else 0.62)
    if b == 0:
        # hook: flute intro, soft dhol, hats in the second half, riser and snare roll into the first downbeat
        for p in range(0, 16, 2):
            place('dhol', TL, T + p * S16, 0.35, 0.3)
        for p in (8, 10, 12, 14):
            place('drums', HC, T + p * S16, 0.25, -0.2)
        place('fx', riser(BAR / 2), T + BAR / 2, 0.45)
        for i, p in enumerate(range(12, 16)):
            for q in (0, 0.5):
                place('drums', SN, T + (p + q) * S16, 0.25 + 0.12 * i, 0)
    else:
        kick_stop = 8 if b == 6 else stop
        for p in (0, 4, 8, 12):
            if p < kick_stop:
                place('kick', K, T + p * S16, 1.0 if not drop else 1.1); kick_times.append(T + p * S16)
        for p in (3, 6, 11, 14):                                          # dembow
            if p < stop:
                place('drums', SN, T + p * S16, 0.55, 0.05)
        for p in (6, 14):
            if p < stop:
                place('drums', CL, T + p * S16, 0.5 if drop else 0.35, -0.05)
        for p in range(0, stop, 2 if b < 3 else 1):                       # hats: 8ths, then 16ths
            place('drums', HC, T + p * S16, (0.26 if p % 2 == 0 else 0.14) * (1.3 if drop else 1), 0.25)
        if drop:
            for p in (2, 6, 10, 14):
                if p < stop:
                    place('drums', HO, T + p * S16, 0.28, -0.3)
        if b in (3, 5) :                                                  # trap-style hat roll
            for k in range(6):
                place('drums', HC, T + (14 + k / 3) * S16, 0.2 + 0.03 * k, 0.25)
        for p in (0, 5, 8, 13):                                           # dhol chaal
            if p < stop:
                place('dhol', DG, T + p * S16, 0.6, -0.15)
        for p in range(2, stop, 4):
            place('dhol', TL, T + p * S16, 0.5, 0.35)
            if p + 1 < stop:
                place('dhol', TL, T + (p + 1) * S16, 0.22, 0.35)
        for p, ln in ((0, 3), (3, 3), (6, 2), (8, 3), (11, 3), (14, 2)):  # 808, dembow rhythm
            if p < (8 if b == 6 else stop):
                place('bass', bass808(ROOTS[b] + (12 if p == 14 else 0), ln * S16 * 0.85), T + p * S16, 0.55)
        if b >= 2:                                                        # pluck arpeggio
            ch = CHORDS[b]
            arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[2] + 12, ch[1] + 12]
            for p in range(stop):
                place('pluck', pluck(arp[p % len(arp)]), T + p * S16, 0.16 if not drop else 0.2, 0.5 if p % 2 else -0.5)
    for p, ln, m in FLUTE.get(b, []):
        place('flute', flute(m, ln * S16 * 0.92), T + p * S16, 0.42 if not drop else 0.5, 0.1)
        if drop:
            d = ln * S16 * 0.9
            place('pluck', filt(supersaw([m - 12], d, 4500, 7, 0.25), 'highpass', 300) * np.minimum(t_axis(d) / 0.01, 1) * np.exp(-t_axis(d) / 0.6), T + p * S16, 0.32)

# build into the drop, impact on it, whoosh on every wiped cut, final hit
place('fx', riser(BAR / 2), 6 * BAR + BAR / 2, 0.55)
for k, p in enumerate(range(8, 16)):
    place('drums', SN, 6 * BAR + p * S16, 0.2 + 0.05 * k, 0)
    place('drums', SN, 6 * BAR + (p + 0.5) * S16, 0.15 + 0.05 * k, 0)
place('fx', impact(), 7 * BAR, 0.9)
for cut in (2.6, 5.2, 7.8, 10.4, 13.0, 15.6):
    w = whoosh()
    pan = np.linspace(-0.8, 0.8, len(w))
    place('fx', np.stack([w * np.cos((pan + 1) * np.pi / 4), w * np.sin((pan + 1) * np.pi / 4)], 1) * np.sqrt(2), cut - 0.33, 0.3)
place('fx', impact(), END_HIT, 0.8)
place('pad', supersaw(C_MAJ + [72], 1.2, 6000) * np.exp(-t_axis(1.2) / 0.35), END_HIT, 0.7)
place('bass', bass808(36, 0.6), END_HIT, 0.7)

# ---------------------------------------------------------------- mix
t = np.arange(N) / SR
duck = np.ones(N)
for kt in kick_times:                            # sidechain pump from the kick
    m = t >= kt
    duck[m] = np.minimum(duck[m], 1 - 0.75 * np.exp(-(t[m] - kt) / 0.13))
duck = duck[:, None]


def reverb(x, decay=0.45, wet=0.25):
    ir_t = np.arange(int(1.4 * SR)) / SR
    ir = np.stack([filt(rng.standard_normal(len(ir_t)), 'lowpass', 6000) * np.exp(-ir_t / decay) for _ in range(2)], 1)
    ir /= np.sqrt((ir ** 2).sum(0))
    y = np.stack([fftconvolve(x[:, c], ir[:, c])[:N] for c in range(2)], 1)
    return x + wet * y


bus = (mix['kick'] * 0.95
       + reverb(mix['drums'], 0.3, 0.12) * 0.8
       + mix['dhol'] * 0.75
       + mix['bass'] * duck * 0.85
       + reverb(mix['pad'], 0.6, 0.3) * duck * 0.5
       + reverb(mix['pluck'], 0.4, 0.3) * duck * 0.7
       + reverb(mix['flute'], 0.55, 0.35) * 0.75
       + mix['fx'] * 0.7)
bus = filt(bus.T, 'highpass', 28).T
bus = bus[:int(LEN * SR)]
fade = int(0.25 * SR)
bus[-fade:] *= np.linspace(1, 0, fade)[:, None]
bus = np.tanh(bus / (np.abs(bus).max() + 1e-9) * 1.15) / np.tanh(1.15) * 0.9   # light glue, keeps transients

here = os.path.dirname(os.path.abspath(__file__))
with tempfile.TemporaryDirectory() as d:
    raw = os.path.join(d, 'raw.wav')
    wavfile.write(raw, SR, (bus * 32767).astype(np.int16))
    out = os.path.join(here, 'music.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.0:LRA=11', '-ar', str(SR), out], check=True)
print('wrote', out, f'{LEN:.1f}s')
