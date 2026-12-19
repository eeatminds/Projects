"""Build the soundtrack: music cut to the edit + timed SFX, loudness-normalised to -14 LUFS."""
import subprocess, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from edl import S, BAR, TOTAL

b, q = BAR, BAR / 4
M = f"{S}/music/m205.mp3"
X = lambda n: f"{S}/sfx/s{n}.mp3"
OUT = f"{S}/edit/out"

# (file, start_sec_on_timeline, volume, extra_filter)
sfx = [
    (X(2350), 0.00, 0.35, ""),                       # sparkle on "LIGHT UP THE SKY"
    (X(2350), 5.45, 0.40, ""),                       # sparkle on logo reveal
    (X(1492), 4 * b - 1.078, 0.55, ""),              # whoosh into drop
    (X(1143), 4 * b - 0.559, 0.55, ""),              # deep impact on drop / title slam
    (X(1490), 6 * b - 0.668, 0.45, ""),              # banner whoosh in
]
sfx += [(X(3005), 6 * b + i * b + 0.12, 0.50, "") for i in range(8)]          # checklist ticks
sfx += [(X(772), 14 * b + k * q - 0.50, 0.45, "") for k in range(3)]           # 3-2-1
sfx += [
    (X(2902), 15 * b - 1.397, 0.50, ""),             # HNY impact
    (X(462), 15 * b - 0.58, 0.40, "afade=t=out:st=2.2:d=2.6"),   # crowd cheer
    (X(531), 15 * b - 0.30, 0.30, "afade=t=out:st=2.5:d=2.0"),
    (X(1489), 16 * b - 0.718, 0.30, ""),             # into stars
    (X(1490), 18 * b - 0.718, 0.30, ""),             # details card
    (X(1489), 20 * b - 0.718, 0.30, ""),             # packages
]
sfx += [(X(3005), 20 * b + (k + 2) * q + 0.05, 0.30, "") for k in range(6)]    # package rows
sfx += [
    (X(1492), 24 * b - 1.078, 0.50, ""),             # whoosh into CTA
    (X(788), 24 * b - 2.175, 0.55, ""),              # big impact on drop 2
    (X(3005), 24 * b + 3 * q + 0.05, 0.45, ""),      # phone pill pop
]

inputs = ["-i", M]
for f, *_ in sfx:
    inputs += ["-i", f]

fc = [
    "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=22.54:60.07,asetpts=PTS-STARTPTS[mA]",
    "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,atrim=67.54:79.8,asetpts=PTS-STARTPTS[mB]",
    "[mA][mB]acrossfade=d=0.03:c1=tri:c2=tri,afade=t=in:d=0.12,"
    f"afade=t=out:st={TOTAL - 1.6:.3f}:d=1.6,atrim=0:{TOTAL:.3f},volume=0.9[mus]",
]
labels = []
for i, (f, st, vol, extra) in enumerate(sfx, start=1):
    ms = max(0, int(round(st * 1000)))
    ex = (extra + ",") if extra else ""
    fc.append(f"[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo,{ex}volume={vol},adelay={ms}|{ms}[s{i}]")
    labels.append(f"[s{i}]")
fc.append(f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0:dropout_transition=0[fx]")
fc.append(f"[mus][fx]amix=inputs=2:normalize=0:dropout_transition=0,atrim=0:{TOTAL:.3f}[mix]")

raw = f"{OUT}/audio_raw.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", ";".join(fc), "-map", "[mix]",
                "-c:a", "pcm_s24le", raw], check=True)

# two-pass loudnorm to -14 LUFS / -1.5 dBTP
r = subprocess.run(["ffmpeg", "-v", "info", "-i", raw, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json",
                    "-f", "null", "-"], capture_output=True, text=True).stderr
js = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
print("measured", {k: js[k] for k in ("input_i", "input_tp", "input_lra")})
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:"
      f"measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-af", af + ",aresample=48000", "-c:a", "pcm_s16le",
                f"{OUT}/audio_mix.wav"], check=True)
print("ok", f"{OUT}/audio_mix.wav")
