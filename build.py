"""Gabungkan proyek menjadi SATU file HTML (dist/photobooth-single.html).

Berguna untuk dipublikasikan sebagai artifact/hosting statis.
Jalankan: python3 build.py
"""
import os, re

ROOT = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(ROOT, p), encoding="utf-8").read()

html = rd("index.html")
css = re.findall(r'<link rel="stylesheet" href="(css/[^"]+)">', html)
html = re.sub(r'<link rel="stylesheet" href="css/[^"]+">\n?', "", html)
html = html.replace("</head>", "<style>\n" + "\n".join(rd(c) for c in css) + "</style>\n</head>")
scripts = re.findall(r'<script src="js/(?!vendor)([^"]+)"></script>', html)
html = re.sub(r'<script src="js/(?!vendor)[^"]+"></script>\n?', "", html)
html = html.replace('<script src="js/vendor/qrcode.js"></script>',
                    '<script src="https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js"></script>')
inline = "<script>\n" + "\n".join(rd("js/" + s) for s in scripts) + "</script>\n"
html = html.replace("</body>", inline + "</body>")
os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)
out = os.path.join(ROOT, "dist", "photobooth-single.html")
open(out, "w", encoding="utf-8").write(html)
print("Selesai:", out, len(html), "bytes")
