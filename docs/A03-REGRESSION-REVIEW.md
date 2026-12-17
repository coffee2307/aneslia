# A03 regression review ? 2026-12-17
Authority: ATH-ARCH-001 sections 7, 21, 22. Local source QA, not release acceptance.

## Evidence
- Original Studio 57f75c52: 104 selected read-only source regression tests, 76 pass / 28 fail. Candidate 7741dd12: same 104 plus 8 STUDIO_ONLY checks, 84 pass / 28 fail. Failure locations identical (25 unique locations, 28 tests). No new failure location from STUDIO_ONLY.
- Corrected four outdated test contracts on the isolated candidate only: shared popup versioned script and storage preference, including all nine static entries; preview manifest 48 mandatory + 6 optional localized WebP entries, Digital Creators default PNG, all 54 actual asset hashes verified; registry 65 real unique-per-template local image references, exact per-concept counts and VELAR named configurator entry. No app code, asset or protection manifest changed. Existing 24 failing tests retained.
- Real Chrome local fixture used the actual shared popup JS/CSS and catalog derived from current registry, with GET-only loopback and cross-origin requests denied. Both 1440x900 and 390x844 passed title/price, collapse, persistence through same-template navigation, reopen, Escape and embedded suppression. This is not a full template interaction or candidate artifact smoke.
- Same selected source suite after contract review: 112 tests, 88 passed, 24 failed, no skipped. Original comparison and raw logs under F:\Athena Cloud Backups\a03-studio-only-20261217. Test coverage not reduced. No test deletion.
- Protected showroom hash mismatches (pre-existing, not changed here): components/immersive/McLarenShowroomScene.tsx (58a16f38bd -> 67c6ad4dd5), components/templates/WorldImmersiveHome.tsx (43cd012fbd -> 7864fa90d9), lib/showroom-performance.ts (e5c2f19c23 -> 28a7a4fdda). Do not update protection lock or revert without source history, visual/GPU QA and required owner approval.

## Remaining A03 blockers / responsible parties
- Developer: investigate legacy concept assertions for North/My Kayyy, An Nhien/AVJ, NEST/Meridian, Sora, fashion and template metadata; reconcile only with verified current design and substantive replacement checks. Investigate branding/locale/glyph and font/navigation issues; do not blanket mark stale.
- Developer + owner: inspect protected showroom history and verify actual GPU/fallback behavior before approving any new hash. Keep protection gate red meanwhile.
- Operator: Windows physical available 1310 MiB; commit headroom 1027 MiB (31.87 GiB limit, 30.86 GiB committed). Do not start full Next build in this state. Free resources via safe owner-controlled session management, not forced application termination or paging changes. For first build attempt use clean isolated source, existing low-memory build option, one worker, no real provider variables, and monitor resource headroom. No build performed here.
- Developer: after resource gate, reproducible build and full typecheck, built artifact manifest/secret review, HTTP and Chrome smoke, actual phone/desktop interaction and media/GPU performance, source-to-deployment mapping. Existing STUDIO_ONLY candidate remains local only.

G0/A00 has a separate baseline PASS recorded in Cloud BASELINE.md. A03 and G1 remain OPEN; no public deployment or costs.
