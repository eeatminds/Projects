"""Original music bed + scene-change sound effects for one reel.

python3 music.py <reel-id>   reads work/<id>.timing.json, writes work/<id>.wav
Everything is synthesised here, so there is no licence to clear.
"""
import json, sys, wave
import numpy as np

SR = 44100
rid = sys.argv[1]
info = json.load(open(f"work/{rid}.timing.json"))  # written by render.mjs
total, starts = info["total"], info["starts"]
n = int(total * SR)
out = np.zeros(n + SR)
rng = np.random.default_rng(7)


def add(sig, at, gain=1.0):
    i = int(at * SR)
    if i < 0:
        sig, i = sig[-i:], 0
    j = min(len(out), i + len(sig))
    out[i:j] += sig[: j - i] * gain


def env(length, attack, decay):
    t = np.arange(int(length * SR)) / SR
    return np.minimum(t / attack, 1.0) * np.exp(-t / decay)


def kick():
    t = np.arange(int(0.32 * SR)) / SR
    f = 46 + 95 * np.exp(-t / 0.035)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.11)


def hat():
    x = rng.standard_normal(int(0.05 * SR))
    x = np.diff(x, prepend=0)  # crude high-pass
    return x * np.exp(-np.arange(len(x)) / SR / 0.012)


def clap():
    x = rng.standard_normal(int(0.16 * SR))
    x = np.diff(x, prepend=0)
    t = np.arange(len(x)) / SR
    return x * (np.exp(-t / 0.05) + 0.6 * np.exp(-np.abs(t - 0.012) / 0.004))


def impact():
    t = np.arange(int(0.5 * SR)) / SR
    return np.sin(2 * np.pi * (38 + 70 * np.exp(-t / 0.05)) * t) * np.exp(-t / 0.16)


def note(freq, length, bright=0.25):
    t = np.arange(int(length * SR)) / SR
    s = np.sin(2 * np.pi * freq * t) + bright * np.sin(4 * np.pi * freq * t) + 0.5 * bright * np.sin(6 * np.pi * freq * t)
    return s * env(length, 0.006, length / 3.5)


def whoosh(length=0.45):
    x = rng.standard_normal(int(length * SR))
    k = 220
    x = np.convolve(x, np.ones(k) / k, mode="same")  # low-pass
    x = np.diff(x, prepend=0) * 40
    ramp = np.linspace(0, 1, len(x)) ** 2.2
    return x * ramp / (np.abs(x).max() + 1e-9)


def pop():
    t = np.arange(int(0.09 * SR)) / SR
    return np.sin(2 * np.pi * (900 - 3500 * t) * t) * np.exp(-t / 0.018)


BPM = 124
beat = 60 / BPM
bar = beat * 4
# A minor: A, F, C, G (roots), one bar each.
roots = [55.0, 43.65, 65.41, 49.0]
arp = [0, 7, 12, 7, 15, 12, 7, 12]  # semitones above the root, eighth notes
k, h = kick(), hat()
b = 0
while b * beat < total:
    t0 = b * beat
    root = roots[int(t0 // bar) % 4]
    intro = t0 < bar  # first bar: no drums, so the hook lands on the drop
    if not intro:
        add(k, t0, 0.9)
        add(h, t0 + beat / 2, 0.16)
        add(h, t0 + beat / 4, 0.07)
        if b % 2 == 1:  # clap on beats 2 and 4
            add(clap(), t0, 0.32)
    add(note(root, beat * 0.95, 0.5), t0, 0.42)
    for e in range(2):
        semi = arp[(b * 2 + e) % len(arp)]
        add(note(root * 4 * 2 ** (semi / 12), beat * 0.6, 0.18), t0 + e * beat / 2, 0.10 if intro else 0.14)
    b += 1

for s in starts[1:]:
    add(whoosh(), s - 0.42, 0.5)
    add(pop(), s + 0.02, 0.35)
    add(impact(), s + 0.03, 0.55)
# Lift into the call to action.
add(whoosh(1.1), starts[-1] - 1.05, 0.7)

out = out[:n]
fade = int(0.7 * SR)
out[-fade:] *= np.linspace(1, 0, fade) ** 1.5
out = np.tanh(out * 0.9)
out = out / np.abs(out).max() * 0.85
w = wave.open(f"work/{rid}.wav", "wb")
w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print("RESULT:", json.dumps({"status": "succeeded", "id": rid, "seconds": round(total, 2)}))
