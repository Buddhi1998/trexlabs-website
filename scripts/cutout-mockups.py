"""Removes the plain white/light background around device mockups (only the part connected to the image edges)."""
import sys, cv2, numpy as np
src, dst = sys.argv[1], sys.argv[2]
im = cv2.imread(src, cv2.IMREAD_COLOR)
h, w = im.shape[:2]
mn = im.min(axis=2).astype(np.int16); mx = im.max(axis=2).astype(np.int16)
light = ((mn > 228) & (mx - mn < 26)).astype(np.uint8)          # near-white, nearly grey
# Below the laptops' front edge the glowing platform starts: there, any light pixel reachable from the edge is background.
base = int(h * float(sys.argv[3])) if len(sys.argv) > 3 else h
cut = int(h * float(sys.argv[4])) if len(sys.argv) > 4 else h
light[base:] = np.maximum(light[base:], (mn[base:] > 150).astype(np.uint8))
light[cut:] = 1
n, lab = cv2.connectedComponents(light, connectivity=4)
edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(edge)).astype(np.uint8)
bg = cv2.morphologyEx(bg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
alpha = (1 - bg) * 255
alpha = cv2.GaussianBlur(alpha.astype(np.uint8), (0, 0), 1.1)
# soft edge: pixels near the cut fade by how white they are
near = cv2.dilate(bg, np.ones((5, 5), np.uint8)) & (1 - bg)
whiteness = np.clip((mn - 200) / 55.0, 0, 1)
alpha = np.where(near == 1, np.minimum(alpha, (1 - whiteness * .85) * 255), alpha).astype(np.uint8)
ys, xs = np.where(alpha > 8)
y0, y1, x0, x1 = max(ys.min() - 6, 0), min(ys.max() + 6, h), max(xs.min() - 6, 0), min(xs.max() + 6, w)
out = np.dstack([im, alpha])[y0:y1, x0:x1]
cv2.imwrite(dst, out, [cv2.IMWRITE_WEBP_QUALITY, 88])
print(dst, out.shape, f"bg removed {bg.mean():.0%}")
