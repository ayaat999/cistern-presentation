# مهمة: جمع صور مرجعية من الويب

هذا الملف تعليمات لجلسة **Claude Desktop** بيها متصفح. انسخي هالسطر والصقيه بالجلسة:

> اقرأ الملف `C:\Users\ASUS\Desktop\projects\density_workshop\03_capture_refs.md` ونفّذ المهمة اللي بيه.

---

## Instructions for Claude

You are collecting **reference images** for an AI image generator (Google Flow). The images define the **shape and composition** of lab equipment for a workshop on density measurement by hydrometer (ASTM D1298). They are internal references only and will not appear in the slides.

### Where to save
Project folder: `C:\Users\ASUS\Desktop\projects\density_workshop\media\refs\`
Each slide has its own subfolder (already created). Save files as `01.png`, `02.png`, `03.png` … inside the subfolder.

### How to capture
1. Use the browser to search each keyword below (Google Images, then supplier sites: Koehler, Cole-Parmer, Fisher Scientific, VWR, Sigma-Aldrich).
2. Open the best results and take a screenshot cropped tightly to the equipment.
3. Save **3 to 5 images per subfolder**. Stop at 5.
4. If direct image download works, prefer the original image over a screenshot (higher resolution).

### What makes a good reference
- The whole instrument is visible, nothing cut off.
- Plain or white background, side view, sharp.
- Real equipment photos or clean technical drawings.
- Avoid: watermarks covering the object, cartoons, stock photos of people, collages.

### Keywords per subfolder

**`s02_hydrometer`** — full hydrometer, side view
- `ASTM petroleum hydrometer`
- `hydrometer ASTM E100 glass`
- `petroleum density hydrometer 0.700-0.750`
- `hydrometer lead shot ballast bulb`

**`s03_flask`** — volumetric flask in a water bath
- `volumetric flask water bath`
- `volumetric flask neck graduation mark`
- `thermal expansion liquid flask experiment`

**`s05_tables`** — measurement tables book / table page
- `ASTM D1250 table 53B`
- `petroleum measurement tables book`
- `table 53B density correction 15 C`

**`s07_errors`** — hydrometer reading mistakes
- `hydrometer reading meniscus eye level`
- `hydrometer touching cylinder wall`
- `hydrometer reading error parallax`
- `ASTM D1298 hydrometer cylinder`

**`s08_cylinders`** — hydrometer cylinders
- `hydrometer cylinder petroleum`
- `hydrometer jar with base and spout`
- `ASTM D1298 hydrometer cylinder set`

### When finished
Create `media\refs\sources.md` with one line per saved image:
`s02_hydrometer/01.png — <page URL> — <one-line note on why it was chosen>`

Then report in Arabic (Iraqi dialect, short): how many images were saved per folder, and any folder where good images were not found.
