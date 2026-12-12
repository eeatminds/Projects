"""Render each EDL shot to a graded 9:16 intermediate at WORK size (1188x2112, 30fps)."""
import subprocess, sys, os
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(__file__))
from edl import SHOTS, FPS, WORK_W, WORK_H, S

os.makedirs(f"{S}/edit/shots", exist_ok=True)
only = set(sys.argv[1:])


def render(s):
    if only and s["id"] not in only:
        return s["id"], "skip"
    sp = s["speed"]
    src_dur = s["n"] / FPS * sp + 0.3
    cx = s["cx"]
    vf = [f"setpts=(PTS-STARTPTS)/{sp}"]
    if sp < 0.95:
        vf.append(f"minterpolate=fps={FPS}:mi_mode=mci:mc_mode=aobmc:vsbmc=1")
    else:
        vf.append(f"fps={FPS}")
    vf += [
        "crop=w='min(iw,ih*9/16)':h='min(ih,iw*16/9)':x='max(0,min(iw-ow,%f*iw-ow/2))':y='(ih-oh)/2'" % cx,
        f"scale={WORK_W}:{WORK_H}:flags=lanczos",
        s["grade"],
        "format=yuv420p",
    ]
    cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{s['src_in']:.3f}", "-t", f"{src_dur:.3f}", "-i", s["src"],
           "-an", "-vf", ",".join(vf), "-frames:v", str(s["n"]), "-c:v", "libx264", "-crf", "12",
           "-preset", "fast", s["out"]]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode:
        return s["id"], "ERR " + r.stderr[-400:]
    nf = subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v",
                         "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", s["out"]],
                        capture_output=True, text=True).stdout.strip()
    return s["id"], f"ok frames={nf}/{s['n']}"


with ThreadPoolExecutor(6) as ex:
    for sid, res in ex.map(render, SHOTS):
        print(f"{sid:14s} {res}", flush=True)
