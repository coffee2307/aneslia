# SONIQ — Sound (Aneslia demo)

A music-brand website for the fictional wireless-audio brand SONIQ. The Home page is a full-screen product story: one pair of headphones stays on screen while four scenes change around it — a lavender misty lake hero, five audio-feature chips, three benefit rows, and a dark listening studio with a pedestal. The template also ships full About and Contact pages.

## Motion effects
- Hero: drifting aurora blobs, expanding sound rings, equalizer bars, scroll hint, letter-by-letter wordmark with a shine sweep, staggered nav links.
- Product: gentle levitation, pointer tilt (desktop), pulsing glow, and 3D scene transitions driven by scroll, swipe, keys or nav.
- Scene 1: floating feature circles with rotating dashed and conic rings, icon pop-in.
- Scene 2: soft drifting glow blobs, staggered rows, equalizer accent.
- Scene 3: pulsing light beam, rising particles, dim equalizer, word-by-word tagline reveal, shine sweep on the Discover button.
- Scene dots (clickable), pointer glow follower.
- About / Contact: scroll reveal, animated stat counters, image zoom, marquee strips, hover lifts, sticky header that compacts on scroll, animated equalizer in the footer and CTA band.
- Everything turns off under `prefers-reduced-motion: reduce` (and the pointer glow is hidden on touch screens).

## Behaviour
- The Home page never scrolls natively. Each wheel flick, swipe, arrow key or nav link plays one time-based transition; input is locked for 1000 ms after a step.
- `About` and `Contact` are real pages (`/template-demos/campaign-landing/about` and `/contact` in the host demo). The Contact page has a form that opens the visitor's email app; it stores no data.
- `?view=products|features|story` opens the Home story on that scene.
- Desktop/landscape and portrait layouts are separate, with two scaling units (`s` cover for plates, `c` contain for UI).
- Assets are local (`public/images/`, mirrored to `/sovereign/campaign-landing/images/` in the host); see `public/ASSET-SOURCES.md`.
- Test hook: `window.hiven = {go(n, instant), state}` (internal name kept for the template tests).
- Route and template ID are unchanged: `/template-demos/campaign-landing`, slug `campaign-landing`.

Standalone: `npm ci && npm run build && npm run start`. Integrated: `/template-demos/campaign-landing`, `/template-demos/campaign-landing/about`, `/template-demos/campaign-landing/contact`.
