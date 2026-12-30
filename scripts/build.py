"""Join the source files into one index.html and zip it for itch.io.

Run: python3 scripts/build.py
"""
import base64
import pathlib
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

page = (SRC / "page.html").read_text()
font = base64.b64encode((SRC / "fonts" / "slackey-latin-400-normal.woff2").read_bytes()).decode()
game = "\n".join(f.read_text() for f in sorted(SRC.glob("[0-9]-*.js")))
html = page.replace("/*FONT*/", font).replace("/*GAME*/", game)

(ROOT / "index.html").write_text(html)
(ROOT / "dist").mkdir(exist_ok=True)
with zipfile.ZipFile(ROOT / "dist" / "ugh-evolve-itch.zip", "w", zipfile.ZIP_DEFLATED) as z:
    z.write(ROOT / "index.html", "index.html")
print(f"built index.html, {len(html) // 1024} KB")
