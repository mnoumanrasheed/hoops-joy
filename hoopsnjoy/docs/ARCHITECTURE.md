# Architecture

Next.js App Router serves the storefront, protected admin, and narrow JSON endpoints. MongoDB via Mongoose holds catalogue, settings, orders and audit events. All prices are resolved from published records on the server. Bills use a 256-bit HMAC-derived bearer token keyed by `AUTH_SECRET`; only its SHA-256 hash is stored. The PDF endpoint uses Playwright Chromium and escaped HTML for Unicode shaping. WhatsApp uses a prefilled `wa.me` URL that the customer must send manually. Cloudinary private uploads are served to authorized admins via short lived signed links.

The app requires MongoDB for mutations. Without MongoDB, public pages show truthful empty states. No in-process persistence is used for orders.

