# Lime Design System — Master Specification v1.0

## Purpose
A reusable, mobile-first visual system extracted from the supplied Lime reference style.

## Visual DNA
Soft, Bold, Clean, Friendly, Modern, Premium, Energetic, Mobile-first.

Core rule:
> Soft neutral backgrounds + clean white surfaces + bold near-black typography + controlled lime accents + generous spacing + rounded geometry.

The application domain must not automatically change the visual identity.

## Non-negotiable rules
- Do not copy the reference screen literally.
- Reproduce its visual language, not its content or exact layout.
- Do not introduce random colors.
- Do not use heavy borders or dramatic shadows.
- Do not make dense dashboards merely because data is complex.
- Prefer metric cards, progress, chips, compact lists, and progressive disclosure.
- Keep generous whitespace and strong visual hierarchy.
- Use rounded geometry consistently.
- Use lime selectively; never flood the UI with lime.
- Do not mix icon families or illustration styles.

## Colors

Brand:
- primary: #D3E963
- light: #E8F59D
- dark: #AFC73D

Neutral:
- 950: #000000
- 900: #111111
- 700: #474747
- 500: #989898
- 300: #D5D5D5
- 200: #E5E5E5
- 100: #F4F4F5
- white: #FFFFFF

Surfaces:
- background: #E2ECE1
- surface: #FFFFFF
- surface-soft: #F4F7F3

Semantic:
- success: #55A95A
- warning: #E5A83B
- error: #D02D2F
- info: #4B86C5

Use semantic roles such as primary, onPrimary, background, surface, onSurface, outline, success, warning, error, and info rather than hard-coding raw colors in components.

## Typography
Arabic: IBM Plex Sans Arabic
English: Inter

- Display: 40px / 700
- H1: 32px / 700
- H2: 26px / 700
- H3: 22px / 700
- Title: 18px / 600
- Body Large: 16px / 400
- Body: 14px / 400
- Label: 13px / 500
- Caption: 12px / 400

## Spacing
Use: 4, 8, 12, 16, 24, 32, 40, 48, 64 px.
Primary rhythm: 16 / 24 / 32.

## Radius
- sm: 8px
- md: 12px
- lg: 16px
- xl: 20px
- 2xl: 28px
- pill: 999px

Defaults:
- input: 16px
- button: 20px
- standard card: 20px
- hero card: 28px
- chip/avatar: pill

## Elevation
Use none, subtle, or medium. Prefer subtle separation over visible shadows.

## Components
### Buttons
Primary: lime background, near-black text, 48–52px height, 20px radius, 20–24px horizontal padding.
Secondary: white/soft surface, dark text, subtle border, 20px radius.
Icon: 44–48px, round/pill.

### Inputs
52–56px height, 16px radius, 16px padding, soft surface, minimal border, restrained focus state, clear error state.

### Cards
Standard: white, 20px radius, 20px padding, minimal/no border, subtle elevation.
Hero: lime, 28px radius, 24–32px padding, near-black text.
Soft: surface-soft, 20px radius.

### Chips & badges
Pill shape, 28–32px height, 12px horizontal padding. Use semantic colors for status.

### Navigation
Prefer simple bottom navigation with 4–5 destinations where appropriate. Active state uses lime; inactive uses neutral gray.

### Data display
Prefer metric cards, progress, status chips, compact lists, and visual comparisons over dense tables. Tables are allowed when genuinely necessary but must remain spacious and subordinate to the visual system.

## Icons
Minimal, rounded, simple geometry, consistent family. No 3D/glossy/mixed icon styles.
Directional icons may mirror for RTL/LTR; non-directional icons should not mirror merely because language changes.

## Illustration
Flat, friendly, minimal, limited palette, compatible with lime/neutral system.

## Motion
- fast: 150ms
- normal: 250ms
- emphasis: 350ms
Preferred: fade, slide, subtle scale, soft spring.

## RTL / LTR
Arabic = RTL. English = LTR.
Mirror logical directional elements, not every icon. Do not reverse numeric content merely because direction changes.

## Responsive
Mobile-first. Tablet/desktop may add columns and content width but must not turn the design into a dense enterprise dashboard.

## Accessibility
Do not rely on color alone for status. Maintain readable contrast, comfortable touch targets, text scaling, and separate RTL/LTR testing.

## AI enforcement
1. Read this specification before designing.
2. Use semantic tokens.
3. Reuse existing components before creating new ones.
4. Preserve spacing, radius, and typography scales.
5. Use lime selectively.
6. Keep layouts calm and scannable.
7. Do not redesign the visual language based on the app's industry.
8. Do not copy the reference literally.
9. When uncertain, prioritize the Design DNA over decoration.

## Reference
`reference/lime-design-system-reference-sheet.png`
