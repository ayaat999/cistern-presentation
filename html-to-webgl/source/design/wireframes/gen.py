# يولّد مخططات رمادية للشرائح التسع بثلاث نسخ توزيع، على توكنات واحدة.
# التشغيل: python gen.py  -> wire_v1.html, wire_v2.html, wire_v3.html
import pathlib

TOKENS = """
:root{
  /* الأحجام: مقياس 1.333 */
  --fs-display:96px; --fs-h1:64px; --fs-h2:40px; --fs-body:28px; --fs-label:20px; --fs-caption:16px;
  --lh-tight:1.15; --lh-body:1.5;
  /* المسافات: مضاعفات 8 */
  --sp-1:8px; --sp-2:16px; --sp-3:24px; --sp-4:32px; --sp-5:48px; --sp-6:64px; --sp-7:96px; --sp-8:128px;
  /* الشبكة */
  --margin:var(--sp-7); --gutter:var(--sp-3); --cols:12; --rows:6;
  /* الألوان: أدوار، مخطط رمادي */
  --c-bg:#F4F4F2; --c-ink:#1F2328; --c-muted:#6B7177; --c-block:#D9D9D5; --c-block-2:#C6C6C1; --c-accent:#FF8A3D;
}
"""

BASE = """
*{box-sizing:border-box}
body{margin:0;background:#888;font-family:'IBM Plex Sans Arabic','IBM Plex Sans',sans-serif}
.sheet{display:grid;grid-template-columns:repeat(3,576px);gap:24px;padding:24px;direction:ltr}
.thumb{width:576px;height:324px;overflow:hidden;position:relative;background:var(--c-bg)}
.thumb .slide{transform:scale(.3);transform-origin:top left;position:absolute;left:0;top:0}
.slide{width:1920px;height:1080px;background:var(--c-bg);color:var(--c-ink);direction:rtl;
  padding:var(--margin);display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));
  grid-template-rows:repeat(var(--rows),minmax(0,1fr));column-gap:var(--gutter);row-gap:var(--gutter);position:relative}
.num{direction:ltr;unicode-bidi:isolate;text-align:right;font-family:'IBM Plex Sans';font-size:var(--fs-label);font-weight:600;letter-spacing:.16em;color:var(--c-accent);align-self:start}
.tb{display:flex;flex-direction:column;gap:var(--sp-3);min-width:0}
.t{margin:0;font-size:var(--fs-h1);line-height:var(--lh-tight);font-weight:700;white-space:pre-line}
.s{margin:0;font-size:var(--fs-h2);font-weight:600;color:var(--c-muted)}
.en{margin:0;font-family:'IBM Plex Sans';font-size:var(--fs-label);color:var(--c-muted);direction:ltr;text-align:right}
.art{background:var(--c-block);display:flex;align-items:center;justify-content:center;color:var(--c-muted);font-size:var(--fs-label);min-height:0}
.art.dark{background:var(--c-block-2)}
.arts{display:grid;gap:var(--gutter);min-height:0}
.list{display:flex;flex-direction:column;gap:var(--sp-3);margin:0;padding:0;list-style:none;font-size:var(--fs-body);line-height:var(--lh-body)}
.list li{display:flex;gap:var(--sp-3);align-items:baseline}
.list b{font-family:'IBM Plex Sans';font-size:var(--fs-label);color:var(--c-accent);min-width:var(--sp-5)}
.vals{display:flex;flex-direction:column;gap:var(--sp-5)}
.val span{display:block;font-size:var(--fs-label);color:var(--c-muted);margin-bottom:var(--sp-1)}
.val strong{font-family:'IBM Plex Sans';font-size:var(--fs-h1);font-weight:600;direction:ltr;display:block;text-align:right}
"""

SLIDES = [
    dict(t="قياس الكثافة\nبالهيدروميتر", s="ASTM D1298", en="Density by Hydrometer · ASTM D1298", kind="one"),
    dict(t="مبدأ عمل\nالهيدروميتر", s="قاعدة أرخميدس", en="How the Hydrometer Works · Archimedes’ Principle", kind="parts"),
    dict(t="التمدد الحراري\nللسوائل", s="الكتلة والحجم", en="Thermal Expansion of Liquids · Mass and Volume", kind="two"),
    dict(t="إجراء القياس", s="التسلسل المعتمد", en="Measurement Procedure · Standard Sequence", kind="steps"),
    dict(t="الجدول 53B", s="طريقة الاستخدام", en="Table 53B · How to Use", kind="table"),
    dict(t="القراءة المشاهدة\nوالكثافة عند 15°م", s="", en="Observed Reading and Density at 15°C", kind="vals"),
    dict(t="أخطاء شائعة", s="أثناء القياس", en="Common Errors · During Measurement", kind="three"),
    dict(t="التطبيق العملي", s="الجدول 53B", en="Practice · Table 53B", kind="three"),
    dict(t="الخلاصة", s="", en="Summary", kind="one"),
]
STEPS = ["مزج العينة وضبط درجة حرارتها", "نقل العينة إلى الأسطوانة وإزالة الفقاعات", "تثبيت الأسطوانة عمودياً",
         "قياس درجة الحرارة", "إنزال الهيدروميتر وتركه يطفو بحرية", "القراءة بمستوى العين"]


def title_block(d, style):
    sub = f'<p class="s">{d["s"]}</p>' if d["s"] else ""
    return f'<div class="tb" style="{style}"><h1 class="t">{d["t"]}</h1>{sub}<p class="en">{d["en"]}</p></div>'


def body(d, style):
    k = d["kind"]
    if k == "steps":
        lis = "".join(f"<li><b>0{i+1}</b>{s}</li>" for i, s in enumerate(STEPS))
        return f'<ol class="list" style="{style}">{lis}</ol>'
    if k == "vals":
        return (f'<div class="vals" style="{style}"><div class="val"><span>درجة الحرارة</span><strong>26.5 → 15 °C</strong></div>'
                f'<div class="val"><span>الكثافة</span><strong>731.0 → 741.3</strong></div></div>')
    if k == "parts":
        lis = "".join(f"<li><b>0{i+1}</b>{s}</li>" for i, s in enumerate(["الساق المدرّجة", "البصيلة", "الثقل"]))
        return f'<ol class="list" style="{style}">{lis}</ol>'
    return ""


def art(d, style, label="رسمة"):
    k = d["kind"]
    if k in ("two", "three"):
        n = 2 if k == "two" else 3
        cells = "".join(f'<div class="art">{label} {i+1}</div>' for i in range(n))
        return f'<div class="arts" style="grid-template-columns:repeat({n},minmax(0,1fr));{style}">{cells}</div>'
    lab = {"table": "صورة الجدول 53B", "vals": "زوم: سطح السائل والقراءة", "parts": "زوم: الهيدروميتر"}.get(k, label)
    return f'<div class="art" style="{style}">{lab}</div>'


def num(i, style):
    return f'<div class="num" style="{style}">0{i+1} / 09</div>'


# كل نسخة: دالة ترجع HTML الشريحة. الأعمدة بـ rtl: العمود 1 هو الأيمن.
def v1(i, d):  # تقسيم 5/7: نص يمين، رسمة يسار بكامل الارتفاع
    has_body = d["kind"] in ("steps", "vals", "parts")
    tb_rows = "2 / 4" if has_body else "2 / 6"
    out = num(i, "grid-column:1 / 6;grid-row:1")
    out += title_block(d, f"grid-column:1 / 6;grid-row:{tb_rows};justify-content:{'flex-start' if has_body else 'center'}")
    if has_body:
        out += body(d, "grid-column:1 / 6;grid-row:4 / 7;align-self:start")
    out += art(d, "grid-column:6 / 13;grid-row:1 / 7")
    return out


def v2(i, d):  # مسرح: عنوان بشريط فوك، رسمة كبيرة تحت
    has_body = d["kind"] in ("steps", "vals", "parts")
    out = num(i, "grid-column:12 / 13;grid-row:1;justify-self:end")
    sub = (f'<p class="s">{d["s"]}</p>' if d["s"] else "")
    out += (f'<div class="tb" style="grid-column:1 / 12;grid-row:1 / 3;justify-content:flex-start">'
            f'<h1 class="t" style="white-space:normal">{d["t"]}</h1>'
            f'<div style="display:flex;gap:var(--sp-4);align-items:baseline">{sub}<p class="en">{d["en"]}</p></div></div>')
    if has_body:
        out += body(d, "grid-column:1 / 5;grid-row:3 / 7;align-self:start;padding-top:var(--sp-5)")
        out += art(d, "grid-column:5 / 13;grid-row:3 / 7")
    else:
        out += art(d, "grid-column:1 / 13;grid-row:3 / 7")
    return out


def v3(i, d):  # تحريري: رسمة تنزف للحافة 2/3، نص بالثلث وعنوان تحت
    has_body = d["kind"] in ("steps", "vals", "parts")
    out = num(i, "grid-column:1 / 5;grid-row:1")
    if has_body:
        out += body(d, "grid-column:1 / 5;grid-row:1 / 4;align-self:end")
    out += title_block(d, "grid-column:1 / 5;grid-row:4 / 7;justify-content:flex-end")
    out += art(d, "grid-column:5 / 13;grid-row:1 / 7;margin:calc(-1 * var(--margin)) 0 calc(-1 * var(--margin)) calc(-1 * var(--margin))")
    return out


def page(fn, name):
    slides = "".join(f'<div class="thumb"><div class="slide">{fn(i, d)}</div></div>' for i, d in enumerate(SLIDES))
    return (f'<!doctype html><html lang="ar"><head><meta charset="utf-8"><title>{name}</title>'
            '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600&display=swap" rel="stylesheet">'
            f'<style>{TOKENS}{BASE}</style></head><body><div class="sheet">{slides}</div></body></html>')


here = pathlib.Path(__file__).parent
for fn, name in ((v1, "wire_v1"), (v2, "wire_v2"), (v3, "wire_v3")):
    (here / f"{name}.html").write_text(page(fn, name), encoding="utf-8")
print("ok")
