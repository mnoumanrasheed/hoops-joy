# Database

Mongoose models: Product, Order, Admin, Settings, Counter, CustomRequest, Discount, Review, Contact, Newsletter, Exhibition, Media, Audit, Outbox and RateLimit. Code, slug, bill number, token hash, idempotency and account email fields are uniquely indexed. `npm run seed` inserts catalogue drafts without overwriting owner edits.

Order lines snapshot unit prices and Unicode choices. Settings contain delivery, advance and payment verification controls. Payment changes are owner and TOTP gated. A production deployment should use a MongoDB replica set and strengthen the order/discount write into a transaction if coupon caps are used at volume.

