#!/usr/bin/env python3
"""Generate original demonstration media for the Stories Beyond Sundays prototype.

Everything here is procedural: no photographs, no real people. Each story gets an
art-directed, out-of-focus backlit silhouette scene in its own palette, then:
  - stills (portrait 9:16, landscape 16:9, two environmental "gallery" frames)
  - an Encounter clip (portrait, 540x960) with parallax motion + ambient score
  - The Story film (landscape, 960x540, ~3 min) with title card, lower third, end frame
  - WebVTT captions (EN, plus DE where a translation exists)
Usage: python3 gen_media.py [slug ...]   (no args = all)
"""
import json, math, os, random, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "media")
TMP = os.environ.get("MSYS_TMP", "/tmp/msys")
FONTS = os.environ.get("MSYS_FONTS", TMP)
os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)

def hexrgb(h):
    h = h.lstrip("#"); return np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], dtype=np.float32) / 255.0

def blur(arr, r):
    """Gaussian blur a float HxW or HxWxC array (0..1) via PIL."""
    if r <= 0: return arr
    if arr.ndim == 2:
        im = Image.fromarray(np.clip(arr * 255, 0, 255).astype(np.uint8), "L")
        return np.asarray(im.filter(ImageFilter.GaussianBlur(r)), dtype=np.float32) / 255.0
    chans = [blur(arr[..., i], r) for i in range(arr.shape[2])]
    return np.stack(chans, -1)

def radial(W, H, cx, cy, rx, ry):
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2
    return np.exp(-d)

# ---------------------------------------------------------------- scene layers
def background(W, H, st, rng, with_bokeh=True):
    p = st["palette"]; s = st["scene"]; t = s["type"]
    c1, c2, L, A = hexrgb(p["bg1"]), hexrgb(p["bg2"]), hexrgb(p["light"]), hexrgb(p["accent"])
    y = np.linspace(0, 1, H, dtype=np.float32)[:, None, None]
    img = c1 * (1 - y) + c2 * y if t in ("lake", "fog", "sun") else c1 * (0.55 + 0.45 * y) + c2 * (0.45 - 0.45 * y) * 0.6
    img = np.broadcast_to(img, (H, W, 3)).copy()
    lx = W * (0.18 if s["light"] == "left" else 0.82 if s["light"] == "right" else 0.5)
    if t == "window":
        win = np.zeros((H, W), np.float32)
        im = Image.new("L", (W, H), 0); d = ImageDraw.Draw(im)
        ww, wh = W * 0.42, H * 0.62
        x0 = lx - ww / 2; y0 = H * 0.12
        d.rectangle([x0, y0, x0 + ww, y0 + wh], fill=255)
        d.rectangle([x0 + ww * 0.48, y0, x0 + ww * 0.52, y0 + wh], fill=60)
        d.rectangle([x0, y0 + wh * 0.42, x0 + ww, y0 + wh * 0.46], fill=60)
        win = np.asarray(im, np.float32) / 255
        win = blur(win, H * 0.02) * 0.85 + blur(win, H * 0.09) * 0.6
        img = img + win[..., None] * (L * 0.95)
    elif t in ("lake", "fog", "sun"):
        hz = 0.58
        glow = radial(W, H, lx if t == "sun" else W * 0.5, H * hz, W * (0.35 if t != "fog" else 0.9), H * 0.18)
        img = img * (1 - 0.15) + glow[..., None] * L * (0.9 if t == "sun" else 0.55)
        water = (np.linspace(0, 1, H)[:, None] > hz).astype(np.float32)
        water = blur(np.broadcast_to(water, (H, W)).copy(), H * 0.01)
        img = img * (1 - 0.45 * water[..., None])
        # shimmering horizontal streaks
        streak = np.zeros((H, W), np.float32)
        for _ in range(140):
            yy = int(H * (hz + rng.random() ** 1.6 * (1 - hz)))
            xx = int(rng.normal(lx if t == "sun" else W / 2, W * 0.18)); ln = int(W * rng.uniform(0.02, 0.12))
            streak[yy:yy + 2, max(0, xx - ln):xx + ln] += rng.uniform(0.3, 1)
        img = img + blur(streak, 2.5)[..., None] * L * 0.6
        if t == "fog":
            img = img * 0.7 + 0.3 * hexrgb(p["tone"]) * (0.5 + 0.5 * y)
    elif t == "kitchen":
        img = img + radial(W, H, W * 0.5, H * 0.08, W * 0.25, H * 0.2)[..., None] * L * 0.9
    elif t == "phone":
        img = img * 0.6 + radial(W, H, W * 0.5, H * 0.95, W * 0.35, H * 0.35)[..., None] * A * 0.55
    else:
        img = img + radial(W, H, lx, H * 0.35, W * 0.45, H * 0.4)[..., None] * L * 0.35
    if with_bokeh:
        img = img + bokeh_layer(W, H, st, rng)
    return img

def bokeh_layer(W, H, st, rng, n=None):
    p = st["palette"]; t = st["scene"]["type"]
    cols = [hexrgb(p["light"]), hexrgb(p["accent"]), hexrgb(p["tone"])]
    dens = {"night": 70, "city": 90, "crowd": 110, "neon": 60, "rain": 120, "kitchen": 40, "window": 18, "phone": 25}
    n = n if n is not None else dens.get(t, 14)
    acc = np.zeros((H, W, 3), np.float32)
    for layer in (0, 1):
        im = Image.new("RGB", (W, H), (0, 0, 0)); d = ImageDraw.Draw(im)
        for _ in range(n // 2):
            r = H * (rng.uniform(0.008, 0.03) if t == "rain" else rng.uniform(0.015, 0.07)) * (1.6 if layer else 1)
            x = rng.uniform(-0.05, 1.05) * W
            y = (rng.uniform(0.0, 0.7) if t not in ("crowd",) else rng.uniform(0.1, 0.8)) * H
            c = cols[rng.integers(0, 3)] * rng.uniform(0.25, 0.8)
            d.ellipse([x - r, y - r, x + r, y + r], fill=tuple(int(v * 255) for v in c))
        a = np.asarray(im.filter(ImageFilter.GaussianBlur(H * (0.004 if layer == 0 else 0.012))), np.float32) / 255
        acc += a * (0.55 if layer else 0.8)
    return acc

def _bez(p0, p1, p2, p3, n=24):
    t = np.linspace(0, 1, n)[:, None]
    return ((1-t)**3*np.array(p0) + 3*(1-t)**2*t*np.array(p1) + 3*(1-t)*t**2*np.array(p2) + t**3*np.array(p3)).tolist()

def silhouette_mask(W, H, cx, scale=1.0, hair="short", tilt=0.0):
    """Anatomical head-and-shoulders outline built from Bezier curves (units of head half-width)."""
    S = 2
    im = Image.new("L", (W * S, H * S), 0); d = ImageDraw.Draw(im)
    hw = H * S * 0.078 * scale; X = cx * S; Y = H * S * (0.40 + (1 - scale) * 0.2)
    P = lambda x, y: (X + x * hw, Y + y * hw)
    right = _bez((0.5, 1.05), (0.55, 1.45), (0.6, 1.75), (0.75, 1.95)) + \
            _bez((0.75, 1.95), (1.3, 2.25), (2.3, 2.3), (2.85, 2.75)) + \
            _bez((2.85, 2.75), (3.25, 3.05), (3.35, 3.7), (3.45, 6.5))
    pts = [P(x, y) for x, y in right] + [P(-x, y) for x, y in reversed(right)]
    d.polygon(pts, fill=255)
    d.ellipse([*P(-1.0, -1.28), *P(1.0, 1.18)], fill=255)            # cranium + jaw
    d.ellipse([*P(-1.06, -0.1), *P(-0.82, 0.45)], fill=255)          # ears
    d.ellipse([*P(0.82, -0.1), *P(1.06, 0.45)], fill=255)
    if hair == "long":
        d.ellipse([*P(-1.18, -1.38), *P(1.18, 0.9)], fill=255)
        d.polygon([P(-1.15, 0), P(1.15, 0), P(1.35, 2.9), P(0.6, 2.6), P(-0.6, 2.6), P(-1.35, 2.9)], fill=255)
    elif hair == "curls":
        for a in np.linspace(0, 2 * np.pi, 14, endpoint=False):
            x, y = 1.08 * np.cos(a), -0.25 + 1.12 * np.sin(a)
            if y < 0.6: d.ellipse([*P(x - 0.42, y - 0.42), *P(x + 0.42, y + 0.42)], fill=255)
    elif hair == "bun":
        d.ellipse([*P(-0.42, -1.75), *P(0.42, -0.95)], fill=255)
        d.ellipse([*P(-1.04, -1.33), *P(1.04, 0.2)], fill=255)
    elif hair == "scarf":
        d.ellipse([*P(-1.2, -1.4), *P(1.2, 1.3)], fill=255)
        d.polygon([P(-1.2, 0.2), P(1.2, 0.2), P(2.2, 2.6), P(-2.2, 2.6)], fill=255)
    elif hair == "cap":
        d.ellipse([*P(-1.06, -1.4), *P(1.06, 0.1)], fill=255)
        d.polygon([P(0.2, -0.45), P(2.0, -0.3), P(2.0, -0.12), P(0.2, -0.12)], fill=255)
    else:
        d.ellipse([*P(-1.03, -1.36), *P(1.03, 0.3)], fill=255)
    if tilt:
        im = im.rotate(tilt, center=P(0, 2), resample=Image.BICUBIC)
    im = im.resize((W, H), Image.LANCZOS)
    return np.asarray(im, np.float32) / 255

def foreground(W, H, st, rng, offset=0.0):
    """RGBA float layer: the storyteller silhouette with rim light."""
    p = st["palette"]; s = st["scene"]
    if st.get("nobody"): return np.zeros((H, W, 4), np.float32)
    L = hexrgb(p["light"]); dark = hexrgb(p["bg1"]) * 0.35
    if st.get("couple"):
        m = np.maximum(silhouette_mask(W, H, W * (0.34 + offset), 0.92, "short", -5),
                       silhouette_mask(W, H, W * (0.68 + offset), 0.84, "long", 6))
    else:
        cx = W * (s["x"] + offset) if W < H else W * (0.5 + (s["x"] - 0.5) * 0.9 + offset)
        m = silhouette_mask(W, H, cx, 1.0, s["hair"], (rng.uniform(-4, 4)))
    m = blur(m, H * 0.009)
    dirx = {"left": -1, "right": 1, "front": 0}[s["light"]]
    sh = int(H * 0.012)
    shifted = np.roll(m, -dirx * sh, axis=1) if dirx else np.roll(m, sh, axis=0)
    rim = np.clip(m - shifted, 0, 1)
    if s["light"] == "front":
        rim = np.clip(m - np.roll(m, -sh, axis=0), 0, 1) * 0.6
    rimc = blur(rim, H * 0.003) * 1.6 + blur(rim, H * 0.02) * 0.8
    body = dark + (hexrgb(p["bg2"]) * 0.12) * (1 - np.linspace(0, 1, H)[:, None, None])
    rgb = np.broadcast_to(body, (H, W, 3)).copy() + rimc[..., None] * L
    glow = blur(rim, H * 0.035)[..., None] * L * 0.6  # halo beyond edge
    alpha = np.clip(m + blur(rim, H * 0.035) * 0.6, 0, 1)
    rgb = np.where(m[..., None] > 0.02, rgb, glow / np.maximum(alpha[..., None], 1e-3))
    return np.dstack([np.clip(rgb, 0, 1), alpha])

def grade(img, st, rng, grain=0.035, vignette=0.55):
    H, W, _ = img.shape
    img = np.clip(img, 0, 1.4)
    hi = np.clip(img - 0.75, 0, 1)
    img = img + blur(hi, H * 0.03) * 0.6  # halation
    v = radial(W, H, W / 2, H / 2, W * 0.9, H * 0.9)
    img = img * (1 - vignette + vignette * v[..., None])
    img = img / (1 + img * 0.35) * 1.25  # soft shoulder
    lum = img.mean(-1, keepdims=True); img = lum + (img - lum) * 1.25
    img = img * 0.96 + hexrgb(st["palette"]["bg1"]) * 0.06  # lifted blacks
    if grain:
        img = img + rng.normal(0, grain, (H, W, 1)).astype(np.float32)
    return np.clip(img, 0, 1)

def comp(bg, fg):
    a = fg[..., 3:4]
    return bg * (1 - a) + fg[..., :3] * a

def save(arr, path, q=82):
    im = Image.fromarray((np.clip(arr, 0, 1) * 255).astype(np.uint8)[..., :3])
    im.save(path, quality=q, method=5) if path.endswith(".webp") else im.save(path)

def save_rgba(arr, path):
    Image.fromarray((np.clip(arr, 0, 1) * 255).astype(np.uint8), "RGBA").save(path)

# ---------------------------------------------------------------- typography overlays
def font(name, size, wght=None):
    f = ImageFont.truetype(os.path.join(FONTS, name), size)
    if wght:
        try: f.set_variation_by_axes([wght])
        except Exception: pass
    return f

SANS = "inter-tight-latin-wght-normal.ttf"; SERIF = "instrument-serif-latin-400-normal.ttf"
SERIFI = "instrument-serif-latin-400-italic.ttf"; MONO = "geist-mono-latin-500-normal.ttf"

def wrap(d, text, f, maxw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) > maxw and cur: lines.append(cur); cur = w
        else: cur = t
    lines.append(cur); return lines

def draw_mark(d, x, y, h, fill):
    """The 'turn' symbol: a closing quote meeting an opening quote."""
    r = h * 0.2
    def comma(cx, cy, flip):
        sgn = -1 if flip else 1
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=fill)
        pts = [(cx + r * sgn, cy), (cx + r * 0.95 * sgn, cy + r * 1.6 * sgn), (cx - r * 0.6 * sgn, cy + r * 2.9 * sgn), (cx - r * 0.25 * sgn, cy + r * 1.7 * sgn), (cx + r * 0.05 * sgn, cy + r * 0.9 * sgn)]
        d.polygon(pts, fill=fill)
    g = r * 2.5
    comma(x + r, y + r, False); comma(x + r + g, y + r, False)
    comma(x + r + g * 2.3, y + h - r, True); comma(x + r + g * 3.3, y + h - r, True)

def overlays(st, W, H, prefix):
    tone = tuple(int(v * 255) for v in hexrgb(st["palette"]["tone"]))
    acc = tuple(int(v * 255) for v in hexrgb(st["palette"]["accent"]))
    # title card
    im = Image.new("RGBA", (W, H), (10, 10, 10, 150)); d = ImageDraw.Draw(im)
    fm = font(MONO, int(H * 0.026)); fs = font(SERIF, int(H * 0.085))
    d.text((W * 0.08, H * 0.2), "THE STORY  ·  " + st["name"].upper(), font=fm, fill=tone)
    yy = H * 0.3
    for ln in wrap(d, "“" + st["headline"] + "”", fs, W * 0.78):
        d.text((W * 0.08, yy), ln, font=fs, fill=(255, 255, 255)); yy += H * 0.1
    draw_mark(d, W * 0.08, H * 0.82, H * 0.05, tone)
    d.text((W * 0.17, H * 0.83), "ILLUSTRATIVE STORY — FICTIONAL DEMONSTRATION", font=font(MONO, int(H * 0.02)), fill=tone)
    im.save(f"{prefix}-title.png")
    # lower third
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rectangle([W * 0.06, H * 0.78, W * 0.06 + 3, H * 0.88], fill=acc)
    d.text((W * 0.075, H * 0.775), st["name"], font=font(SANS, int(H * 0.042), 600), fill=(255, 255, 255))
    d.text((W * 0.075, H * 0.84), f"{st['role']}  ·  {st['city']}".upper(), font=font(MONO, int(H * 0.022)), fill=tone)
    im.save(f"{prefix}-lower.png")
    # end frame
    im = Image.new("RGBA", (W, H), (14, 13, 12, 255)); d = ImageDraw.Draw(im)
    draw_mark(d, W / 2 - H * 0.075, H * 0.24, H * 0.08, acc)
    f1 = font(SERIF, int(H * 0.075)); f2 = font(SERIFI, int(H * 0.075))
    for txt, f, yy, col in (("This is my story.", f1, H * 0.42, (255, 255, 255)), ("Could it become yours?", f2, H * 0.53, tone)):
        w = d.textlength(txt, font=f); d.text(((W - w) / 2, yy), txt, font=f, fill=col)
    ft = font(MONO, int(H * 0.022)); txt = "STORIES BEYOND SUNDAYS"
    d.text(((W - d.textlength(txt, font=ft)) / 2, H * 0.8), txt, font=ft, fill=(170, 165, 158))
    im.save(f"{prefix}-end.png")

# ---------------------------------------------------------------- captions
def ts(sec):
    h = int(sec // 3600); m = int(sec % 3600 // 60); s = sec % 60
    return f"{h:02d}:{m:02d}:{s:06.3f}"

def cue_times(lines, start, total=None, gap=0.6):
    durs = [max(2.6, len(l) / 15.5) for l in lines]
    if total:
        k = (total - start - gap * len(lines)) / sum(durs); durs = [d * k for d in durs]
    out, t = [], start
    for l, dd in zip(lines, durs):
        out.append((t, t + dd, l)); t += dd + gap
    return out, t

def write_vtt(cues, path):
    with open(path, "w") as f:
        f.write("WEBVTT\n\n")
        for i, (a, b, txt) in enumerate(cues, 1):
            f.write(f"{i}\n{ts(a)} --> {ts(b)}\n{txt}\n\n")

# ---------------------------------------------------------------- audio + video
CHORDS = [[220, 277.18, 329.63, 415.3], [196, 246.94, 293.66, 369.99], [174.61, 220, 261.63, 329.63], [207.65, 261.63, 311.13, 392],
          [233.08, 293.66, 349.23, 440], [185, 233.08, 277.18, 349.23]]

def audio_expr(i):
    ch = CHORDS[i % len(CHORDS)]
    parts = [f"{0.05 / (k + 1) ** 0.3:.3f}*sin(2*PI*{f}*t)*(0.55+0.45*sin(2*PI*{0.05 + 0.03 * k:.3f}*t+{k}))" for k, f in enumerate(ch)]
    parts.append(f"0.035*sin(2*PI*{ch[0] / 2}*t)")
    return "+".join(parts)

def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode: print(r.stderr[-2500:]); raise SystemExit(1)

def video(slug, idx, W, H, dur, layers, out, extra_overlays=()):
    bg, bk, fg = layers
    inputs = ["-loop", "1", "-framerate", "24", "-i", bg, "-loop", "1", "-framerate", "24", "-i", bk, "-loop", "1", "-framerate", "24", "-i", fg]
    for p, _, _ in extra_overlays:
        inputs += ["-loop", "1", "-framerate", "24", "-i", p]
    inputs += ["-f", "lavfi", "-i", f"aevalsrc='{audio_expr(idx)}':s=44100:d={dur}"]
    D = dur
    fc = (f"[0:v]crop={W}:{H}:x='(iw-{W})*t/{D}':y='(ih-{H})/2',eq=brightness='0.025*sin(t*0.45)':eval=frame[b0];"
          f"[1:v]format=rgba[bk];[b0][bk]overlay=x='-(overlay_w-{W})*(0.15+0.7*t/{D})':y='-(overlay_h-{H})/2+8*sin(t*0.3)':format=auto,"
          f"lut=r='val':g='val':b='val'[b1];"
          f"[2:v]format=rgba[fg];[b1][fg]overlay=x='-(overlay_w-{W})*(1-t/{D})':y='(main_h-overlay_h)+4*sin(t*0.2)':format=auto[v0]")
    last = "v0"
    for k, (p, a, b) in enumerate(extra_overlays):
        n = 3 + k
        fc += (f";[{n}:v]format=rgba,fade=t=in:st={a}:d=0.8:alpha=1,fade=t=out:st={b - 0.8}:d=0.8:alpha=1[o{k}];"
               f"[{last}][o{k}]overlay=enable='between(t,{a},{b})'[v{k + 1}]")
        last = f"v{k + 1}"
    fc += f";[{last}]fade=t=in:st=0:d=1.2,fade=t=out:st={D - 1.2}:d=1.2,format=yuv420p[vout]"
    na = 3 + len(extra_overlays)
    fc += f";[{na}:a]lowpass=f=1400,aecho=0.8:0.85:240|380:0.3|0.22,afade=t=in:d=2.5,afade=t=out:st={D - 3}:d=3,volume=0.9[aout]"
    run(["ffmpeg", "-y", "-loglevel", "error", *inputs, "-filter_complex", fc, "-map", "[vout]", "-map", "[aout]", "-t", str(D),
         "-c:v", "libx264", "-preset", "medium", "-crf", "29", "-tune", "film", "-g", "48", "-c:a", "aac", "-b:a", "64k",
         "-movflags", "+faststart", out])

def build(st, idx):
    slug = st["slug"]; seed = sum(map(ord, slug)); print("→", slug, flush=True)
    rng = np.random.default_rng(seed)
    # stills
    for (W, H, tag) in ((720, 1280, "p"), (1600, 900, "l")):
        bg = blur(background(W, H, st, np.random.default_rng(seed)), H * 0.004)
        img = grade(comp(bg, foreground(W, H, st, np.random.default_rng(seed))), st, rng)
        save(img, f"{OUT}/{slug}-{tag}.webp")
    for g, sd in (("g1", 7), ("g2", 13)):
        bg = background(1200, 800, st, np.random.default_rng(seed + sd))
        bg = bg + bokeh_layer(1200, 800, st, np.random.default_rng(seed + sd * 3), 40) * 0.5
        save(grade(bg, st, rng, vignette=0.6), f"{OUT}/{slug}-{g}.webp")
    # video layers
    T = f"{TMP}/{slug}"
    def layers(W, H):
        bgW, bgH = int(W * 1.18), int(H * 1.06)
        bg = grade(background(bgW, bgH, st, np.random.default_rng(seed), with_bokeh=False), st, rng, grain=0, vignette=0.5)
        save(bg, f"{T}-{W}-bg.png")
        bk = bokeh_layer(int(W * 1.35), int(H * 1.1), st, np.random.default_rng(seed + 1))
        a = np.clip(bk.max(-1) * 1.4, 0, 1)
        save_rgba(np.dstack([np.clip(bk / np.maximum(a[..., None], 1e-3), 0, 1), a * 0.85]), f"{T}-{W}-bk.png")
        fg = foreground(int(W * 1.06), H, st, np.random.default_rng(seed))
        save_rgba(fg, f"{T}-{W}-fg.png")
        return (f"{T}-{W}-bg.png", f"{T}-{W}-bk.png", f"{T}-{W}-fg.png")
    # clip (Encounter)
    cues, end = cue_times(st["clip"], 1.5, total=st.get("encounterSec"))
    dur = round(end + 2.5, 1)
    write_vtt(cues, f"{OUT}/{slug}-clip.en.vtt")
    if st.get("clip_de"):
        write_vtt(cue_times(st["clip_de"], 1.5, total=st.get("encounterSec"))[0], f"{OUT}/{slug}-clip.de.vtt")
    video(slug, idx, 540, 960, dur, layers(540, 960), f"{OUT}/{slug}-clip.mp4")
    st["_clipDur"] = dur
    if "chapters" not in st: return {"slug": slug, "clip": dur, "film": 0}
    # film (The Story) — title card, lower third, chapters, end frame
    overlays(st, 960, 540, f"{T}")
    lines = []
    for ch in ("before", "encounter", "changed", "today"):
        lines += st["chapters"][ch]
    body_start, end_len = 7.0, 9.0
    cues, t_end = cue_times(lines, body_start, gap=3.1)
    dur = round(t_end + end_len, 1)
    write_vtt(cues, f"{OUT}/{slug}-film.en.vtt")
    video(slug, idx + 3, 960, 540, dur, layers(960, 540), f"{OUT}/{slug}-film.mp4",
          extra_overlays=((f"{T}-title.png", 0.0, 6.0), (f"{T}-lower.png", 7.5, 13.5), (f"{T}-end.png", dur - end_len + 0.5, dur)))
    st["_filmDur"] = dur
    return {"slug": slug, "clip": st["_clipDur"], "film": st["_filmDur"]}

if __name__ == "__main__":
    stories = json.load(open(os.path.join(ROOT, "content", "stories.json"))) + json.load(open(os.path.join(ROOT, "content", "extra.json")))
    want = set(sys.argv[1:])
    res = []
    for i, st in enumerate(stories):
        if want and st["slug"] not in want: continue
        res.append(build(st, i))
    man = os.path.join(OUT, "durations.json")
    old = json.load(open(man)) if os.path.exists(man) else {}
    for r in res: old[r["slug"]] = {"clip": r["clip"], "film": r["film"]}
    json.dump(old, open(man, "w"), indent=1)
    print(json.dumps(res))
