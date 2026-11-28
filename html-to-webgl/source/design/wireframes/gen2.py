# مكتبة توزيعات متنوعة على نفس التوكنات والشبكة، وكل شريحة تاخذ توزيع يناسب محتواها.
# التشغيل: python gen2.py -> mix_a.html, mix_b.html
import pathlib
import gen  # TOKENS, BASE, SLIDES, STEPS, title_block, body, art, num

T, S, ST = gen.TOKENS, gen.BASE, gen.SLIDES

EXTRA = """
.ovl{position:absolute;inset:0;background:linear-gradient(0deg,rgba(31,35,40,.0),rgba(31,35,40,0))}
.circle{border-radius:50%;aspect-ratio:1/1;justify-self:center;align-self:center;height:100%}
.huge{font-family:'IBM Plex Sans';font-size:var(--fs-display);font-weight:600;line-height:1;direction:ltr;text-align:right}
.lab{font-size:var(--fs-label);color:var(--c-muted)}
.cap{font-size:var(--fs-label);color:var(--c-muted);text-align:center}
.bignum{font-family:'IBM Plex Sans';font-size:var(--fs-h1);color:var(--c-accent);font-weight:600}
.biglist{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--sp-5) var(--sp-6);margin:0;padding:0;list-style:none}
.biglist li{display:flex;flex-direction:column;gap:var(--sp-2);font-size:var(--fs-body);line-height:var(--lh-body);border-top:2px solid var(--c-ink);padding-top:var(--sp-3)}
"""

def tb(d, style, sub=True, center=False):
    al = "align-items:center;text-align:center;" if center else ""
    s = f'<p class="s">{d["s"]}</p>' if (sub and d["s"]) else ""
    return f'<div class="tb" style="{al}{style}"><h1 class="t">{d["t"]}</h1>{s}<p class="en" style="{"text-align:center" if center else ""}">{d["en"]}</p></div>'

n = gen.num

# ---- التوزيعات ----
def L_cover(i, d):      # A: رسمة تملي الشاشة، والعنوان كبير تحت يمين فوكها
    return (f'<div class="art" style="grid-column:1 / 13;grid-row:1 / 7;margin:calc(-1*var(--margin))">رسمة بعرض الشاشة</div>'
            + n(i, "grid-column:1 / 4;grid-row:1;position:relative")
            + f'<div class="tb" style="grid-column:1 / 7;grid-row:4 / 7;justify-content:flex-end;position:relative"><h1 class="t" style="font-size:var(--fs-display)">{d["t"]}</h1><p class="s">{d["s"]}</p><p class="en">{d["en"]}</p></div>')

def L_split(i, d):      # B: نص 5 أعمدة، رسمة 7
    return gen.v1(i, d)

def L_stage(i, d):      # C: عنوان بشريط فوك، رسمة عريضة تحت
    return gen.v2(i, d)

def L_bleed(i, d):      # D: رسمة تنزف بالثلثين
    return gen.v3(i, d)

def L_center(i, d):     # E: رسمة بالوسط والعنوان بالوسط تحتها
    return (n(i, "grid-column:1 / 3;grid-row:1")
            + gen.art(d, "grid-column:3 / 11;grid-row:1 / 5")
            + tb(d, "grid-column:2 / 12;grid-row:5 / 7;justify-content:center", center=True))

def L_circle(i, d):     # I: عدسة دائرية كبيرة، وأسماء الأجزاء حولها
    lis = "".join(f'<li><b>0{k+1}</b>{s}</li>' for k, s in enumerate(["الساق المدرّجة", "البصيلة", "الثقل"]))
    return (n(i, "grid-column:1 / 5;grid-row:1")
            + tb(d, "grid-column:1 / 5;grid-row:1 / 4;justify-content:flex-end")
            + f'<ol class="list" style="grid-column:1 / 5;grid-row:4 / 7;align-self:start;padding-top:var(--sp-5)">{lis}</ol>'
            + f'<div class="art circle" style="grid-column:5 / 13;grid-row:1 / 7">عدسة: زوم الهيدروميتر</div>')

def L_diptych(i, d):    # F2: لوحتين طويلتين، العنوان بالوسط فوك
    return (n(i, "grid-column:1 / 3;grid-row:1")
            + tb(d, "grid-column:3 / 11;grid-row:1 / 3;justify-content:flex-start", center=True)
            + '<div class="art" style="grid-column:2 / 7;grid-row:3 / 7">قبل: باردة</div>'
            + '<div class="art" style="grid-column:7 / 12;grid-row:3 / 7">بعد: حارة</div>')

def L_triptych(i, d):   # F3: ثلاث لوحات بكامل الارتفاع، والعنوان عمود يمين ضيق
    return (n(i, "grid-column:1 / 4;grid-row:1")
            + tb(d, "grid-column:1 / 4;grid-row:4 / 7;justify-content:flex-end")
            + '<div class="art" style="grid-column:4 / 7;grid-row:1 / 7">1</div>'
            + '<div class="art" style="grid-column:7 / 10;grid-row:1 / 7">2</div>'
            + '<div class="art" style="grid-column:10 / 13;grid-row:1 / 7">3</div>')

def L_listlead(i, d):   # G: اللستة هي البطل بشبكة 2×3، والرسمة شريط ضيق
    lis = "".join(f'<li><span class="bignum">0{k+1}</span>{s}</li>' for k, s in enumerate(gen.STEPS))
    return (n(i, "grid-column:1 / 4;grid-row:1")
            + f'<div class="tb" style="grid-column:1 / 10;grid-row:1 / 3;justify-content:center"><h1 class="t">{d["t"]}</h1><div style="display:flex;gap:var(--sp-4);align-items:baseline"><p class="s">{d["s"]}</p><p class="en">{d["en"]}</p></div></div>'
            + f'<ol class="biglist" style="grid-column:1 / 10;grid-row:3 / 7">{lis}</ol>'
            + '<div class="art" style="grid-column:10 / 13;grid-row:1 / 7;margin:calc(-1*var(--margin)) 0 calc(-1*var(--margin)) calc(-1*var(--margin))">رسمة</div>')

def L_data(i, d):       # H: الأرقام هي البطل
    return (n(i, "grid-column:1 / 4;grid-row:1")
            + tb(d, "grid-column:1 / 7;grid-row:1 / 3;justify-content:center")
            + '<div style="grid-column:1 / 7;grid-row:3 / 5;display:flex;flex-direction:column;justify-content:center;gap:var(--sp-2)"><span class="lab">درجة الحرارة</span><span class="huge">26.5 → 15 °C</span></div>'
            + '<div style="grid-column:1 / 7;grid-row:5 / 7;display:flex;flex-direction:column;justify-content:center;gap:var(--sp-2)"><span class="lab">الكثافة kg/m³</span><span class="huge">731.0 → <span style="color:var(--c-accent)">741.3</span></span></div>'
            + '<div class="art circle" style="grid-column:7 / 13;grid-row:2 / 7">عدسة: القراءة</div>')

def L_table(i, d):      # الجدول: صورة الجدول كبيرة بورقة، والعنوان عمود
    return (n(i, "grid-column:1 / 5;grid-row:1")
            + tb(d, "grid-column:1 / 5;grid-row:2 / 5;justify-content:center")
            + '<div class="art dark" style="grid-column:6 / 12;grid-row:1 / 7;margin:0 var(--sp-6)">صورة الجدول 53B</div>')

def L_stage3(i, d):     # C3: ثلاث رسمات بمسرح عريض وعنوان فوك
    return gen.v2(i, d)

def L_quote(i, d):      # الخلاصة: عنوان ضخم بالوسط، والرسمة صغيرة
    return (n(i, "grid-column:1 / 3;grid-row:1")
            + '<div class="art" style="grid-column:4 / 10;grid-row:1 / 5">رسمة</div>'
            + f'<div class="tb" style="grid-column:2 / 12;grid-row:5 / 7;align-items:center;justify-content:center;text-align:center"><h1 class="t" style="font-size:var(--fs-display)">{d["t"]}</h1><p class="en" style="text-align:center">{d["en"]}</p></div>')

MIX_A = [L_cover, L_circle, L_diptych, L_listlead, L_table, L_data, L_triptych, L_stage3, L_quote]
MIX_B = [L_center, L_split, L_bleed, L_listlead, L_bleed, L_data, L_stage3, L_triptych, L_cover]

def page(mix, name):
    slides = "".join(f'<div class="thumb"><div class="slide">{fn(i, d)}</div></div>' for i, (fn, d) in enumerate(zip(mix, ST)))
    return (f'<!doctype html><html lang="ar"><head><meta charset="utf-8"><title>{name}</title>'
            '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600&display=swap" rel="stylesheet">'
            f'<style>{T}{S}{EXTRA}</style></head><body><div class="sheet">{slides}</div></body></html>')

here = pathlib.Path(__file__).parent
for mix, name in ((MIX_A, "mix_a"), (MIX_B, "mix_b")):
    (here / f"{name}.html").write_text(page(mix, name), encoding="utf-8")
print("ok2")
