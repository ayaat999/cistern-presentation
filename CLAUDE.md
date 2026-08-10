# CLAUDE.md

Guidance for AI assistants working in this repository.

## What this is

A single-file, self-contained web presentation about **cistern wagon (tanker truck) gasoline
loading specifications**. Five slides of technical content (capacity, operating pressure,
safety systems, tank materials) rendered as HUD-style glass panels over a live Three.js
scene containing an orbiting 3D model of the wagon.

It is a static document, not an application. There is no framework, no build step, no
package manager, no test suite, and no server-side code.

## Repository layout

```
cistern_wagon_presentation.html   The entire presentation — markup, CSS, and both scripts
cistern_wagon.glb                 glTF 2.0 binary model of the cistern wagon (~12 MB)
CLAUDE.md                         This file
```

That is the whole repo. There is no `package.json`, `README`, license, CI config, or
`.gitignore`. Do not add tooling, dependencies, or a build pipeline unless explicitly asked —
the single-file, zero-install property is the point of this project.

## Running it

Open `cistern_wagon_presentation.html` directly in a browser. `file://` works; no local
server is required, because every dependency is fetched over HTTPS.

**An internet connection is mandatory.** Three.js, `GLTFLoader`, *and* the 3D model all come
from CDNs. Offline, you get the styled slides over an empty dark scene with a grid and
particles.

## The one thing to know: the GLB is loaded from a CDN, not from disk

`cistern_wagon_presentation.html:713` loads the model from:

```
https://cdn.jsdelivr.net/gh/ayaat999/cistern-presentation@main/cistern_wagon.glb
```

That is jsDelivr serving **the `main` branch of this repository**, not the local file sitting
next to the HTML. Consequences:

- Editing or replacing `cistern_wagon.glb` locally changes **nothing** in the rendered page.
- A new model only appears after it is committed and pushed to `main`, and after jsDelivr's
  branch cache expires (branch URLs are cached; purge via `purge.jsdelivr.net` to speed this up).
- The URL is pinned to a moving branch, so anyone's push to `main` changes what viewers see.
- If asked to preview a local model, switch the loader to a relative path (`'cistern_wagon.glb'`)
  — but note that `file://` will then hit CORS restrictions in most browsers and needs a local
  static server (e.g. `python3 -m http.server`). Do not leave a relative path committed without
  saying so; it breaks the CDN-hosted setup.

## Third-party dependencies (all CDN, version-pinned)

| What | Source |
| --- | --- |
| Three.js r128 (ESM) | `cdnjs.cloudflare.com/.../three.js/r128/three.module.js` |
| `GLTFLoader` | `cdn.jsdelivr.net/npm/three@0.128.0/examples/jsm/loaders/GLTFLoader.js` (dynamic `import()`) |
| Model | `cdn.jsdelivr.net/gh/ayaat999/cistern-presentation@main/cistern_wagon.glb` |

Two things to be careful about here:

1. **Two CDNs for the same library.** The `examples/jsm` loader imports Three.js via a relative
   path, so it pulls jsDelivr's copy of `three@0.128.0` alongside the cdnjs copy already loaded.
   Two module instances of Three.js end up in memory. It works today because `GLTFLoader` only
   constructs objects rather than doing cross-copy `instanceof` checks, but anything added that
   compares types across the boundary will fail confusingly. Prefer sourcing both from the same
   CDN if you touch this.
2. **r128 is old.** Its API differs from modern Three.js: `renderer.outputEncoding` /
   `THREE.sRGBEncoding` (replaced by `outputColorSpace` in r152+), and `examples/jsm` paths that
   later releases restructured. Don't apply modern-Three.js idioms without bumping the version
   in all three URLs together.

## Code organization inside the HTML

One file, four regions:

- **`<style>` (lines ~7–427)** — CSS custom properties in `:root`, then one clearly commented
  block per slide, then navigation and `@keyframes`.
- **Slide markup (lines ~438–635)** — one `<div class="slide" id="slide-N">` per slide, plus
  fixed-position chrome (corner marks, slide counter, nav bar).
- **`<script type="module">` (lines ~645–777)** — the entire Three.js scene: renderer, lights,
  ground/grid, particle field, GLB loading, a hand-rolled spherical orbit camera, and the
  render loop.
- **`<script>` (lines ~780–813)** — slide state machine: dot construction, `goTo()`,
  `changeSlide()`, keyboard bindings.

The two scripts do **not** share scope. The Three.js code is a module with its own scope; the
slide logic is a classic script exposing `changeSlide` on `window`. To drive the camera from
slide changes, you must deliberately bridge them (e.g. `window.addEventListener` on a custom
event, or hang a hook off `window` from the module).

## Conventions

- **Styling:** dark theme driven by `:root` variables — `--green: #00e5a0` (primary accent,
  used for every highlight), `--blue: #0088ff`, `--dark: #060910`, `--panel`, `--border`. Use
  these rather than hardcoding hexes. Note `--dark` is duplicated as a literal `0x060910` in
  the Three.js scene background and fog; keep them in sync.
- **Panels:** `rgba(0,0,0,0.5–0.6)` + `backdrop-filter: blur(15–20px)` + `1px solid var(--border)`
  + `border-radius: 12–16px`. Copy an existing panel rather than inventing a new treatment.
- **Type scale:** `clamp()` for headline sizes; small uppercase labels with wide `letter-spacing`
  for keys; `rem` throughout.
- **Reusable row primitive:** `.spec-row` (key/value flex row with a bottom border) is used on
  slides 2, 3, and 5. Reach for it before writing new layout.
- **Naming:** kebab-case classes, semantically prefixed per slide (`hero-*`, `spec-*`,
  `pressure-*`, `gauge-*`, `safety-*`, `mat-*`).
- Inline `style="…"` appears for one-off spacing and per-item colors; that is the established
  pattern here, not something to refactor away.

## Adding or reordering slides

Three places must stay in sync:

1. A `<div class="slide" id="slide-N">` in document order — IDs must be **contiguous from 1**,
   since `goTo()` addresses slides by `'slide-' + n`.
2. `const total = 5;` at `cistern_wagon_presentation.html:781`. The nav dots and the `NN / NN`
   counter are both generated from it.
3. The entry-animation restart in `goTo()` uses a hardcoded selector list of animated class
   names. A new animated root element will not re-animate on revisit unless its class is added
   to that list (or it carries an inline `animation` style, which the `[style*="animation"]`
   part of the selector catches).

Slides are `display: none` → `flex`, so each slide's `#slide-N` rule owns its own alignment.

## Known quirks (verified by reading the code — leave alone unless fixing deliberately)

- **The load-time camera framing is dead code.** The `loader.load` callback sets
  `camera.position` / `lookAt` from the model's bounding box, but the render loop calls
  `updateCam()` every frame once `model` is set, which recomputes the camera from the
  `theta`/`phi`/`radius` orbit state and overwrites it. Framing is effectively fixed at
  `radius = 18`, target `(0, 1.5, 0)`. Fix by feeding the computed distance into `radius` and
  `tgt` instead of writing to the camera directly.
- **GLB load failures are silent.** The `try/catch` around `loadModel()` only covers the dynamic
  `import()`; `loader.load()` reports failures through an `onError` callback that isn't
  supplied, so a 404 or CORS failure on the model produces no warning. The
  `'GLB not found'` message is misleading — it only fires when the *loader module* fails to load.
- **Hover states on slide content never trigger.** `.slide` sets `pointer-events: none` and
  nothing re-enables it for slide children, so `.safety-card:hover` is unreachable. This is also
  what lets mouse-drag orbiting work through the slide overlay. Re-enabling pointer events on a
  panel will block camera dragging over that region — that's the tradeoff.
- **Touch is unsupported.** Orbit/zoom are bound to `mousedown`/`mousemove`/`wheel` only; there
  are no touch or pointer handlers, and no swipe navigation. The nav buttons and dots do work on
  mobile.
- **Auto-rotation only starts after the model loads** (`if (model && !isDrag)`), and never
  resumes any easing after a drag — it simply continues from wherever the user left it.
- **`renderer` is created with `alpha: true`** but `scene.background` is opaque, so the alpha
  channel has no effect.

## Content accuracy

The slides state real regulatory figures — DOT-406, 2.65–4 psig MAWP, 30,000–50,000 L capacity,
Class 3 flammable liquid placarding, mandatory vapor recovery and rollover protection. Treat
these as domain facts owned by the author. Do not silently "correct", round, or reword technical
values, units, or standard designations while making layout or styling changes; flag anything
that looks wrong and let the author decide.

## Git workflow

- Default branch is `main`. History was created via GitHub's web upload UI ("Add files via
  upload"), and has previously accumulated stale duplicates (`cistern_wagon_fixed.html`,
  `cistern_wagon_presentation.html.html`) that were later deleted. Prefer editing
  `cistern_wagon_presentation.html` in place over adding a parallel `*_v2.html`.
- Do commits and pushes only when asked, and never push to `main` without explicit permission —
  pushing to `main` immediately changes the model that every live viewer downloads from jsDelivr.
- The GLB is ~12 MB and stored directly in git (no LFS). Avoid committing new binary revisions
  casually; each one permanently adds its full size to repository history.

## Verifying a change

There are no tests. To check work:

1. Open the file in a browser, watch the console for errors.
2. Step through all five slides with the arrow buttons, the dots, and the arrow keys; confirm
   the counter reads `01 / 05` … `05 / 05` and entry animations replay on revisit.
3. Drag to orbit and scroll to zoom; confirm auto-rotation resumes after releasing a drag.
4. Resize the window and check the responsive `clamp()`/`min()` widths hold up.
5. If the model matters to the change, confirm it actually loaded — an empty grid means the CDN
   fetch failed, and nothing in the UI will tell you.
