# HIVEN — Raw Honey (Aneslia demo)

A single-page, full-screen product story for the fictional raw-honey brand HIVEN. One honey jar stays on screen while four scenes change around it: a misty lake hero, an ingredients ring, a hand presenting the jar beside three benefits, and a dark kitchen with the jar on a wooden pedestal.

- The page never scrolls natively. Each wheel flick, swipe, arrow key or nav link plays one time-based transition; input is locked for 1000 ms after a step.
- Desktop/landscape and portrait layouts are separate, with two scaling units (`s` cover for plates, `c` contain for UI).
- Assets load from the exact owner URLs (see `public/ASSET-SOURCES.md`), never re-hosted.
- `prefers-reduced-motion` changes scenes instantly and never plays the video.
- Test hook: `window.hiven = {go(n, instant), state}`.
- Route and template ID are unchanged: `/template-demos/campaign-landing`, slug `campaign-landing`.

Standalone: `npm ci && npm run build && npm run start`. Integrated: `/template-demos/campaign-landing` (the single page is rendered for every section route).
