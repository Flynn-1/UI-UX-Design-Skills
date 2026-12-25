# Showcase Hero Effects Catalog

9 high-impact, signature hero concepts. Use **at most 1 signature effect per page**, keep real text readable in HTML (`>= 4.5:1`), cap WebGL/canvas DPR at `2`, and always provide a static fallback for reduced motion or low-power devices.

| Effect | Concept & Stack | Budget / Accessibility |
| --- | --- | --- |
| **Exploded view** | Product layers separate along Z/Y axis on scroll (CSS 3D transforms or Three.js/GLTF) | Lazy-load 3D; static stacked fallback on mobile/reduced motion |
| **Before / after hero** | Interactive draggable divider slider revealing transformation (`clip-path: inset(...)`) | Keyboard-operable range `<input>` controlling the split position |
| **Liquid distortion** | Subtle SVG `<feDisplacementMap>` or WebGL shader ripple on hover/scroll | Static crisp image fallback; never put readable body text inside heavy distortion |
| **Particle portrait** | Canvas/WebGL points forming an image/logo that react gently to pointer | Cap particle count; pause off-screen (`IntersectionObserver`); static image fallback |
| **Magnetic type** | Display letters nudge slightly toward cursor (`translate3d`, small radius) | Render real accessible `<h1>` text; disable on touch (`hover: hover`) & reduced motion |
| **Spotlight reveal** | Cursor-tracked radial mask (`mask-image` / `clip-path`) illuminates hidden detail layer | Base layer stays legible before any mouse movement |
| **Gravity headline** | Words/glyphs drop with subtle physics/spring settle once on entry | Pure CSS/light JS; instant readable headline under reduced motion |
| **Split-flap headline** | Mechanical airport-board character flip cycling short keywords | Announce final static text cleanly (`aria-label`); stop loop after 1–2 cycles |
| **Dither explosion** | Retro ordered-dither/pixel particles scatter & resolve into product visual | Offscreen canvas + capped DPR (`≤ 2`); crisp static image fallback |
