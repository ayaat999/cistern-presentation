"""يبني webgl/deck3d.html و webgl/deck3d_exp.html من src (يضمّن صورة الجدول 53B)."""
import base64
from pathlib import Path
ROOT = Path(__file__).resolve().parent
tbl = "data:image/png;base64," + base64.b64encode((ROOT.parent / "source" / "design" / "trace" / "s05_table53b.png").read_bytes()).decode()
for name in ["deck3d", "deck3d_exp"]:
    src = ROOT / "src" / (name + ".html")
    if not src.exists(): continue
    out = src.read_text(encoding="utf-8").replace("{{TABLE}}", tbl)
    (ROOT / (name + ".html")).write_text(out, encoding="utf-8")
    print(name + ".html", len(out) // 1024, "KB")
