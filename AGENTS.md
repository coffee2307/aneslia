# Aneslia Studio development guidelines

## Workspace and artifacts

- This repository is the studio working tree at `F:\Aneslia\studio`. Its git worktrees live in
  `F:\Aneslia\worktrees\studio\*`; old frozen worktrees are in `F:\Aneslia\archive\worktrees\studio\*`.
  Move worktrees only with `git worktree move` and fix them with `git worktree repair`.
- Never create temporary files at the repository root. Put test output in `.artifacts/`:
  `.artifacts/screenshots`, `.artifacts/videos`, `.artifacts/traces`, `.artifacts/logs`,
  `.artifacts/temp`, `.artifacts/reports`. Delete artifacts when the task is done.
- Reusable QA scripts go in `scripts/qa/` (or stay in `scripts/` when imported by other scripts).
  Official reports go in `docs/qa/`. One-off patch scripts are not kept in the repository.
- Check `git status` before and after editing. Never overwrite uncommitted work, never use
  `git reset --hard` or `git clean -fdx`, never force push. Commit only files that belong to the task.
- Do not push or deploy without separate owner approval. Keep production/staging flags off.
- Never commit `.env*`, local databases, keys, tokens, screenshots or backups.

## Brand naming

- Official brand: **Aneslia** (Aneslia Studio, Aneslia Cloud, Aneslia Foundation). Do not add new
  `Athena` identifiers.
- New files/components/assets use `Aneslia` / `aneslia-`.
- Keep for compatibility (see `F:\Aneslia\docs\qa\LEGACY_COMPATIBILITY_REGISTER.md`):
  `ATHENA_*` and `NEXT_PUBLIC_ATHENA_*` environment variables, `athena_*` database tables/roles,
  `athena-*` CSS classes/data attributes/localStorage keys that pages and public scripts share,
  and public asset URLs that external pages may reference.
- Files locked by `config/showroom-protection.json` (BLACK VELOCITY showroom) must not be edited
  without a new explicit owner approval and an updated protection contract.
- Historical docs keep their original file names (`docs/ATHENA-*.md`, `docs/ATHENA_*.md`).

## Mandatory interaction design rule
Never show the browser-default blue tap highlight, focus box on pointer activation, or text-selection flash on buttons, links, tabs and interactive controls. Apply transparent tap highlight globally and nonselectable control labels. Preserve a clearly visible keyboard-only focus indicator in the site's own palette or currentColor. Preserve intentional brand-specific selected states and text selection in editable fields. Apply this to Aneslia and all hosted/standalone templates, and verify with mobile and keyboard tests. Do not use generic numbered slash decorations (A / B) as visual labels. Motion should be progressive, responsive and respect reduced-motion preferences; never override existing scroll-driven scenes.

## Single source of template information
All hosted demo info popups must mount `public/aneslia-demo-info.css` and the shared info scripts (`public/aneslia-digital-demo-info.js`, `public/aneslia-qrio-demo-info.js`, or the shared `athena-demo-info.js` renderer where present) and use their shared CSS in a shadow root. Prices and titles come from `data/templates.json` through `/api/template-info`. Never create a separate per-template information popup. Standalone customer exports intentionally omit Aneslia sales overlays.

## Verification
`npm run typecheck`, `npm run test:unit`, `npm run build` (Node.js 24). Run focused tests only for the
changed logic; report what was checked and what was not.
