"""يبني webgl/deck.html من src/deck.html (يضمّن الخطوط ومسارات التدريج من deck2).
بدون وسوم html/head/body لأنه صفحة Artifact. المعاينة المحلية: preview.py"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT.parent / "source"
deck2 = (SRC / "presentation" / "src" / "deck2.html").read_text(encoding="utf-8")
hyd = re.search(r'<g stroke="#D8DDE1" stroke-width="2.5">\s*<path d="([^"]+)"', deck2).group(1)
cyl = re.search(r'<path stroke="#D8DDE1" stroke-width="2.5" d="([^"]+)"', deck2).group(1)
fonts = (SRC / "vendor" / "fonts" / "fonts.embedded.css").read_text(encoding="utf-8")

out = (ROOT / "src" / "deck.html").read_text(encoding="utf-8")
tear = (ROOT.parent.parent / "skills" / "webgl-slide-transitions" / "references" / "tear.js").read_text(encoding="utf-8")
out = out.replace("{{TEAR_JS}}", tear).replace("{{FONTS}}", fonts).replace("{{TICKS_HYD}}", hyd).replace("{{TICKS_CYL}}", cyl)
(ROOT / "deck.html").write_text(out, encoding="utf-8")
print("deck.html", len(out) // 1024, "KB")
