# Notes for Claude

Two projects live here. Ask which one the user means if it is not clear.

1. **Current work: `html-to-webgl/`** — converting the user's density workshop deck (`html-to-webgl/source/presentation/deck2.html`) to WebGL. Start from `html-to-webgl/NEXT_SESSION_PROMPT.md` (what to read and do), then `html-to-webgl/PLAN.md` (approved palette, layout and motions), then the end of `html-to-webgl/source/worklog.md`.
2. `density-deck/` — the earlier 3-slide WebGL deck; its notes are in `density-deck/SUMMARY.md`.

- `density-deck/index.html` — the 3-slide WebGL deck on standard density (Arabic, RTL). Published at https://claude.ai/artifact/MnbPBQpkuoPVvcQytb5CtB
- `density-deck/prototypes/` — test benches (drop + ripple, SVG tanker → WebGL particles/tear).
- `skills/webgl-slide-transitions/` — skill with the working transition code; `skills/webgl-slide-transitions.skill` is the packaged file.
- `cistern_wagon_presentation.html`, `cistern_wagon.glb` — the user's earlier work, untouched.

The user writes Iraqi Arabic and is learning to code: answer simply and briefly, one question at a time.
Files are artifact pages: no `<html>/<head>/<body>` tags (the viewer wraps them). To preview locally, wrap them in a minimal HTML document.

`html-to-webgl/reference/last-boring-slide.html` is the user's original cinematic deck (5 MB, minified, very long lines): grep it, never read it whole.
