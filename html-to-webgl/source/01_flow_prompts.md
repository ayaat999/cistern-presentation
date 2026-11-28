# برومبتات الصور

✏️ **النسخة الرابعة (2026-11-21): نمط دودل** — خطوط فحمية عريضة وتعبئة مسطحة، بدون تظليل ولا ألوان مائية. بدون صورة مرجعية للنمط. النسخ السابقة ملغاة.

## Instructions for the image-generation agent

You have file access. Generate the **images only** (not the videos). Videos are made manually by the user.

**Project folder:** `C:\Users\ASUS\Desktop\projects\density_workshop\`
**Style reference:** none. Do **not** use the taxi image from `ride_app`. The style is described in words in each prompt.
Use it for **style only**: bold doodle outlines, flat fills, simple closed shapes, lots of empty space, orange used as one flat spot color. Ignore its subject (person, car, city) and its white background.

**Save all results to a new folder:** `media\v2\` (create it). Do not touch existing files in `media\`.

| Slide | Shape references (under `media\refs\`) | Prompt | Output |
|---|---|---|---|
| 1 | `s02_hydrometer\01.png`, `s08_cylinders\01.png` | الشريحة 1 | `media\v2\s01.png` |
| 2 | `s02_hydrometer\01.png` | الشريحة 2 | `media\v2\s02.png` |
| 3 | `s02_hydrometer\01.png`, `s08_cylinders\01.png` | الشريحة 3 | `media\v2\s03.png` |
| 5 | `s05_tables\05.png` | الشريحة 5 | `media\v2\s05.png` |
| 7 | `s07_errors\01.png`, `s07_errors\05.png` | الشريحة 7 | `media\v2\s07.png` |
| 8 | `s08_cylinders\01.png`, `s02_hydrometer\01.png` | الشريحة 8 | `media\v2\s08.png` |

**Rules**
- Shape references give **shape only**: never copy their photo style, colors, text, numbers or logos.
- Generate 2 variants per slide: `sNN.png` and `sNN_b.png`. Never overwrite; if a file exists use `_c`, `_d`...
- Check each result before saving, regenerate if it fails:
  - Flat doodle style : bold outlines, **no hatching, no shading, no watercolor wash, no gradients, no reflections**.
  - Hydrometer: long cylindrical bulb clearly wider than the stem, round ball-shaped weighted bottom, long thin stem.
  - Only these colors: charcoal #1F2328, off-white #F7F4EE, white, steel blue #3E5C76, orange #FF8A3D.
  - Orange appears on **one small element only**.
  - No readable text or numbers.
- Slide 1 is the style anchor: generate it first; use the best slide 1 result as the style reference for the rest.
- When finished, report in Arabic (Iraqi dialect, short): which files were saved, and any slide that failed the checks.

---

## شكل الأدوات الموحّد
- **الهيدروميتر:** بصيلة أسطوانية طويلة أعرض من الساق، أسفلها مدوّر وقطعة وحدة ويه الجسم، والرصاص بداخل أسفلها، وفوكها ساق طويلة نحيفة.
- **الأسطوانة:** طويلة ومستقيمة، بيها مصب صغير وقاعدة دائرية، ومليانة لقرب الثلثين.

## الأسلوب الموحّد (موجود بنهاية كل برومبت)
> Realistic lab equipment with true proportions and real details (glass thickness, rims, spout, base, scale lines), drawn as hand-drawn doodle line art with spot color, like a friendly Notion-style illustration. Real objects, doodle rendering. Bold charcoal ink outlines #1F2328 with slightly varied but consistent line weight. Flat fills only: warm off-white #F7F4EE background, white glass, flat steel blue #3E5C76 for liquid, and a single flat orange #FF8A3D accent on one small key element only. No hatching, no shading, no gradients, no watercolor wash, no texture, no reflections, no shadows, no glow. Expressive hand-drawn doodle lines with character, like a friendly editorial illustration, not flat clip-art or a vector icon. The subject is large, fully visible and never cropped, filling about 75% of the frame height. Simple closed shapes, clean edges, centered subject. 16:9. No text, letters, numbers or logos.

---

### الشريحة 1: قياس الكثافة بالهيدروميتر
```
A glass petroleum hydrometer held vertically just above a tall straight glass measuring cylinder with a small spout and a round base, filled about two-thirds with liquid. The hydrometer has a long, clearly wide cylindrical bulb (about one third of the total length) whose bottom end is simply rounded like the end of a test tube, one single continuous glass body with no neck, no pinch and no separate ball; the lowest part inside the bulb is filled with charcoal dots for lead shot, and a long thin stem with a few short tick lines. The rounded bottom is about to touch the liquid surface. The orange accent is one short mark on the stem. Realistic lab equipment with true proportions and real details (glass thickness, rims, spout, base, scale lines), drawn as hand-drawn doodle line art with spot color, like a friendly Notion-style illustration. Real objects, doodle rendering. Bold charcoal ink outlines #1F2328 with slightly varied but consistent line weight. Flat fills only: warm off-white #F7F4EE background, white glass, flat steel blue #3E5C76 for liquid, and a single flat orange #FF8A3D accent on one small key element only. No hatching, no shading, no gradients, no watercolor wash, no texture, no reflections, no shadows, no glow. Expressive hand-drawn doodle lines with character, like a friendly editorial illustration, not flat clip-art or a vector icon. The subject is large, fully visible and never cropped, filling about 75% of the frame height. Simple closed shapes, clean edges, centered subject. 16:9. No text, letters, numbers or logos.
```

### الشريحة 2: مبدأ عمل الهيدروميتر
```
A single glass petroleum hydrometer drawn horizontally across the page, whole instrument visible end to end: a long, clearly wide cylindrical bulb (about one third of the total length) whose bottom end is simply rounded like the end of a test tube, one single continuous glass body with no neck, no pinch and no separate ball; the lowest part inside the bulb is filled with charcoal dots for lead shot, and a long thin stem with a few short tick lines. Simple side view. Plenty of empty space above and below for labels. The orange accent is one short mark on the stem. Realistic lab equipment with true proportions and real details (glass thickness, rims, spout, base, scale lines), drawn as hand-drawn doodle line art with spot color, like a friendly Notion-style illustration. Real objects, doodle rendering. Bold charcoal ink outlines #1F2328 with slightly varied but consistent line weight. Flat fills only: warm off-white #F7F4EE background, white glass, flat steel blue #3E5C76 for liquid, and a single flat orange #FF8A3D accent on one small key element only. No hatching, no shading, no gradients, no watercolor wash, no texture, no reflections, no shadows, no glow. Expressive hand-drawn doodle lines with character, like a friendly editorial illustration, not flat clip-art or a vector icon. The subject is large, fully visible and never cropped, filling about 75% of the frame height. Simple closed shapes, clean edges, centered subject. 16:9. No text, letters, numbers or logos.
```

### الشريحة 3: التمدد الحراري للسوائل
**الفكرة الجديدة:** نفس السائل بأسطوانتين، باردة وحارة. بالحارة السائل يتمدد فتقل كثافته، فالهيدروميتر يغطس أعمق ويعطي قراءة أوطى. هذا سبب التصحيح لـ 15°م.
```
Two identical tall straight glass measuring cylinders with round bases standing side by side, each filled about two-thirds with the same flat steel blue liquid, each with an identical hydrometer floating upright. Each hydrometer has a long, clearly wide cylindrical bulb (about one third of the total length) whose bottom end is simply rounded like the end of a test tube, one single continuous glass body with no neck, no pinch and no separate ball; the lowest part inside the bulb is filled with charcoal dots for lead shot, and a long thin stem with a few short tick lines. Left cylinder: a small snowflake doodle above it. Right cylinder: three small wavy heat lines above it, its liquid level slightly higher, and its hydrometer floating clearly deeper, with less stem showing above the surface. The orange accent is only the short mark where the liquid surface meets the stem of the right hydrometer. Realistic lab equipment with true proportions and real details (glass thickness, rims, spout, base, scale lines), drawn as hand-drawn doodle line art with spot color, like a friendly Notion-style illustration. Real objects, doodle rendering. Bold charcoal ink outlines #1F2328 with slightly varied but consistent line weight. Flat fills only: warm off-white #F7F4EE background, white glass, flat steel blue #3E5C76 for liquid, and a single flat orange #FF8A3D accent on one small key element only. No hatching, no shading, no gradients, no watercolor wash, no texture, no reflections, no shadows, no glow. Expressive hand-drawn doodle lines with character, like a friendly editorial illustration, not flat clip-art or a vector icon. The subject is large, fully visible and never cropped, filling about 75% of the frame height. Simple closed shapes, clean edges, centered subject. 16:9. No text, letters, numbers or logos.
```

### الشريحة 5: الجدول 53B
```
An open ring-bound binder lying flat, seen from the front at a low angle, with three simple metal rings. Each page shows a simple grid table drawn as plain horizontal rows and vertical column lines with short dash marks in the cells, no real characters. One row on the lower page is filled with a flat orange bar. The binder cover is flat steel blue. Realistic lab equipment with true proportions and real details (glass thickness, rims, spout, base, scale lines), drawn as hand-drawn doodle line art with spot color, like a friendly Notion-style illustration. Real objects, doodle rendering. Bold charcoal ink outlines #1F2328 with slightly varied but consistent line weight. Flat fills only: warm off-white #F7F4EE background, white pages, flat steel blue #3E5C76 for the cover, and a single flat orange #FF8A3D accent on one small key element only. No hatching, no shading, no gradients, no watercolor wash, no texture, no reflections, no shadows, no glow. Expressive hand-drawn doodle lines with character, like a friendly editorial illustration, not flat clip-art or a vector icon. The subject is large, fully visible and never cropped, filling about 75% of the frame height. Simple closed shapes, clean edges, centered subject. 16:9. No text, letters, numbers or logos.
```

### الشريحة 7: أخطاء شائعة
```
A hydrometer floating in a tall straight glass measuring cylinder with a round base, filled about two-thirds with flat steel blue liquid. The hydrometer has a long, clearly wide cylindrical bulb (about one third of the total length) whose bottom end is simply rounded like the end of a test tube, one single continuous glass body with no neck, no pinch and no separate ball; the lowest part inside the bulb is filled with charcoal dots for lead shot, and a long thin stem with a few short tick lines. Three mistakes are shown clearly: (1) the hydrometer is tilted and its stem touches the inner wall of the cylinder; (2) a few small white circles as air bubbles cling to the bulb; (3) a simple doodle eye high above the cylinder on the side, looking down at the stem along a dashed line at a steep angle. The orange accent is only a small circle at the point where the stem touches the wall. Realistic lab equipment with true proportions and real details (glass thickness, rims, spout, base, scale lines), drawn as hand-drawn doodle line art with spot color, like a friendly Notion-style illustration. Real objects, doodle rendering. Bold charcoal ink outlines #1F2328 with slightly varied but consistent line weight. Flat fills only: warm off-white #F7F4EE background, white glass, flat steel blue #3E5C76 for liquid, and a single flat orange #FF8A3D accent on one small key element only. No hatching, no shading, no gradients, no watercolor wash, no texture, no reflections, no shadows, no glow. Expressive hand-drawn doodle lines with character, like a friendly editorial illustration, not flat clip-art or a vector icon. The subject is large, fully visible and never cropped, filling about 75% of the frame height. Simple closed shapes, clean edges, centered subject. 16:9. No text, letters, numbers or logos.
```

### الشريحة 8: التطبيق العملي
```
Three identical tall straight glass measuring cylinders with round bases standing side by side, evenly spaced, each filled about two-thirds with liquid and with a hydrometer floating upright. Each hydrometer has a long, clearly wide cylindrical bulb (about one third of the total length) whose bottom end is simply rounded like the end of a test tube, one single continuous glass body with no neck, no pinch and no separate ball; the lowest part inside the bulb is filled with charcoal dots for lead shot, and a long thin stem with a few short tick lines. The liquids are flat fills: left very pale steel blue, middle pale steel blue with three small wavy vapor lines above it, right solid steel blue #3E5C76. Each hydrometer floats at a slightly different height. Front view, symmetrical, empty space above each cylinder for labels. The orange accent is only a short mark on the middle hydrometer's stem at the liquid surface. Realistic lab equipment with true proportions and real details (glass thickness, rims, spout, base, scale lines), drawn as hand-drawn doodle line art with spot color, like a friendly Notion-style illustration. Real objects, doodle rendering. Bold charcoal ink outlines #1F2328 with slightly varied but consistent line weight. Flat fills only: warm off-white #F7F4EE background, white glass, flat steel blue #3E5C76 for liquid, and a single flat orange #FF8A3D accent on one small key element only. No hatching, no shading, no gradients, no watercolor wash, no texture, no reflections, no shadows, no glow. Expressive hand-drawn doodle lines with character, like a friendly editorial illustration, not flat clip-art or a vector icon. The subject is large, fully visible and never cropped, filling about 75% of the frame height. Simple closed shapes, clean edges, centered subject. 16:9. No text, letters, numbers or logos.
```
