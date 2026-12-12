"""Remove burned-in yellow captions from clip B (inpaint inside known caption boxes)
and upscale to 1080 wide. Output: src/clipB_clean.mp4 (1080x1914, 30fps)."""
import subprocess, numpy as np, cv2

S = "/tmp/claude-0/s/672852073575/scratchpad"
W, H = 360, 638
UW, UH = 1080, 1914
SC = UW / W

# (t_start, t_end, x0, x1, y0, y1) in native px, from caption detection
BOXES = [
    (0.00, 1.02, 44, 305, 206, 283),
    (0.98, 2.02, 22, 327, 206, 283),
    (3.40, 4.42, 72, 286, 204, 234),
    (5.98, 6.90, 86, 275, 413, 438),
    (6.72, 7.62, 92, 267, 375, 477),
    (7.55, 8.40, 96, 265, 394, 419),
    (8.35, 9.22, 84, 267, 96, 159),
]
KEEP = [(0.0, 1.1), (3.4, 4.45), (6.0, 9.25)]  # only these ranges get processed

raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{S}/src/clipB.mp4', '-f', 'rawvideo',
                      '-pix_fmt', 'bgr24', '-'], capture_output=True).stdout
n = len(raw) // (W * H * 3)
frames = np.frombuffer(raw, np.uint8)[:n * W * H * 3].reshape(n, H, W, 3)

enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24',
                        '-s', f'{UW}x{UH}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-crf', '10',
                        '-preset', 'medium', '-pix_fmt', 'yuv420p', f'{S}/src/clipB_clean.mp4'],
                       stdin=subprocess.PIPE)
k = np.ones((3, 3), np.uint8)
for i in range(n):
    t = i / 30.0
    f = frames[i]
    up = cv2.resize(f, (UW, UH), interpolation=cv2.INTER_LANCZOS4)
    if any(a <= t <= b for a, b in KEEP):
        mask = np.zeros((UH, UW), np.uint8)
        b_, g_, r_ = [up[..., c].astype(int) for c in range(3)]
        yellow = (r_ > 105) & (g_ > 95) & (b_ < 150) & (r_ - b_ > 38) & (g_ - b_ > 30) & (np.abs(r_ - g_) < 70)
        for (t0, t1, x0, x1, y0, y1) in BOXES:
            if t0 <= t <= t1:
                X0, X1 = int((x0 - 6) * SC), int((x1 + 6) * SC)
                Y0, Y1 = int((y0 - 6) * SC), int((y1 + 6) * SC)
                sub = yellow[Y0:Y1, X0:X1]
                mask[Y0:Y1, X0:X1] |= sub.astype(np.uint8) * 255
        if mask.any():
            mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8))
            mask = cv2.dilate(mask, np.ones((29, 29), np.uint8))
            up = cv2.inpaint(up, mask, 14, cv2.INPAINT_TELEA)
            # soften the patch so it reads as natural blur, not smear
            blur = cv2.GaussianBlur(up, (0, 0), 3)
            m3 = cv2.GaussianBlur(mask, (0, 0), 6)[..., None] / 255.0
            up = (up * (1 - m3) + blur * m3).astype(np.uint8)
            # kill residual chroma blotches: replace chroma in/around patch with heavily smoothed chroma
            ycc = cv2.cvtColor(up, cv2.COLOR_BGR2YCrCb).astype(np.float32)
            sm = cv2.GaussianBlur(ycc, (0, 0), 18)
            mw = cv2.GaussianBlur(cv2.dilate(mask, np.ones((41, 41), np.uint8)), (0, 0), 10)[..., None] / 255.0
            ycc[..., 1:] = ycc[..., 1:] * (1 - mw) + sm[..., 1:] * mw
            up = cv2.cvtColor(np.clip(ycc, 0, 255).astype(np.uint8), cv2.COLOR_YCrCb2BGR)
    enc.stdin.write(up.tobytes())
enc.stdin.close(); enc.wait()
print("done", n)
