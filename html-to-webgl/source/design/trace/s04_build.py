import io, resvg_py
from PIL import Image
from parts import C, BG, O, BLUE
steps=[["مزج العينة","وضبط درجة حرارتها"],["نقل العينة إلى","الأسطوانة وإزالة","الفقاعات"],["تثبيت الأسطوانة","عمودياً"],["قياس","درجة الحرارة"],["إنزال الهيدروميتر","وتركه يطفو بحرية"],["القراءة","بمستوى العين"]]
xs=[1365-i*226 for i in range(6)]   # RTL: step 1 on the right
LY=470
K=f'stroke="{C}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"'
def icon(i):
    if i==0:  # sample bottle + circular mixing arrow
        return f'''<path d="M-22 40 V-10 Q-22 -22 -10 -26 V-40 H10 V-26 Q22 -22 22 -10 V40 Z" fill="#FFFFFF"/>
          <path d="M-22 6 H22 V40 H-22 Z" fill="{BLUE}"/>
          <path d="M-22 40 V-10 Q-22 -22 -10 -26 V-40 H10 V-26 Q22 -22 22 -10 V40 Z" fill="none" {K}/>
          <path d="M-38 -6 A40 40 0 0 1 -14 -44" fill="none" {K}/><path d="M-22 -46 L-12 -45 L-16 -36" fill="none" {K}/>'''
    if i==1:  # bottle pouring into cylinder
        return f'''<path d="M10 -6 V46 Q10 50 14 50 H38 Q42 50 42 46 V-6" fill="#FFFFFF"/>
          <rect x="12" y="20" width="28" height="28" fill="{BLUE}"/>
          <path d="M10 -6 V46 Q10 50 14 50 H38 Q42 50 42 46 V-6" fill="none" {K}/>
          <g transform="rotate(-55 -18 -26)"><path d="M-34 -34 H-2 V0 H-34 Z" fill="#FFFFFF" {K}/><path d="M-26 -34 V-44 H-10 V-34" fill="#FFFFFF" {K}/></g>
          <path d="M2 -20 Q18 -14 22 16" stroke="{BLUE}" stroke-width="5" fill="none" stroke-linecap="round"/>'''
    if i==2:  # upright cylinder on a level line + plumb line
        return f'''<path d="M-16 -46 V40 H16 V-46" fill="#FFFFFF"/>
          <rect x="-14" y="0" width="28" height="38" fill="{BLUE}"/>
          <path d="M-16 -46 V40 H16 V-46" fill="none" {K}/><path d="M-34 46 H34" fill="none" {K}/>
          <path d="M40 -50 V40" stroke="{C}" stroke-width="3" stroke-dasharray="7 6"/><path d="M28 46 V34 H40" fill="none" {K}/>'''
    if i==3:  # thermometer
        T='M-8 -50 Q-8 -58 0 -58 Q8 -58 8 -50 V22 A15 15 0 1 1 -8 22 Z'
        return f'''<path d="{T}" fill="#FFFFFF"/>
          <circle cx="0" cy="34" r="9" fill="{BLUE}"/><rect x="-3" y="-20" width="6" height="50" fill="{BLUE}"/>
          <path d="{T}" fill="none" {K}/>
          <path d="M8 -36 H16 M8 -22 H16 M8 -8 H16 M8 6 H16" stroke="{C}" stroke-width="3"/>'''
    if i==4:  # hydrometer floating in cylinder
        H='M-3 -58 H3 V-14 L9 -8 V26 A9 9 0 0 1 -9 26 V-8 L-3 -14 Z'
        return f'''<path d="M-26 -40 V44 H26 V-40" fill="#FFFFFF"/>
          <rect x="-24" y="-10" width="48" height="52" fill="{BLUE}"/>
          <path d="{H}" fill="#FFFFFF" {K}/>
          <path d="M-26 -40 V44 H26 V-40" fill="none" {K}/>'''
    if i==5:  # eye at the level of the liquid surface on the stem
        return f'''<path d="M8 -40 V44 H56 V-40" fill="#FFFFFF"/>
          <rect x="10" y="-6" width="44" height="48" fill="{BLUE}"/>
          <path d="M29 -58 H35 V44" fill="none" {K}/>
          <path d="M8 -40 V44 H56 V-40" fill="none" {K}/>
          <path d="M-58 -6 Q-40 -26 -22 -6 Q-40 14 -58 -6 Z" fill="#FFFFFF" {K}/>
          <circle cx="-38" cy="-6" r="7" fill="{C}"/>
          <path d="M-14 -6 H26" stroke="{O}" stroke-width="4" stroke-dasharray="8 6" stroke-linecap="round"/>'''
P=[f'<path d="M{xs[-1]} {LY} H{xs[0]}" stroke="{C}" stroke-width="4" stroke-linecap="round"/>']
for i,x in enumerate(xs):
    P.append(f'<g transform="translate({x} 330)">{icon(i)}</g>')
    P.append(f'<circle cx="{x}" cy="{LY}" r="24" fill="#FFFFFF" stroke="{C}" stroke-width="4"/>')
    P.append(f'<text x="{x}" y="{LY+9}" text-anchor="middle" font-family="IBM Plex Sans" font-weight="400" font-size="26" fill="{C}">{i+1}</text>')
    for j,line in enumerate(steps[i]):
        P.append(f'<text x="{x}" y="{LY+78+j*38}" text-anchor="middle" direction="rtl" font-family="IBM Plex Sans Arabic" font-weight="400" font-size="26" fill="{C}">{line}</text>')
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">\n  <rect width="1600" height="900" fill="{BG}"/>\n  '+'\n  '.join(P)+'\n</svg>'
open('s04.svg','w',encoding='utf-8').write(svg)
Image.open(io.BytesIO(bytes(resvg_py.svg_to_bytes(svg_string=svg, font_dirs=['../fonts'])))).save('s04.png')
