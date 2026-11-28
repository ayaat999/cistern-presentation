"""يبني presentation/deck2.html (توزيع A + باليت 5 + حركات RVP) من src/deck2.html.
يضمّن الخطوط وGSAP والرسمات، فالعرض يشتغل بدون إنترنت."""
import base64
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
RVP = ROOT.parent / "vendor"  # نسخة محلية من rvp_workshop/presentation/vendor
TRACE = ROOT.parent / "design" / "trace"
VENDOR = ["gsap.min.js", "DrawSVGPlugin.min.js", "MorphSVGPlugin.min.js"]

# باليت 5: Machine Oil Blue + برتقالي الورشة
REMAP = [("#1F2328", "#D8DDE1"), ("#FFFFFF", "#263544"), ("#3E5C76", "#3C5366"), ("#5B7891", "#4E6E8C"), ("#F7F4EE", "#D8DDE1")]


def third(name: str, k: int, prefix: str) -> str:
    """ثلث من رسمة 1600×900 (الأسطوانات عند 440 و800 و1160) كـ svg مستقل بألوان الباليت."""
    s = (TRACE / name).read_text(encoding="utf-8")
    body = re.search(r"<svg[^>]*>(.*)</svg>", s, re.S).group(1)
    body = re.sub(r'<rect width="1600" height="900"[^>]*/>', "", body)
    for a, b in REMAP:
        body = body.replace(a, b)
    body = re.sub(r'id="([\w-]+)"', lambda g: f'id="{prefix}{g.group(1)}"', body)
    body = re.sub(r'(href="|url\()#', lambda g: f"{g.group(1)}#{prefix}", body)
    if k < 0:  # الرسمة كاملة مع علامات الخطوات
        return (f'<svg viewBox="300 100 1000 800" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'
                f'<defs><clipPath id="{prefix}vb"><rect x="300" y="100" width="1000" height="800"></rect></clipPath></defs>'
                f'<g clip-path="url(#{prefix}vb)">{body}</g>{{{{MARKS}}}}</svg>')
    x = 260 + 360 * k
    return (f'<svg viewBox="{x} 120 360 780" preserveAspectRatio="xMidYMax meet" aria-hidden="true">'
            f'<defs><clipPath id="{prefix}vb"><rect x="{x}" y="120" width="360" height="780"></rect></clipPath></defs>'
            f'<g clip-path="url(#{prefix}vb)">{body}</g></svg>')


src = (ROOT / "src" / "deck2.html").read_text(encoding="utf-8")
table = base64.b64encode((TRACE / "s05_table53b.png").read_bytes()).decode()
rep = {
    "{{FONTS}}": (RVP / "fonts" / "fonts.embedded.css").read_text(encoding="utf-8"),
    "{{GSAP}}": "\n".join((RVP / f).read_text(encoding="utf-8") for f in VENDOR),
    "{{TABLE}}": "data:image/png;base64," + table,
}
MARKS = "".join(
    f'<g class="mk" data-k="{k}" opacity="0"><circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="#FF8A3D" stroke-width="4" stroke-dasharray="10 8"></circle>'
    f'<text x="{x + r + 14 if k == 3 else x - r - 14}" y="{y + 10}" text-anchor="{'start' if k == 3 else 'end'}" fill="#FF8A3D" font-family="IBM Plex Sans" font-size="34" font-weight="600">0{k}</text></g>'
    for k, x, y, r in [(1, 470, 178, 70), (2, 797, 560, 82), (3, 852, 550, 46)])
rep["{{S07}}"] = third("s07.svg", -1, "e-").replace("{{MARKS}}", MARKS)
for k in range(3):
    rep[f"{{{{S08_{k}}}}}"] = third("s08.svg", k, f"p{k}-")
out = src
for a, b in rep.items():
    out = out.replace(a, b)
(ROOT / "deck2.html").write_text(out, encoding="utf-8")
print("built deck2.html", len(out) // 1024, "KB")
