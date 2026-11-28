# 6 باليتات من النت مطبّقة على النسخة A. كل باليت صف: الألوان + 3 شرائح (1، 4، 6).
# التشغيل: python gen3.py -> palettes.html
import pathlib
import gen2

PALS = [
    ("1 · Navy Cream", "ihatecolors.pages.dev/palette/navy-cream + برتقالي USDA",
     dict(bg="#F5EDD7", ink="#1A2E4A", muted="#2E4A7A", block="#E8DDBF", block2="#D9CBA5", accent="#F58220")),
    ("2 · USDA Navy Orange", "USDA brand guide (us ship palette, Dec 2023)",
     dict(bg="#F4F5F5", ink="#0C264C", muted="#4D5B6E", block="#D1D3D4", block2="#B9BCBE", accent="#F58220")),
    ("3 · Navy Golden", "simplified.com navy + darkorange",
     dict(bg="#DBCFC3", ink="#23394A", muted="#507D94", block="#CBBDAF", block2="#B8A898", accent="#ECA924")),
    ("4 · Navy Peach (غامق)", "simplified.com navy + darkorange",
     dict(bg="#0E1F4B", ink="#FEC391", muted="#B38890", block="#1C2C5C", block2="#54496C", accent="#FA856A")),
    ("5 · Machine Oil Blue (غامق)", "media.io industrial palettes + برتقالي الورشة",
     dict(bg="#0F141A", ink="#D8DDE1", muted="#7A8C98", block="#1E2A36", block2="#3C5366", accent="#FF8A3D")),
    ("6 · Steelworks Neutral", "media.io industrial palettes + برتقالي الورشة",
     dict(bg="#F2F3F4", ink="#2B2F33", muted="#50565C", block="#C9CDD1", block2="#8A9197", accent="#FF8A3D")),
]
PICK = [0, 3, 5]  # الشرائح 1، 4، 6

def vars_css(p):
    return (f"--c-bg:{p['bg']};--c-ink:{p['ink']};--c-muted:{p['muted']};"
            f"--c-block:{p['block']};--c-block-2:{p['block2']};--c-accent:{p['accent']};")

rows = ""
for name, src, p in PALS:
    sw = "".join(f'<span style="background:{v};width:56px;height:56px;border-radius:8px;display:inline-block;border:1px solid rgba(0,0,0,.15)" title="{k}"></span>'
                 for k, v in p.items())
    thumbs = "".join(
        f'<div class="thumb" style="{vars_css(p)}"><div class="slide" style="{vars_css(p)}">{gen2.MIX_A[i](i, gen2.ST[i])}</div></div>'
        for i in PICK)
    rows += (f'<div class="row"><div class="meta"><b>{name}</b><small>{src}</small><div class="sw">{sw}</div>'
             f'<code>{" · ".join(p.values())}</code></div>{thumbs}</div>')

css = """
.row{display:grid;grid-template-columns:300px repeat(3,576px);gap:24px;padding:16px 24px;direction:ltr;align-items:center;border-bottom:1px solid #777}
.meta{display:flex;flex-direction:column;gap:8px;color:#fff;font-family:'IBM Plex Sans',sans-serif}
.meta b{font-size:20px}.meta small{font-size:13px;opacity:.75}.meta code{font-size:11px;opacity:.8;line-height:1.5}
.sw{display:flex;gap:6px;flex-wrap:wrap}
"""
html = (f'<!doctype html><html lang="ar"><head><meta charset="utf-8"><title>palettes</title>'
        '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600&display=swap" rel="stylesheet">'
        f'<style>{gen2.T}{gen2.S}{gen2.EXTRA}{css}body{{background:#555}}</style></head><body>{rows}</body></html>')
(pathlib.Path(__file__).parent / "palettes.html").write_text(html, encoding="utf-8")
print("ok3")
