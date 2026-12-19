"""Defocus the top of one rendered shot (hides background signage behind the banner header)."""
import subprocess, sys, numpy as np
from PIL import Image, ImageFilter
src, dst = sys.argv[1], sys.argv[2]
W, H = 1188, 2112
y_full, y_end = 820, 1060          # fully blurred above y_full, feathered to sharp by y_end
mask = np.zeros((H, 1), np.float32)
mask[:y_full] = 1.0
r = np.linspace(1, 0, y_end - y_full)
mask[y_full:y_end, 0] = r * r * (3 - 2 * r)
mask = mask[None] if False else mask
dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", src, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", "30", "-i", "-",
                        "-c:v", "libx264", "-crf", "12", "-pix_fmt", "yuv420p", dst], stdin=subprocess.PIPE)
n = 0
while True:
    buf = dec.stdout.read(W * H * 3)
    if len(buf) < W * H * 3: break
    im = Image.frombytes("RGB", (W, H), buf)
    bl = np.asarray(im.filter(ImageFilter.GaussianBlur(26)), np.float32) * 0.82
    a = np.asarray(im, np.float32)
    m = mask[:, :, None]
    out = a * (1 - m) + bl * m
    enc.stdin.write(out.clip(0, 255).astype(np.uint8).tobytes()); n += 1
enc.stdin.close(); enc.wait(); print("frames", n)
