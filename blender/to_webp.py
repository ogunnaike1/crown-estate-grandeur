"""Turn rendered PNG frames into the WebP files the site loads.
usage: python blender/to_webp.py renders/build      (needs: pip install opencv-python-headless)"""
import cv2, glob, os, sys
pub = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
build = sys.argv[1]
for f in sorted(glob.glob(f"{build}/b_*.png")):
    i = int(os.path.basename(f)[2:5]); im = cv2.imread(f, -1)
    for d, w, q in (("l", 1080, 82), ("s", 860, 72)):
        os.makedirs(f"{pub}/build/{d}", exist_ok=True); h = round(w * im.shape[0] / im.shape[1])
        cv2.imwrite(f"{pub}/build/{d}/{i:02d}.webp", cv2.resize(im, (w, h), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, q])
