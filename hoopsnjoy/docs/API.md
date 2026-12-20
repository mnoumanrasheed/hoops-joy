# API

- `POST /api/checkout`: validated cart and customer input; creates server-priced bill.
- `GET /bill/:token`: private bill preview; `GET /api/bill/:token/pdf`: A4 PDF.
- `POST /api/custom-order`: multipart custom request and up to five private images.
- `POST /api/public/contact`, `/api/public/newsletter`, `/api/public/track`: public forms with MongoDB-backed rate limits.
- `POST /api/admin/login`: password and TOTP login; `POST/PATCH /api/admin/:section/:id?`: role-checked admin edits.
- `GET /api/admin/media/:id`: admin-only short lived private Cloudinary link.
- `GET /api/cron/outbox`, `/api/cron/retention`: bearer-secret scheduled operations.

Every mutation checks same origin where browser-origin headers are provided. Production should add a deployment edge WAF and Turnstile if abuse occurs.

