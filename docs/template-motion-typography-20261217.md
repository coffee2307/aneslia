# Athena template motion & Vietnamese typography — 2026-12-17
Scope: Athena Studio branch forma-render-release-20261215, not Athena Cloud. Preserve all independent template art direction, cinematic scroll scenes, 3D models, video assets, navigation and pricing. No production deploy performed.

## Motion 3
- Shared source public/athena-template-motion.js and .css synchronized into all tracked standalone copies (including property and dining pages previously not wired).
- Editorial (Mellow, AVJ, Villa Sera, Bếp & Chuyện, Mộc, fashion, architecture, dining), industrial (Sora, Velar, construction), playful (Digital Creators, education, pets, campaigns), technical (Qrio/default). Profiles vary easing, entry distance and duration.
- IntersectionObserver and incremental mutation scanning; only eligible elements animate once after entering view. No pre-reveal hidden content or clipping of Vietnamese glyphs. Skip sticky/fixed/hero/3D/pinned/native animation-owned elements and dialogs. Release temporary animation classes when done. Remove generic JS press animation to avoid duplicate native menu/dialog animations. Respect reduced motion, recording mode, keyboard focus and no default blue tap highlight.
- Popup uses a single transition owner during first mount; cancel initial animation on user toggle; preserves session collapse preference.

## Typography
- Mellow: Vietnamese Fraunces serif headings, existing Be Vietnam Pro body and English display identity. Remove full-page font-loading visibility gate and forced all-Arial fallback; font-display swap; reduce eager preloads.
- AVJ: retain Playfair Display headings/brand, self-host Be Vietnam Pro for UI, commerce and form text.
- Velar: Space Grotesk for technical headings, Be Vietnam Pro for UI; retain native car visuals.
- Digital Creators: retain geometric Outfit for Latin brand and Be Vietnam Pro for Vietnamese, serve fonts locally in preview and export.
- Qrio: self-host Be Vietnam Pro on pages formerly using Google Fonts.
- Sora: retain Anton/Archivo/JetBrains Mono and use swap instead of blocking font faces. Preserve Mỳ Kayyy, Villa Sera and Bếp & Chuyện editorial fonts.
- Font assets sourced from already installed Fontsource packages, with their original license texts; only required WOFF2 subsets. No external font download.

## Regression
Run from root: node scripts/template-motion-typography-qa.mjs (Chrome channel installed). It starts a temporary local static fixture server and uses a mock template-info endpoint; external network blocked for the page suite. Final run: 18 checks (nine immersive pages × 390px and 1440px), zero pageerror, zero horizontal document overflow, one motion progress element, font load checks on five newly localized families/pages, reduced-motion cleanup, popup toggle/reload persistence and dynamic reveal fixture passed. Actual mobile screenshots reviewed for Mellow and AVJ; Velar shows retry screen with external image CDN intentionally blocked. This does NOT certify the remote Velar source images, 3D render, Qrio live integrations, all navigation/subpages, or standalone Next build. Full Next.js production build and live deployment not performed due to limited machine memory and existing unrelated local work. No animation FPS benchmark was measured. Existing dirty next-env.d.ts and tsconfig.json changes intentionally untouched.
