# Cloud integration (A09/A10)
Standalone Next.js templates: configure NEXT_PUBLIC_CLOUD_ORIGIN and NEXT_PUBLIC_CLOUD_SITE_KEY.
Digital Creators (Vite): use VITE_CLOUD_ORIGIN and VITE_CLOUD_SITE_KEY.
Register the exact deployed origin in Cloud and use its public site key, not an admin token.
The shared Studio preview uses NEXT_PUBLIC_CLOUD_STUDIO_PREVIEW_SITE_KEY instead; register the Studio preview origin as a separate site. Preview forms remain drafts.
Hospitality Booking standalone additionally supports NEXT_PUBLIC_CLOUD_BOOKING_KEY and NEXT_PUBLIC_CLOUD_FORM_KEY when linked to the corresponding Cloud records.
No keys: no tracker and no live form submissions. Never put private credentials in NEXT_PUBLIC or VITE variables.
Analytics starts only after visitor opt-in and stops on withdrawal. SDK and Web Vitals library are served from Cloud. The initial document is measured; client navigations have pageviews but no invented per-route CWV.
Use templates/shared/cloud-analytics.template.txt as the canonical component; each standalone copy must retain the appropriate router and environment bindings.
