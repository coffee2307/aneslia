# HIVEN asset sources

All images and the hero video are loaded at runtime from the exact URLs in the owner brief. They are **not** re-hosted in this repository.

- Hero plate, final scene plate, jar cutout, hand cutout, sheet 1 and sheet 2: `https://images.higgs.ai/` image proxy (Access-Control-Allow-Origin: `*`) fronting `d8j0ntlcm91z4.cloudfront.net`.
- Hero water video: `https://d8j0ntlcm91z4.cloudfront.net/.../hf_20261123_070127_46bf2fe6-4037-462d-aa6a-55d52b357a2d.mp4` (1168×784, 24 fps, 5.04 s, H.264, no audio).
- Fonts: Google Fonts (Outfit 400/500/600, Playfair Display 400/500, `display=swap`).

The jar and hand cutouts are cleaned in the browser before the intro (crop → alpha erode ×2 → feather ×1 → WebP 0.92); if the CORS/canvas step fails the component falls back to the raw URL.

Rights: HIVEN is a fictional brand from the owner recreation brief. Verify downstream usage rights before any production use.
