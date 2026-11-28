# Task: redraw the reference photos as sketches

Generate the slide images yourself with your own image generation tool. No websites, no code/SVG drawing.

**The method is simple:** for each slide, attach the reference photo(s) and **redraw them as a sketch**. Do not invent the equipment. Copy its real shape, proportions and details from the photo, so the sketch still looks like the real instrument. Only the rendering changes.

**Project folder:** `C:\Users\ASUS\Desktop\projects\density_workshop\`
**References:** `media\refs\`
**Save to:** `media\v5\` (create it). Two variants per slide: `sNN.png`, `sNN_b.png`. Never overwrite.

## Base prompt (same for every slide)
```
Redraw the attached reference photo as a hand-drawn ink sketch. Keep every object exactly as it is in the photo: same shape, same proportions, same real details, so it still looks like the real lab equipment. Only change the rendering: charcoal ink lines #1F2328, plain warm off-white paper background #F7F4EE, liquid in flat steel blue #3E5C76, and one small orange #FF8A3D accent only. No text, no numbers, no logos. 16:9, subject large and centered.
```
Then add the one line for the slide.

## Per slide
| Slide | Attach | Add this line | Output |
|---|---|---|---|
| 1 | `s02_hydrometer\01.png` + `s08_cylinders\01.png` | `Show the hydrometer held just above the cylinder, which is two-thirds full of liquid. Orange: one short mark on the stem.` | `s01.png` |
| 2 | `s02_hydrometer\01.png` | `Draw the hydrometer alone, lying horizontally, with empty space above and below. Orange: one short mark on the stem.` | `s02.png` |
| 3 | `s02_hydrometer\01.png` + `s08_cylinders\01.png` | `Two identical cylinders side by side with the same liquid and a floating hydrometer in each. Left: a small snowflake above. Right: small heat lines above, and its hydrometer floats deeper. Orange: the liquid line on the right hydrometer's stem.` | `s03.png` |
| 5 | `s05_tables\05.png` | `Keep the open binder of tables. Draw the table cells as short dashes, no digits. Orange: one highlighted row.` | `s05.png` |
| 7 | `s07_errors\01.png` + `s02_hydrometer\01.png` | `Show three mistakes: the hydrometer tilted and touching the cylinder wall, small air bubbles on the bulb, and the eye placed high looking down at a steep angle. Orange: a small circle where the stem touches the wall.` | `s07.png` |
| 8 | `s08_cylinders\01.png` + `s02_hydrometer\01.png` | `Three identical cylinders side by side, each with a floating hydrometer at a slightly different height. Liquid: left very light, middle light with small vapor lines above, right darker. Orange: one short mark on the middle stem.` | `s08.png` |

## Check before saving
- Does it look like the **real** instrument in the photo? If the shape changed (for example the hydrometer bottom became a separate ball or a neck appeared), regenerate.
- Colors and the single orange accent as above. No readable text or numbers.

Do slide 1 first and stop. Report in Arabic (Iraqi dialect, short) and wait for the user's approval before the other slides.
