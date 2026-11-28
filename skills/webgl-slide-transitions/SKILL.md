---
name: webgl-slide-transitions
description: Build cinematic WebGL presentations and transitions as a single HTML artifact — full-window canvas, beats advanced by click, and signature transitions (3D paper tear with confetti, reverse tear/heal, liquid line, drop + ripple with refraction, particles that assemble/dissolve) applied to slides, text, or shapes drawn as SVG code. Use this whenever the user wants a "wow" presentation, animated slides, a transition between slides, an effect like the "Last Boring Slide" deck, tearing/ripple/liquid/particle effects, or wants a drawing (truck, tank, logo) made in SVG and animated in WebGL — even if they only say "make it like the original", "انتقال واو", "تمزق", "قطرة", or "خل الصورة تتحرك".
---

# WebGL slide transitions

Working, tested code lives in `references/` (copy it, don't re-derive it) and full example pages in `assets/`.

| Need | Read |
|---|---|
| 3D paper tear, confetti, shadow composite, reverse heal | `references/tear.js` |
| Text that tears/floods with the picture | `references/text-snapshot.js` |
| Liquid line transition (rise forward, drain back) | `references/liquid-line.js` |
| Drop + ripples revealing the next slide | `references/drop-ripple.js` |
| SVG drawn as code → texture + particles (assemble / dust) | `references/svg-to-webgl.js` |
| Whole deck (3 slides, beats, HUD, notes, overview, M key) | `assets/density-deck.html` |
| Test bench with scrubber + storyboard thumbnails | `assets/drop-proto.html`, `assets/tanker.html` |

## Architecture that works

- One full-window `<canvas>`; scenes are fragment shaders. Each slide = several **beats**; a beat changes target params and springs animate toward them (keep the tear param overdamped so it never bounces).
- Global step index `g`; `slideOf(n)`. Crossing a slide boundary starts a transition `tr` that renders `from` and `to` into FBOs and composites them.
- Text stays DOM (Arabic shaping, accessibility). For transitions, snapshot the DOM words into a texture and draw them onto the outgoing slide, then hide the HUD instantly. For reverse transitions, populate the target step statically, snapshot it too, then hide.
- Port, don't guess. If the user points at an existing deck, read its source and copy the exact curves (the tear's `curl()`, `tearParams`, confetti timing came straight from the original and that is why it looked right).
- WebGL1 gotchas: GLSL float literals need a decimal point (`46.0`, not `46` or `2.8.`); `fwidth` needs `OES_standard_derivatives`; mesh index buffers must stay under 65 535 (split per half); declare `var` once before the code that assigns it (a later `var x=null` overwrites).

## Respect reduced motion, but let the presenter override

If `prefers-reduced-motion` is on, transitions become instant — users then report "the tear isn't there". Show a toast on load and give an `M` key that toggles motion.

## Workflow

1. Agree on the idea before code: which transition goes where, and style (flat vs semi-realistic). Fewer transitions with a reason beat many (e.g. tear only to open, drop between slides, particles between beats because dots = constant mass).
2. Prototype a new effect in a standalone test page with a time scrubber and 6 storyboard thumbnails.
3. Verify with headless Chromium (`--use-gl=swiftshader`): screenshot at fixed progress values, read the images, fix, then publish. Say plainly what was and wasn't checked (phone, light/dark, real-speed playback).
4. Integrate into the deck and republish to the same artifact URL.

## Talking with this user

Writes Iraqi Arabic, is learning to code. Reply in simple Iraqi-friendly Arabic, short, one question at a time when a decision is needed. Explain what was built and how to try it (which button, which key).
