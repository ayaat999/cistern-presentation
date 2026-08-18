---
name: lime-design-system
description: Apply the Lime Design System v1.0 visual language — soft pale-green backgrounds, white surfaces, bold near-black typography, controlled lime (#D3E963) accents, large rounded geometry, generous spacing. Use whenever building or restyling any UI, screen, component, slide, presentation, or HTML page for this project, in Arabic (RTL, IBM Plex Sans Arabic) or English (LTR, Inter).
---

# Lime Design System

Authoritative rules live in `references/LIME-DESIGN-SYSTEM.md`. Machine-readable
tokens live in `references/design-tokens.json`. The visual reference sheet is
`references/lime-design-system-reference-sheet.png` — it shows the appearance;
the specification carries the rules.

## How to use it

1. Read `references/LIME-DESIGN-SYSTEM.md` before designing anything.
2. Pull exact values from `references/design-tokens.json` — never invent colors,
   spacing, or radii.
3. Look at the reference sheet for visual grounding, but do **not** copy its
   screens, content, or layout. Reproduce the visual language only.
4. Reuse existing components before creating new ones.

## Core rule

Soft neutral backgrounds + clean white surfaces + bold near-black typography +
controlled lime accents + generous spacing + rounded geometry.

The application domain never changes the visual identity. A technical,
petroleum, administrative, or data-heavy app still looks like a member of this
family — not a blue/gray enterprise dashboard.

## Quick reference

- Brand: primary `#D3E963`, light `#E8F59D`, dark `#AFC73D`
- Surfaces: background `#E2ECE1`, surface `#FFFFFF`, surface-soft `#F4F7F3`
- Semantic: success `#55A95A`, warning `#E5A83B`, error `#D02D2F`, info `#4B86C5`
- Fonts: IBM Plex Sans Arabic (Arabic), Inter (English)
- Type scale: Display 40/700, H1 32/700, H2 26/700, H3 22/700, Title 18/600,
  Body Large 16/400, Body 14/400, Label 13/500, Caption 12/400
- Spacing: 4, 8, 12, 16, 24, 32, 40, 48, 64 — primary rhythm 16 / 24 / 32
- Radius: input 16, button 20, card 20, hero card 28, chip/avatar pill
- Motion: fast 150ms, normal 250ms, emphasis 350ms — fade, slide, subtle scale,
  soft spring

## Never

- Copy the reference sheet literally.
- Introduce colors outside the palette.
- Use heavy borders or dramatic shadows.
- Flood the UI with lime.
- Build a dense table-heavy dashboard because the data is complex — prefer
  metric cards, progress, chips, compact lists, progressive disclosure.
- Mix icon families or illustration styles.
- Rely on color alone to convey status.

## Before shipping a screen

1. Does it look like a member of the Lime product family?
2. Is the layout calm and scannable?
3. Is lime used strategically?
4. Are spacing and radii consistent with the scales?
5. Is typography bold and readable?
6. Does Arabic/English direction behave correctly (mirror logical directional
   elements, not every icon; never reverse numeric content)?
