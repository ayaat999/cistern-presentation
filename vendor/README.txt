three.js r169 build — MIT License, (c) 2010-2024 three.js authors
https://github.com/mrdoob/three.js

three.global.js is the official three.module.min.js with its ESM export clause
rewritten to `window.THREE = {...}` so it loads as a classic script. That lets the
presentation run from a plain file:// double-click with no internet connection —
ES module imports are blocked by CORS on file:// URLs.
