# Athena Studio development guidelines

## Mandatory interaction design rule
Never show the browser-default blue tap highlight, focus box on pointer activation, or text-selection flash on buttons, links, tabs and interactive controls. Apply transparent tap highlight globally and nonselectable control labels. Preserve a clearly visible keyboard-only focus indicator in the site's own palette or currentColor. Preserve intentional brand-specific selected states and text selection in editable fields. Apply this to Athena and all hosted/standalone templates, and verify with mobile and keyboard tests. Do not use generic numbered slash decorations (A / B) as visual labels. Motion should be progressive, responsive and respect reduced-motion preferences; never override existing scroll-driven scenes.

## Single source of template information
All hosted demo info popups must mount public/athena-demo-info.js and use its shared CSS in a shadow root. Prices and titles come from data/templates.json through /api/template-info. Never create a separate per-template information popup. Standalone customer exports intentionally omit Athena sales overlays.
