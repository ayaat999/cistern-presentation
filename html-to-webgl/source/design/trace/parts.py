"""Shared SVG parts for the density workshop drawings (measured from media/refs)."""
import re, io
s2 = open('s02.svg', encoding='utf-8').read()
HYD = re.search(r'<path id="hyd" d="([^"]+)"', s2).group(1)
DOTS = re.search(r'<g fill="#1F2328">.*?</g>', s2, re.S).group(0)
TICKS = re.search(r'<!-- stem scale -->.*?</g>', s2, re.S).group(0).replace(' vector-effect="non-scaling-stroke"', '')
C = '#1F2328'; BG = '#F7F4EE'; O = '#FF8A3D'
BLUE = '#3E5C76'

def cylinder_back(cx, rim, surf, fill=BLUE, top='#5B7891'):
    return f'''
  <g transform="translate({cx-800} 0)">
    <ellipse cx="800" cy="850" rx="120" ry="16" fill="#FFFFFF" stroke="{C}" stroke-width="4.5"/>
    <path d="M744 822 Q748 838 700 846 L900 846 Q852 838 856 822 Z" fill="#FFFFFF" stroke="{C}" stroke-width="4"/>
    <rect x="740" y="{rim-4}" width="120" height="{830-rim}" rx="8" fill="#FFFFFF"/>
    <rect x="744" y="{surf}" width="112" height="{824-surf}" fill="{fill}"/>
    <ellipse cx="800" cy="{surf}" rx="56" ry="7" fill="{top}" stroke="{C}" stroke-width="2.5"/>
    <path d="M740 {rim} Q800 {rim-9} 860 {rim}" fill="none" stroke="{C}" stroke-width="4"/>
  </g>'''

def hydrometer(cx, dy, uid, extra_transform=''):
    return f'''
  <g transform="{extra_transform} translate({cx-800} {dy})" stroke-linecap="round" stroke-linejoin="round">
    <clipPath id="hc{uid}"><path d="{HYD}"/></clipPath>
    <path d="{HYD}" fill="#FFFFFF"/>
    <g clip-path="url(#hc{uid})">
      {DOTS}
      <path d="M775 382 Q800 376 825 382" fill="none" stroke="{C}" stroke-width="2.5"/>
      <path d="M785 266 L785 360" stroke="{C}" stroke-width="2" opacity="0.35"/>
    </g>
    <path d="{HYD}" fill="none" stroke="{C}" stroke-width="4.5"/>
    {TICKS}
  </g>'''

def cylinder_front(cx, rim, surf, light_liquid=False):
    def col(y):
        return C if (y <= surf + 8 or light_liquid) else BG
    g = ''.join(f'<path d="M{826 if (y-rim)%50==0 else 836} {y} H850" stroke="{col(y)}"/>' for y in range(rim+40, 800, 25))
    return f'''
  <g transform="translate({cx-800} 0)" stroke-linecap="round" stroke-linejoin="round">
    <path d="M744 {rim+6} L744 818 Q744 828 754 828 L846 828 Q856 828 856 818 L856 {rim+6}" fill="none" stroke="{C}" stroke-width="4.5"/>
    <path d="M740 {rim} Q800 {rim+9} 860 {rim}" fill="none" stroke="{C}" stroke-width="4.5"/>
    <path d="M748 {rim-4} Q734 {rim-6} 722 {rim-16} Q738 {rim-16} 752 {rim-8}" fill="#FFFFFF" stroke="{C}" stroke-width="4"/>
    <g stroke-width="2.5">{g}</g>
  </g>'''

def wrap(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">\n  <rect width="1600" height="900" fill="{BG}"/>{body}\n</svg>'

def render(svg_path, png_path):
    import resvg_py
    from PIL import Image
    Image.open(io.BytesIO(bytes(resvg_py.svg_to_bytes(svg_path=svg_path)))).save(png_path)
