"""يصوّر شرائح deck2.html بكروم headless ويجمعها بلوحة.
الاستعمال: python shoot.py 3 5:1 5:3 7:3   (رقم الشريحة[:الخطوة])"""
import subprocess
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "shots2"
OUT.mkdir(exist_ok=True)
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
URL = (ROOT / "deck2.html").as_uri()

names = []
for arg in sys.argv[1:] or [str(i) for i in range(1, 10)]:
    n, _, st = arg.partition(":")
    name = f"s{n}" + (f"_{st}" if st else "")
    q = "?seek=1" + (f"&step={st}" if st else "")
    png = OUT / f"{name}.png"
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
                    r"--user-data-dir=C:\Users\ASUS\AppData\Local\Temp\chrx1",
                    "--virtual-time-budget=9000", "--window-size=1920,1080",
                    f"--screenshot={png}", f"{URL}{q}#{n}"], capture_output=True, timeout=90)
    names.append(name)
    print(name, png.exists())

cols = 3 if len(names) > 4 else 2
w, h = (640, 360) if cols == 3 else (960, 540)
rows = (len(names) + cols - 1) // cols
sheet = Image.new("RGB", (cols * (w + 10) + 10, rows * (h + 10) + 10), "#555")
for k, name in enumerate(names):
    im = Image.open(OUT / f"{name}.png").convert("RGB").resize((w, h))
    sheet.paste(im, (10 + (k % cols) * (w + 10), 10 + (k // cols) * (h + 10)))
sheet.save(OUT / "sheet.png")
print("sheet ok")
