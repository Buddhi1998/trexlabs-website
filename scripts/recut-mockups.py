"""Cleaner cut-outs for the laptop + phone mockups (public/img/proj-0*.webp -> public/img/cut/).

The originals stand on a white glossy platform that is almost the same colour as the laptop's silver base,
so colour-keying alone leaves ragged bits around the base. Here:
  - above the laptop hinge, the plain white background is removed by colour (screens have clean edges);
  - below the hinge, only two exact shapes are kept: the laptop base (a trapezoid) and the phone (a rounded
    rectangle), measured per image below;
  - a soft shadow is added under the devices so they sit naturally on dark cards.
Run: python3 scripts/recut-mockups.py
"""
import glob, cv2, numpy as np
from PIL import Image, ImageDraw, ImageFilter

# side: which side the laptop is on. TL/TR: base corner at the hinge. F: front corner of the base.
# phone: (left, right, bottom) of the phone in original pixels.
P = {
    "01": dict(side="L", hinge=(47, 385), front=(140, 477), phone=(477, 632, 467)),
    "02": dict(side="R", hinge=(612, 377), front=(522, 480), phone=(32, 187, 469)),
    "03": dict(side="L", hinge=(47, 392), front=(135, 477), phone=(467, 626, 467)),
    "04": dict(side="R", hinge=(610, 385), front=(520, 477), phone=(31, 191, 466)),
    "05": dict(side="L", hinge=(50, 380), front=(145, 472), phone=(470, 620, 467)),
    "06": dict(side="L", hinge=(57, 375), front=(165, 467), phone=(442, 617, 482)),
    "07": dict(side="R", hinge=(612, 382), front=(527, 475), phone=(36, 196, 466)),
    "08": dict(side="L", hinge=(47, 375), front=(145, 467), phone=(455, 627, 467)),
    "09": dict(side="R", hinge=(610, 370), front=(517, 467), phone=(34, 205, 485)),
}
S = 4  # supersampling for smooth shape edges


def top_alpha(im):
    """White background connected to the image edges -> transparent (for the part above the hinge)."""
    mn = im.min(axis=2).astype(np.int16)
    mx = im.max(axis=2).astype(np.int16)
    light = ((mn > 226) & (mx - mn < 28)).astype(np.uint8)
    n, lab = cv2.connectedComponents(light, connectivity=4)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge)).astype(np.uint8)
    bg = cv2.morphologyEx(bg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    a = ((1 - bg) * 255).astype(np.uint8)
    a = cv2.GaussianBlur(a, (0, 0), 0.9)
    near = cv2.dilate(bg, np.ones((5, 5), np.uint8)) & (1 - bg)
    whiteness = np.clip((mn - 200) / 55.0, 0, 1)
    return np.where(near == 1, np.minimum(a, (1 - whiteness * 0.85) * 255), a).astype(np.uint8)


def shape_mask(w, h, p):
    """Laptop base trapezoid + phone rounded rectangle, antialiased."""
    m = Image.new("L", (w * S, h * S), 0)
    d = ImageDraw.Draw(m)
    hx, hy = p["hinge"]
    fx, fy = p["front"]
    px0, px1, pb = p["phone"]
    top = hy - 12
    fb = fy + 3  # bottom of the cyan lip on the front edge
    if p["side"] == "L":
        # Behind the phone the base may extend; below the phone's bottom it must stop at the phone's edge.
        inner, edge = px0 + 40, px0 + 3
        poly = [(hx - 3, top), (inner, top), (inner, pb - 24), (edge, pb - 24), (edge, fb), (fx + 10, fb), (fx - 4, fy - 3), (hx - 1, hy + 4)]
    else:
        inner, edge = px1 - 40, px1 - 3
        poly = [(inner, top), (hx + 3, top), (hx + 1, hy + 4), (fx + 4, fy - 3), (fx - 10, fb), (edge, fb), (edge, pb - 24), (inner, pb - 24)]
    d.polygon([(x * S, y * S) for x, y in poly], fill=255)
    d.rounded_rectangle([px0 * S, (top - 200) * S, px1 * S, pb * S], radius=24 * S, fill=255)
    return np.asarray(m.resize((w, h), Image.LANCZOS)), top


for f in sorted(glob.glob("public/img/proj-0*.webp")):
    key = f.split("proj-")[1][:2]
    if key not in P:
        continue
    p = P[key]
    rgb = np.asarray(Image.open(f).convert("RGB"))
    h, w = rgb.shape[:2]
    a_top = top_alpha(rgb)
    shapes, split = shape_mask(w, h, p)
    # Blend the two methods over a few rows around the hinge so there is no seam.
    ramp = np.clip((np.arange(h) - (split - 4)) / 8.0, 0, 1)[:, None]
    a_bottom = np.minimum(np.maximum(a_top, shapes), shapes)
    alpha = (a_top * (1 - ramp) + a_bottom * ramp).astype(np.uint8)

    dev = Image.fromarray(np.dstack([rgb, alpha]), "RGBA")
    # Soft contact shadow under the base and phone.
    sh = Image.new("L", (w, h), 0)
    sd = ImageDraw.Draw(sh)
    fx, fy = p["front"]
    px0, px1, pb = p["phone"]
    x0, x1 = (min(p["hinge"][0], fx) - 6, px1 + 6) if p["side"] == "L" else (px0 - 6, max(p["hinge"][0], fx) + 6)
    sd.ellipse([x0, fy - 10, x1, fy + 22], fill=150)
    sh = sh.filter(ImageFilter.GaussianBlur(14))
    shadow = Image.new("RGBA", (w, h), (2, 6, 20, 0))
    shadow.putalpha(sh)
    out = Image.alpha_composite(shadow, dev)
    arr = np.asarray(out)
    ys, xs = np.where(arr[:, :, 3] > 6)
    y0, y1, x0, x1 = max(ys.min() - 4, 0), min(ys.max() + 4, h), max(xs.min() - 4, 0), min(xs.max() + 4, w)
    out = out.crop((x0, y0, x1, y1))
    name = f.split("/")[-1]
    out.save(f"public/img/cut/{name}", quality=88, method=6)
    print(name, out.size)
