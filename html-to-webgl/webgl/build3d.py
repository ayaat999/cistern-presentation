"""يبني webgl/deck3d.html من src/deck3d.html (يضمّن صورة الجدول 53B)."""
import base64
from pathlib import Path
ROOT = Path(__file__).resolve().parent
tbl = "data:image/png;base64," + base64.b64encode((ROOT.parent / "source" / "design" / "trace" / "s05_table53b.png").read_bytes()).decode()
out = (ROOT / "src" / "deck3d.html").read_text(encoding="utf-8").replace("{{TABLE}}", tbl)
(ROOT / "deck3d.html").write_text(out, encoding="utf-8")
print("deck3d.html", len(out) // 1024, "KB")
