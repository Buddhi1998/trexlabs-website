"""Smaller copies of images that are often shown small (client logos, social posters, AI product tiles).

The site offers both sizes with srcset/sizes, so each browser downloads the smallest file that is still at
least as sharp as the screen needs: identical look, fewer bytes. Re-run after adding or replacing one of
these images:  python3 scripts/make-image-variants.py
"""
import glob, json, os, re
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "img")
GROUPS = [("clients/*.webp", 0.5), ("social-*.webp", 320), ("ai-*.webp", 320)]
out = {}
for pattern, target in GROUPS:
    for f in sorted(glob.glob(os.path.join(ROOT, pattern))):
        name = os.path.relpath(f, ROOT).replace(os.sep, "/")
        if re.search(r"-\d+w\.webp$", name):  # a copy made by an earlier run
            continue
        im = Image.open(f)
        w = round(im.width * target) if isinstance(target, float) else target
        if w >= im.width * 0.8:
            continue
        h = round(im.height * w / im.width)
        small = name[: -len(".webp")] + f"-{w}w.webp"
        im.resize((w, h), Image.LANCZOS).save(os.path.join(ROOT, small), "WEBP", quality=92, method=6)
        out[name] = [[w, small], [im.width, name]]
with open(os.path.join(os.path.dirname(__file__), "..", "src", "data", "imageVariants.ts"), "w") as fh:
    fh.write("// Made by scripts/make-image-variants.py. Smaller copies of images, as [width, file] from small to full size.\n")
    fh.write("export const IMAGE_VARIANTS: Record<string, [number, string][]> = " + json.dumps(out, indent=2) + ";\n")
print(len(out), "images")
