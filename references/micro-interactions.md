# Micro-Interactions Catalog

Concrete specs for 29 signature UI micro-interactions. All honor `prefers-reduced-motion: reduce` (instant state swap or subtle fade) and animate compositor properties (`transform`, `opacity`, `clip-path`) wherever possible.

| Pattern | Behavior & Implementation | Guardrail |
| --- | --- | --- |
| **Dark mode wipe** | View Transitions API (`document.startViewTransition`) + circular `clip-path` expanding from toggle click coords (`400 ms`) | Fallback to instant theme flip; update `color-scheme` on `html` |
| **Number odometer** | Vertical digit strip translating `translateY(-n * 1em)` per changed digit (`tabular-nums`, `350 ms`) | `aria-label` holds full static value for screen readers |
| **Text decode** | Short character scramble settling left-to-right (`250–450 ms`) | Never hide final text from DOM/SSR; skip on reduced motion |
| **Drag lift** | On grab: `scale(1.03)` + slightly elevated shadow; on drop: crisp spring settle | Keyboard reorder fallback (`aria-grabbed` / buttons) |
| **Avatar fan-out** | Overlapping avatars shift outward via `translateX` on hover/focus to reveal names/tooltips | Wrap hover in `@media (hover: hover) and (pointer: fine)` |
| **Toast stack** | Collapses into stacked cards (`scale` + `translateY`), expands cleanly on hover/focus | `role="status"`; never auto-dismiss critical errors |
| **Swipe actions** | Horizontal pan reveals delete/archive beneath (`touch-action: pan-y`) | Always mirror action as a visible button/menu for pointer/keyboard |
| **Checkmark draw** | SVG path `stroke-dasharray` / `stroke-dashoffset` animating `1 → 0` (`280 ms`) | Keep final check visible even without animation |
| **Carousel depth** | Active slide `scale(1)` / full opacity; neighbors slightly scaled down (`0.92`) with muted opacity | Scroll-snap (`scroll-snap-type: x mandatory`) + prev/next buttons |
| **Delete collapse** | Fade/shrink row (`opacity` + `grid-template-rows: 1fr → 0fr`), smooth gap close (`220 ms`) | Announce removal via `aria-live`; offer Undo toast when destructive |
| **Toggle squash** | Thumb stretches briefly along travel axis (`scaleX(1.25)`) mid-slide then snaps round | Native `<input type="checkbox" role="switch">`; ≥ 44 px hit area |
| **Hold to confirm** | Circular/linear progress fill while pressed (`800–1200 ms`); fires action at 100%, resets on release | Support keyboard `Space`/`Enter` hold + accessible instructions |
| **Magnetic button** | Slight `translate3d` pull toward cursor within hover zone (`≤ 8–12 px`) | `@media (hover: hover) and (pointer: fine)`; `rAF`-throttled |
| **Tab / tap pill glide** | Shared active pill slides behind selected item using `transform` (`FLIP` / View Transitions) | Single `role="tablist"` with arrow-key navigation |
| **Button to progress** | Button morphs smoothly into inline spinner/progress bar while preserving width | Never shrink layout (`min-width` locked); disable double-submit |
| **Origin-aware menu** | Set `transform-origin` to trigger edge/corner (`scale(0.95 → 1)`, `opacity`, `160 ms`) | Esc + outside click dismiss; restore focus to trigger |
| **Search expand** | Icon button expands pill smoothly using `transform`/`clip-path` or `grid` transition, focuses input | Keep `aria-label` on trigger and Esc to collapse/clear |
| **Velocity tilt** | Scroll/drag velocity applies subtle `rotateX`/`rotateY` or `skewX` (`≤ 6°`), springs back to `0` | Clamp max angle; zero tilt under reduced motion |
| **Liquid heart** | Press scale pop + tiny particle ring burst (`transform`/`opacity`, `350 ms`) | Keep instant filled/unfilled state readable without particles |
| **Filter reflow** | Reorder/filter list items smoothly using `FLIP` (`transform`) or `startViewTransition()` | Announce result count via `aria-live="polite"` |
| **Spotlight border** | Radial gradient border glow follows cursor via CSS vars (`--mx`, `--my`) on hover | Low intensity; `@media (hover: hover)`; one container at a time |
| **Bottom sheet spring** | Draggable mobile sheet with snap points and rubber-band overscroll | Close button + Esc + backdrop tap; lock background scroll |
| **Floating label** | Label rests inside input, glides above (`translateY` + `scale(0.8)`) on focus or non-empty | Real `<label for>`, never placeholder-only |
| **Sticky header shrink** | Slight height/padding compacting on scroll (`transform` or logo scale) | Avoid abrupt layout jumps; set `scroll-padding-top` |
| **Accordion glide** | Expand/collapse via `grid-template-rows: 0fr → 1fr` (or `<details>` interpolation) | Keep `aria-expanded` / semantic `<details><summary>` |
| **Badge pop** | Notification count enters with brief `scale(0.6 → 1.1 → 1)` (`220 ms`) | Update count cleanly with `aria-live` when important |
| **Scroll reveal stagger** | Children fade/rise (`translateY(16px → 0)`) staggered `40–80 ms` (≤ 4 per row) | Never stay `opacity: 0` if JS fails or reduced motion is on |
| **OTP auto-advance** | Typing moves focus to next digit box; Backspace returns; paste fills all boxes | `inputmode="numeric"`, `autocomplete="one-time-code"` |
| **Underline sweep** | Link underline scales left-to-right (`transform: scaleX(0 → 1)`, `transform-origin: left`) | Preserve visible resting underline or ≥ 4.5:1 link contrast |
