"""Voiceover for one reel, one clip per scene, so every scene is cut to its own line.

python3 tts.py <reel-id> [voice]   writes work/<id>.vo.wav and work/<id>.vo.json
Uses the open Kokoro model (no account needed). MODEL_DIR holds its two files.
"""
import json, os, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

MODEL_DIR = os.environ.get("MODEL_DIR", "/tmp/claude-0/s/065055972701/scratchpad/tts")
rid = sys.argv[1]
voice = sys.argv[2] if len(sys.argv) > 2 else "af_heart"
lines = json.load(open("scripts.json"))[rid]["lines"]
k = Kokoro(f"{MODEL_DIR}/kokoro-v1.0.onnx", f"{MODEL_DIR}/voices-v1.0.bin")
GAP = 0.30  # silence after each line
parts, durs, voiced = [], [], []
for line in lines:
    say = line["say"] if isinstance(line, dict) else line  # "say" spells out how to pronounce it
    x, sr = k.create(say, voice=voice, speed=1.04, lang="en-us")
    loud = np.where(np.abs(x) > 0.01)[0]
    x = x[max(0, loud[0] - int(0.05 * sr)): loud[-1] + int(0.08 * sr)]
    x = np.concatenate([np.zeros(int(0.10 * sr)), x, np.zeros(int(GAP * sr))])
    parts.append(x); durs.append(len(x) / sr); voiced.append((len(x) / sr) - GAP - 0.10)
os.makedirs("work", exist_ok=True)
sf.write(f"work/{rid}.vo.wav", np.concatenate(parts), sr)
json.dump({"durs": durs, "voiced": voiced, "lead": 0.10}, open(f"work/{rid}.vo.json", "w"))
print("RESULT:", json.dumps({"status": "succeeded", "id": rid, "seconds": round(sum(durs), 2)}))
