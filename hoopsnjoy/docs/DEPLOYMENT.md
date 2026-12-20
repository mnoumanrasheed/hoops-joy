# Deployment

Use a Node host with persistent HTTPS, MongoDB Atlas, Cloudinary and a Chromium-capable runtime for PDFs. Set `NEXT_PUBLIC_SITE_URL` to the production HTTPS domain. Redirect HTTP and `www` to the canonical domain at the host. Add owner-owned DNS, email sender DNS and 30-day daily backup retention. Schedule outbox every few minutes and retention daily with `CRON_SECRET`. Configure monitoring of failed outbox and retention audit records. Run seed and one-time bootstrap before enabling access. Enable the site only after all items in `docs/OWNER_ACTION_REQUIRED.md` are approved.

