"""Builds presentation/density_workshop.html from the SVG drawings (one file, GSAP animations)."""
import re, math, base64, os
from parts import *

OUT = '../../presentation/density_workshop.html'
VB = 'viewBox="0 0 1600 900"'

def svg(body, cls='art'):
    return f'<svg class="{cls}" {VB} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{body}</svg>'

def inner(path):
    s = open(path, encoding='utf-8').read()
    s = re.sub(r'^<svg[^>]*>', '', s.strip()); s = re.sub(r'</svg>\s*$', '', s)
    return re.sub(r'<rect width="1600" height="900" fill="#F7F4EE"/>', '', s, count=1)

# ---------- slide 1: hydrometer lowered into the cylinder ----------
s1 = (cylinder_back(800, 300, 480) + f'<g id="s1-hyd">{hydrometer(800, 300, "s1")}</g>' + cylinder_front(800, 300, 480)
      + f'<path id="s1-mark" d="M786 480 H814" stroke="{O}" stroke-width="6" stroke-linecap="round" opacity="0"/>')

# ---------- slide 2: hydrometer + part names ----------
s2 = inner('s02.svg')
labels2 = [(383, 'الثقل'), (620, 'البصيلة'), (1070, 'الساق المدرّجة')]
lab2 = ''.join(f'<g class="s2-lab"><path d="M{x} 300 V{392 if x < 800 else 432}" stroke="{C}" stroke-width="3" stroke-dasharray="6 6"/>'
               f'<circle cx="{x}" cy="{392 if x < 800 else 432}" r="6" fill="{C}"/>'
               f'<text x="{x}" y="282" text-anchor="middle" class="lab">{t}</text></g>' for x, t in labels2)
s2 = f'<g id="s2-hyd">{s2}</g>{lab2}'

# ---------- slide 3: cold vs hot ----------
L, R, rim = 560, 1040, 330
right_back = cylinder_back(R, rim, 400).replace('<rect x="744" y="400"', '<rect id="s3-liq" x="744" y="400"', 1).replace('<ellipse cx="800" cy="400"', '<ellipse id="s3-top" cx="800" cy="400"', 1)
snow_arms = []
for k in range(6):
    a = math.radians(90 + 60 * k); ca, sa = math.cos(a), math.sin(a)
    snow_arms.append(f'M0 0 L{28*ca:.1f} {-28*sa:.1f}')
    bx, by = 17 * ca, -17 * sa
    for d in (1, -1):
        b = a + d * math.radians(40)
        snow_arms.append(f'M{bx:.1f} {by:.1f} L{bx+10*math.cos(b):.1f} {by-10*math.sin(b):.1f}')
snow = f'<g transform="translate({L-150} 250)" stroke="{C}" stroke-width="4" stroke-linecap="round"><path d="{" ".join(snow_arms)}"/></g>'
heat = (f'<g id="s3-heat" transform="translate({R+150} 250)" fill="none" stroke="{C}" stroke-width="4" stroke-linecap="round" opacity="0">'
        '<path d="M-18 30 Q-28 15 -18 0 Q-8 -15 -18 -30"/><path d="M0 30 Q-10 15 0 0 Q10 -15 0 -30"/><path d="M18 30 Q8 15 18 0 Q28 -15 18 -30"/></g>')
s3 = (cylinder_back(L, rim, 400) + hydrometer(L, 200, 's3c') + cylinder_front(L, rim, 400)
      + right_back + f'<g id="s3-hyd">{hydrometer(R, 200, "s3h")}</g>' + cylinder_front(R, rim, 400)
      + snow + heat + f'<path id="s3-mark" d="M{R-14} 385 H{R+14}" stroke="{O}" stroke-width="6" stroke-linecap="round" opacity="0"/>')

# ---------- slide 4: procedure timeline (text approved by the presenter) ----------
s4raw = inner('s04.svg')
s4raw = s4raw.replace('font-family="IBM Plex Sans Arabic"', 'class="ar"').replace('font-family="IBM Plex Sans"', 'class="num"')
first, rest = s4raw.split('\n', 1) if s4raw.startswith('\n') is False else ('', s4raw)
line = re.search(r'<path d="M\d+ 470 H\d+"[^>]*/>', s4raw).group(0)
s4raw = s4raw.replace(line, '')
chunks = re.split(r'(?=<g transform="translate\()', s4raw.strip())
steps = [c for c in chunks if c.startswith('<g transform="translate(')]
s4 = line.replace('<path ', '<path id="s4-line" ') + ''.join(f'<g class="s4-step">{c}</g>' for c in steps)

# ---------- slide 6: thermometer + counters (example from the Table 53B extract) ----------
def ty(t): return 650 - t * 12.5
ticks6 = ''.join(f'<path d="M{548 if t % 10 == 0 else 556} {ty(t)} H572" stroke="{C}" stroke-width="3"/>' + (f'<text x="586" y="{ty(t)+9}" class="num small">{t}</text>' if t % 10 == 0 else '') for t in range(0, 41, 5))
s6 = f'''
  <path d="M492 140 Q492 118 520 118 Q548 118 548 140 V676 A50 50 0 1 1 492 676 Z" fill="#FFFFFF" stroke="{C}" stroke-width="5"/>
  <circle cx="520" cy="716" r="34" fill="{BLUE}"/>
  <rect id="s6-col" x="510" y="{ty(26.5)}" width="20" height="{716-ty(26.5)}" fill="{BLUE}"/>
  {ticks6}
  <g class="ar">
    <text x="1240" y="300" text-anchor="middle" class="lab">درجة الحرارة</text>
    <text x="1240" y="560" text-anchor="middle" class="lab">الكثافة</text>
  </g>
  <text x="1240" y="400" text-anchor="middle" class="num big" direction="ltr"><tspan id="s6-t">26.5</tspan> °C</text>
  <text x="1240" y="660" text-anchor="middle" class="num big" direction="ltr"><tspan id="s6-d">731.0</tspan> kg/m³</text>
  <path id="s6-under" d="M1060 690 H1420" stroke="{O}" stroke-width="6" stroke-linecap="round" opacity="0"/>'''

# ---------- slide 7: common errors ----------
rim, surf, dy = 330, 400, 200
hx = 852 - 25; off = hx - 800
bub = ''.join(f'<circle class="s7-bub" cx="{x+off}" cy="{y+dy}" r="{r}" fill="#FFFFFF" stroke="{C}" stroke-width="2.5"/>' for x, y, r in [(770, 300, 5.5), (770.5, 335, 4.5), (770, 372, 5), (771, 420, 4)])
s7 = (cylinder_back(800, rim, surf) + f'<g id="s7-hyd">{hydrometer(hx, dy, "s7")}</g>' + bub + cylinder_front(800, rim, surf)
      + f'''<g id="s7-eye" transform="translate(470 175) rotate(28)" stroke="{C}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M-46 0 Q0 -32 46 0 Q0 32 -46 0 Z" fill="#FFFFFF"/><circle cx="6" cy="2" r="15" fill="{C}"/><circle cx="1" cy="-3" r="4" fill="#FFFFFF" stroke="none"/></g>
  <path id="s7-sight" d="M520 205 L{hx-10} {surf-4}" fill="none" stroke="{C}" stroke-width="3.5" stroke-dasharray="14 12" stroke-linecap="round"/>
  <circle id="s7-ring" cx="852" cy="{350+dy}" r="18" fill="none" stroke="{O}" stroke-width="6"/>''')

# ---------- slide 8: three products ----------
items = [(440, '#D3DCE5', '#E4EAF0', 190, True, 'كيروسين'), (800, '#9FB2C4', '#B7C7D5', 150, True, 'بنزين'), (1160, BLUE, '#5B7891', 225, False, 'زيت الغاز')]
s8 = ''
for i, (cx, fill, top, ys, light, name) in enumerate(items):
    s8 += cylinder_back(cx, 330, 400, fill, top) + f'<g class="s8-hyd">{hydrometer(cx, 400-ys, f"s8{i}")}</g>' + cylinder_front(cx, 330, 400, light_liquid=light)
    s8 += f'<text x="{cx}" y="140" text-anchor="middle" class="lab s8-name">{name}</text>'
s8 += f'<g id="s8-vap" fill="none" stroke="{C}" stroke-width="4" stroke-linecap="round"><path d="M770 300 Q760 280 770 262 Q780 244 770 226"/><path d="M830 300 Q820 280 830 262 Q840 244 830 226"/></g>'
s8 += f'<path id="s8-mark" d="M786 400 H814" stroke="{O}" stroke-width="6" stroke-linecap="round" opacity="0"/>'

# ---------- slide 9: closing drawing ----------
s9 = cylinder_back(800, 300, 480) + hydrometer(800, 300, 's9') + cylinder_front(800, 300, 480) + f'<path d="M786 480 H814" stroke="{O}" stroke-width="6" stroke-linecap="round"/>'

table_b64 = base64.b64encode(open('s05_table53b.png', 'rb').read()).decode()

# title, subtitle, English line (approved in worklog), art
slides = [
    ('قياس الكثافة بالهيدروميتر', 'ASTM D1298', 'Density by Hydrometer · ASTM D1298', svg(s1), 'title'),
    ('مبدأ عمل الهيدروميتر', 'قاعدة أرخميدس', "How the Hydrometer Works · Archimedes' Principle", svg(s2), ''),
    ('التمدد الحراري للسوائل', 'الكتلة والحجم', 'Thermal Expansion of Liquids · Mass and Volume', svg(s3), ''),
    ('إجراء القياس', 'التسلسل المعتمد', 'Measurement Procedure · Standard Sequence', svg(s4), ''),
    ('الجدول 53B', 'طريقة الاستخدام', 'Table 53B · How to Use', f'<div class="tablewrap"><img id="s5-img" src="data:image/png;base64,{table_b64}" alt="مقتطف من الجدول 53B"></div>', ''),
    ('القراءة المشاهدة والكثافة عند 15°م', '', 'Observed Reading and Density at 15°C', svg(s6), ''),
    ('أخطاء شائعة', 'أثناء القياس', 'Common Errors · During Measurement', svg(s7), ''),
    ('التطبيق العملي', 'الجدول 53B', 'Practice · Table 53B', svg(s8), ''),
    ('الخلاصة', '', 'Summary', svg(s9), ''),
]

sections = []
for i, (t, sub, en, art, kind) in enumerate(slides, 1):
    subh = f'<p class="sub">{sub}</p>' if sub else ''
    sections.append(f'''<section class="slide {kind}" data-i="{i}" aria-label="{t}">
  <header class="head"><h1>{t}</h1>{subh}<p class="en" lang="en" dir="ltr">{en}</p></header>
  <div class="stagebox">{art}</div>
  <footer class="foot"><span class="num">{i:02d} / {len(slides):02d}</span><span class="en" dir="ltr">ASTM D1298 · Table 53B</span></footer>
</section>''')

html = open('deck_template.html', encoding='utf-8').read().replace('<!--SLIDES-->', '\n'.join(sections))
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, 'w', encoding='utf-8').write(html)
print('written', OUT, round(len(html) / 1024), 'KB')
