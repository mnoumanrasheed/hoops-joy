# Hoops & Joy Next.js source

Full-stack source for a MongoDB-backed embroidery shop. The storefront is intentionally non-orderable until the owner supplies product prices and approved media and confirms policies. No real secrets, orders or prices are bundled.

## Local start

Use Node.js 20.9+ and MongoDB. Run:

```powershell
Copy-Item .env.example .env.local
npm install
npm run seed
npm run bootstrap
npm run dev
```

Set `MONGODB_URI`, a random `AUTH_SECRET` of at least 32 characters, and one-time `ADMIN_BOOTSTRAP_EMAIL` and `ADMIN_BOOTSTRAP_PASSWORD` before bootstrap. Bootstrap prints a TOTP secret once; register it in an authenticator app. Remove bootstrap password from `.env.local` after use. Login at `/admin/login` with password and current six-digit code.

To test: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`. The PDF endpoint needs a Chromium binary: `npx playwright install chromium`. When unavailable, use the bill page's Print button and save as PDF.

## Setup and operations

Owner-approved product prices and Cloudinary public image URLs are entered in admin. Set `whatsapp`, `deliveryFee`, `policiesApproved` and optional `freeDeliveryThreshold` in settings before checkout. Payment accounts stay hidden until explicitly verified through owner TOTP. The generic admin editor edits structured JSON and requires care; do not paste untrusted URLs or unapproved copy. Cloudinary private upload requires cloud name, key and secret. No card payment exists.

Configure `RESEND_API_KEY`, `EMAIL_FROM`, `BUSINESS_EMAIL`, and run `/api/cron/outbox` with `Authorization: Bearer <CRON_SECRET>` periodically. Run `/api/cron/retention` daily with the same header; set private asset `deleteAfter` when delivery is recorded. Schedule both on a durable host scheduler. Configure TLS, canonical domain and database backups at the host. Keep `.env.local` private.

See `docs/OWNER_ACTION_REQUIRED.md`, `docs/DECISIONS.md` and `docs/ASSET_IMPORT_REPORT.md` before launch. External services cannot be smoke-tested without owner credentials.

## Project layout

| Path | Contents |
|---|---|
| `src/app/` | Pages and API routes |
| `src/components/` | UI, grouped by `layout`, `home`, `shop`, `forms`, `bill`, `admin` |
| `src/lib/` | Data access, pricing, orders, security and storefront copy (`content.ts`) |
| `src/styles/` | CSS by area; `responsive.css` holds the breakpoints and is imported last |
| `public/photos/` | Product photos, named by product code (see the README there) |
| `public/art/` | Drawings shown for designs that have no photo yet |
| `scripts/` | Database seed and first-admin setup |
| `tests/` | Unit tests |
| `docs/` | Project notes and owner actions |

Run `npm run format` before committing.
