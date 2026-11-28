"""Turn the Google Fonts CSS into a self-contained stylesheet (arabic + latin subsets only, woff2 as base64)."""
import base64
import re
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
css = (HERE / "fonts.css").read_text(encoding="utf-8")
blocks = re.findall(r"/\* ([\w-]+) \*/\s*(@font-face \{.*?\})", css, re.S)
out = []
for subset, block in blocks:
    if subset not in ("arabic", "latin"):
        continue
    url = re.search(r"url\((https://[^)]+\.woff2)\)", block).group(1)
    data = urllib.request.urlopen(url).read()
    b64 = base64.b64encode(data).decode("ascii")
    out.append(block.replace(url, f"data:font/woff2;base64,{b64}"))
(HERE / "fonts.embedded.css").write_text("\n".join(out), encoding="utf-8")
print(len(out), "faces,", sum(len(x) for x in out) // 1024, "KB")
