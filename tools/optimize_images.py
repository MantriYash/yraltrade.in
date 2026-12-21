"""Shrink photos for the website.
Usage:  python optimize_images.py  <input_folder>  <output_folder>
Needs:  pip install pillow
Converts every JPG/PNG to WebP, max 1400 px wide. Rename files with clear names
first, for example hp-petrol-pump-beawar-1.jpg (lowercase, hyphens, no spaces)."""
import sys, os
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
os.makedirs(dst, exist_ok=True)
for f in os.listdir(src):
    if f.lower().endswith(('.jpg', '.jpeg', '.png')):
        im = Image.open(os.path.join(src, f)).convert('RGB')
        im.thumbnail((1400, 1400))
        out = os.path.splitext(f)[0].lower().replace(' ', '-').replace('_', '-') + '.webp'
        im.save(os.path.join(dst, out), 'WEBP', quality=72, method=6)
        print('saved', out, os.path.getsize(os.path.join(dst, out)) // 1024, 'KB')
