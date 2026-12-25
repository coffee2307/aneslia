# HIVEN — Sound (Aneslia demo)

A music-brand website for the fictional wireless-audio brand HIVEN. The Home page is a full-screen product story: one pair of headphones stays on screen while four scenes change around it — a lavender misty lake hero, five audio-feature chips, three benefit rows, and a dark listening studio with a pedestal. The template also ships full About and Contact pages.

- The Home page never scrolls natively. Each wheel flick, swipe, arrow key or nav link plays one time-based transition; input is locked for 1000 ms after a step.
- `About` and `Contact` are real pages (`/template-demos/campaign-landing/about` and `/contact` in the host demo). The Contact page has a form that opens the visitor's email app; it stores no data.
- `?view=products|features|story` opens the Home story on that scene.
- Desktop/landscape and portrait layouts are separate, with two scaling units (`s` cover for plates, `c` contain for UI).
- Assets are local (`public/images/`, mirrored to `/sovereign/campaign-landing/images/` in the host); see `public/ASSET-SOURCES.md`.
- `prefers-reduced-motion` changes scenes instantly.
- Test hook: `window.hiven = {go(n, instant), state}`.
- Route and template ID are unchanged: `/template-demos/campaign-landing`, slug `campaign-landing`.

Standalone: `npm ci && npm run build && npm run start`. Integrated: `/template-demos/campaign-landing`, `/template-demos/campaign-landing/about`, `/template-demos/campaign-landing/contact`.
