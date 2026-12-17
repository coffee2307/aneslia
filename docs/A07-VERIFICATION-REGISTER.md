# A07 ? external verification register (not run)

Status DEFERRED_TO_A07 unless stated otherwise. No automatic procurement, external service activation or deployment. A07-S is independent of A07-C. B01/B03 may prepare approved environments. Every check needs explicit evidence and owner approval before the applicable gate.

| ID | Environment / requirement | Expected evidence | Gate |
|---|---|---|---|
| S01 | Approved Linux/Node/Docker/Caddy Studio-only target | pinned build, startup logs, nonroot runtime, health and isolated routes, no Cloud/AI dependency | G2 |
| S02 | Physical iOS/Android and desktop browser matrix | screenshots, gestures, font/menu/popup, scroll/viewport, fallback and accessibility results | G2 |
| S03 | Supported GPU/driver and low-memory hardware | real render metrics, VELAR/ORVANE motion/fallback, no device crash; distinguish local emulation | G2 |
| S04 | Approved network/bandwidth profiles | first load, video quality, caching/range, timeout/fallback, no hidden external dependency | G2 |
| S05 | Approved HTTPS/reverse proxy/domain | TLS, headers, cache policy, private origin, route/DNS rollback; no DNS change without approval | G2 |
| S06 | Target load and recovery | authenticated/anonymous scope as applicable, p95/errors/resources, restart and rollback drill, cost/bandwidth baseline | G2 |
| C01 | Actual PostgreSQL target and isolated migration | compatibility, DDL lock/timeout/concurrency, logical export/import, data and tenant reconciliation | G3 |
| C02 | Approved Linux/Docker/Caddy Cloud lean | configuration, startup/health, private DB/firewall, no AI process, restart and rollback | G3 |
| C03 | Real PG transaction and authorized API load | event/receipt dedup, quota/role/revoke races, lock contention, rate-limit architecture, p95/error/resource metrics | G3 |
| C04 | Approved auth/email delivery and recovery | verified email, TOTP/reset/session, safe admin bootstrap, delivery/failure handling | G3 |
| C05 | Separately approved payment integration or manual route | webhook verification, duplicate/reconciliation/refund/failure, real ledger and invoicing policy; do not enable live billing by default | G3 |
| C06 | Encrypted off-host backup and separate restore target | checksum, key recovery, actual restore/tenant verification, RPO/RTO, retention and tested rollback | G3 |
| C07 | Authorized external monitoring and security review | DNS/HTTPS verification, SSRF and abuse review, dependency and independent security review, alerts, incident process | G3 |
| C08 | Approved physical/browser/network SaaS matrix | UI flows, error recovery, device/accessibility and performance evidence | G3 |

Separate local/commercial holds (not A07 infrastructure deferrals): A03 asset provenance/rights, Keys upstream terms, Qrio public-exposure permission, generated-media commercial and redistribution rights; A04 supplemental QR quota/current-target and delete-audit tests not executed; commercial privacy/customer terms and data lifecycle/closure policies. Resolve before affected commercial release. No inference runtime, model acquisition or GPU compute procurement for AI in A07; C01?C07 and G4?G6 remain separate.
