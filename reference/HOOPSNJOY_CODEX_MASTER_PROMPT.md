# MASTER BUILD PROMPT — HOOPS & JOY

**Project:** Hoops & Joy Embroidery — professional, production-oriented, mobile-first full-stack e-commerce and personalised-order website  
**Intended domain:** `https://hoopsnjoy.com`  
**Brand reference:** `https://www.instagram.com/hoopsnjoy/`  
**Framework requirement:** **Next.js App Router + TypeScript** (NOT WordPress/WooCommerce)  
**Data:** **MongoDB**  
**Images/media:** **Cloudinary**  
**Checkout:** create professional bill / PDF and transfer order to **WhatsApp**; NO card payments or on-site payment collection at launch.  
**Instructions to Codex:** Execute this specification by writing, running, testing and improving working application code in the current repository. Do not merely write a plan or create static mockups. At the end, provide a working project, documentation and ZIP archive.

> **Primary document:** `ORIGINAL_OWNER_BRIEF.txt`, provided alongside this master prompt. Read the ENTIRE source document before coding. Its final site copy, products, policies, routes and interactions are the source of truth, except where this master prompt explicitly overrides it. **The source document recommends WordPress as its default; the owner has expressly chosen Next.js, so Next.js wins.** If the companion text file is not attached to the Codex session, use the requirements and exact catalogue in this prompt; do not pretend you read missing files. Add missing verbatim source copy to `OWNER_ACTION_REQUIRED.md` for later verification, rather than inventing brand policy.

---

## 0. YOUR ROLE, NON-NEGOTIABLE DELIVERY STANDARD

Act as a senior full-stack architect, Next.js engineer, UX/UI designer, database engineer, security reviewer, QA tester and deployment engineer. Build something a real Pakistani handmade-gifts business can operate. This must feel like a crafted premium embroidery boutique, not a generic Amazon clone or an unfinished AI-generated demo.

**Do not stop after UI.** Implement real server-side business logic, database models, API/server actions, security, protected admin, media management, actual bill generation, tested WhatsApp hand-off and comprehensive mobile UX. Do not mark unimplemented features as complete.

**Do not ask for credentials to begin.** Provide `.env.example` with placeholder variables and design graceful local development states. The owner will later enter MongoDB/Cloudinary/email/analytics keys in `.env.local`. Never generate real secrets and never commit credential files. Code must fail safely with informative setup guidance where an external service is required.

**Workflow:** inspect repo → extract requirements → build design system → implement DB/back-end → public storefront → admin → checkout/billing → integrations → tests → fix failures → deliver archive/docs. Use your tools, shell and browser/tests where available. Work autonomously and make defensible choices, recording assumptions in `DECISIONS.md`. Do not respond only with instructions for the human to implement the site.

**Definition of complete:** all public pages and admin features implemented or explicitly described as blocked by missing owner-supplied data; tests executed; build verified; no hardcoded fake prices or orders; no unverified claims about Instagram asset acquisition.

## 1. SOURCE OF TRUTH / HONESTY / PENDING OWNER INPUT

1. Latest explicit user direction (this prompt) overrides older WordPress recommendation.
2. `ORIGINAL_OWNER_BRIEF.txt` is authoritative for actual brand copy, collection definitions, legal/policy draft text, checkout flow and 25 core product records.
3. Verify any brand media or current Instagram post ONLY if access is legitimately available. Instagram may block unauthenticated automation; handle that gracefully.
4. Final policies in the brief are **suggestions awaiting owner approval**, not legal facts. Keep them in editable admin/CMS content and mark as `pending owner confirmation` in management docs until approved.
5. Do not fabricate prices, discounts, stock counts, testimonial identities, owner bio, original logo, actual product photos, bank details, shipping charges, contact information, order history or promised delivery dates.
6. Owner-facing missing fields belong in `OWNER_ACTION_REQUIRED.md` and protected `/admin/settings`, NOT ugly square-bracket placeholders on public pages.
7. If a product lacks approved price or rights-cleared photo, create it as **draft** in DB/admin, not orderable. Public pages should render approved products and a tasteful custom-order route, not misleading product prices.
8. Do not hardcode seasonal dates as permanent facts; they change annually, and Islamic dates depend on moon sighting. Use admin-managed event dates.

**Owner decisions to record and make editable:** official WhatsApp number, email, logo, founder name and genuine story, pickup details (private), product prices, image permissions and original product photos, delivery amount/free-delivery threshold, turnaround policies, advance percentage, bank account confirmation, contact hours, calendar dates, warranty/returns wording, social/testimonial consent, hosting choices and social-media API eligibility.

## 2. MODERN FULL-STACK TECHNICAL STACK

Use current stable, compatible releases at implementation time. Avoid pinning random versions without checking compatibility.

- **Frontend/framework:** Next.js App Router, React, TypeScript strict mode, Server Components where sensible, client components only for interactivity, responsive Tailwind CSS, CSS variables/design tokens; accessible headless primitives such as Radix/shadcn/ui if compatible.
- **Animations:** Framer Motion / Motion or CSS transitions, selectively; `prefers-reduced-motion` respected. No heavy video above the fold.
- **Icons:** Lucide React (or similar coherent SVG icon set).
- **Backend:** Next.js Route Handlers and/or well-structured Server Actions. Keep business logic in reusable server-only services; validate all requests with Zod; correctly handle errors/status codes.
- **Database:** MongoDB Atlas-compatible with Mongoose, typed schemas/models, indexes, transactions where warranted; one cached shared connection. Protect against duplicate model registrations in hot-reload.
- **Media:** Cloudinary for approved public catalogue images and **restricted customer-upload assets**. Use a signed, narrowly-scoped upload flow. Do not expose `CLOUDINARY_API_SECRET` or private media as public assets.
- **Authentication:** proven maintained auth library (Auth.js or equivalent supported for chosen Next.js version), secure httpOnly cookies, server-verified sessions and role checks; admin-only accounts created by deliberate bootstrap; two-factor TOTP for payment-setting changes and preferably all admin sign-ins. No arbitrary public admin registration.
- **Forms:** React Hook Form + Zod where appropriate, accessible error messages, clean browser autofill.
- **Cart:** versioned persisted cart in localStorage or cookie, checked again server-side against actual DB data at bill creation. Guest checkout; no customer sign-up required.
- **PDF:** professional printable **A4 invoice generated from verified server data**. Prefer a method supporting real Unicode and right-to-left joined Arabic/Urdu reliably (e.g., server-rendered HTML with embedded fonts converted by Chromium/Playwright in a suitable Node runtime, or a rigorously tested alternative). Do NOT use PDF techniques that break Nastaliq/Arabic shaping. Include browser print fallback if needed; document deployment requirements.
- **Email:** configurable transactional email provider (Resend or SMTP abstraction) with `.env` placeholders; retain an outbox/retry status where external config is missing; don't claim mail was sent if it was not.
- **Spam/rate limiting:** rate-limit public mutation endpoints using a shared persistent store or deployment-grade provider; CAPTCHA/Turnstile optional but integrated via env/config; no in-memory-only production rate limit.
- **Quality:** ESLint, TypeScript, unit/service tests (Vitest or equivalent), Playwright end-to-end tests, accessibility checks and responsive screenshots if environment supports them.
- **Deployment:** standard Node-compatible hosting; document Vercel considerations or an alternative with scheduled jobs and PDF support. Use `next/image`, secure caching, modern headers and metadata.

A separate Express/Nest server is **not required** merely for appearances: Next.js Route Handlers constitute a real backend. Structure the domain logic cleanly enough to extract a separate service later.

## 3. BRAND DESIGN SYSTEM — NO GENERIC TEMPLATE

**Feel:** soft lilac, premium hand-crafted embroidery, festive gift-giving, tidy editorial style, welcoming and trustworthy. Keep visual hierarchy highly polished on 360px-width phones, because Instagram traffic is mostly mobile.

| Token | Hex / value | Usage |
|---|---|---|
| Lilac | `#EFCAFE` | banners, selected categories, accents |
| White | `#FFFFFF` | primary background |
| Pale lilac | `#FBF4FE` | alternating sections |
| Deep plum | `#34112B` | primary typography |
| Thread magenta | `#C2185B` | CTA, links, sale price |
| Leaf green | `#4F7A5B` | positive status |

**Type:** `Gloock` for headings; `Figtree` for controls/body (16px+ on body); `Noto Nastaliq Urdu` for Urdu (`dir=rtl`, appropriate generous line-height); `Amiri` for Arabic (`dir=rtl`). Use `next/font` or local licensed assets with correct font loading for both UI and PDFs. Names and messages may contain mixed English/Urdu/Arabic: isolate direction at field/span level instead of mirroring the whole English page.

**Signature components:** circular category imagery with thin dashed “running stitch” border; elegant pearl/embroidery visual motif, airy composition, generous card spacing, premium photography with authentic stitches. Use circular stitched border ONLY on category images and main hero image, as the brief requests; do not apply the gimmick everywhere. Responsive sticky header with accessible navigation; attractive mobile drawer; bag/cart counter; effective whitespace; breadcrumb on internal pages.

**Motion:** tasteful hero thread/hoop “stitch” illustration when selected occasion changes, gift-box opening interaction, cart drawer slide-in, brief confetti upon successful bill creation. Lazy-load decorative effects. Support reduced motion; ensure effects do not block CTA, typing, checkout or performance. No automatic intrusive pop-ups or audio. Use real photos or rights-cleared images—not AI facsimiles of products misrepresented as real.

**Photography standards:** square ≥1200px for originals where available; product gallery: main/front, stitched-detail macro, in-hand/on-wall scale, packaging/back. Lazy-load lower priority photos, efficient formats, sensible responsive widths and proper alt text. Clearly show details of personalised items without exposing customer identities. Add attractive skeleton/empty states with no broken images.

## 4. PAGES AND EXACT ROUTES

Public routes must include:

```text
/
/shop
/shop/hoops
/shop/tote-bags
/shop/clothing
/shop/gift-boxes
/occasion/[slug]            (12 occasion slugs, see below)
/product/[slug]
/custom-order
/reviews
/about
/exhibitions
/faq
/contact
/cart
/checkout                   (customer address/details form; acceptable extra route)
/bill/[privateToken]
/track-order
/delivery
/returns
/privacy
/terms
/search                    (optional route, may also be overlay)
/not-found
```

**Admin (protected; adapt route structure as needed):** `/admin`, `/admin/login`, `/admin/products`, `/admin/products/new`, `/admin/products/[id]`, `/admin/orders`, `/admin/orders/[id]`, `/admin/custom-requests`, `/admin/reviews`, `/admin/media`, `/admin/discounts`, `/admin/occasions`, `/admin/exhibitions`, `/admin/messages`, `/admin/newsletter`, `/admin/settings`, `/admin/audit-log`, `/admin/analytics`.

**Main navigation:** Shop, Occasions, Custom Order (highlight), About, Contact. Logo links home. Sticky header announcement bar, search and cart badge; mobile nav. Footer: categories, help, brand, Instagram, newsletter/consent, copyright and policies. A floating WhatsApp question button appears on public pages except cart/checkout/bill to avoid interrupting the purchase flow.

**12 occasions:** Ramadan, Eid, Wedding, Anniversary, Birthday, New Baby, Mother’s Day, Graduation, New Home, Hajj & Umrah, Thank You, Christmas (Christmas always LAST in tabs). Each has its own dynamic filtered page, SEO metadata, thoughtful hero, and owner-configurable featured products. No invented launch products: occasion lists may be empty with excellent CTA to custom order.

### Home page content and interactive experiences

Build, in the following order (the original brief has final English copy):

1. slim announcement bar, navigation and hero. Hero heading **“Give them a gift with their name in it”**, subtext about hand-embroidered hoops/totes/clothing/gift boxes, buttons **“Shop the collection”** and **“Design your own”**. Hero contains circular authentic couple's-name hoop photograph with pearl border if provided/cleared.
2. Three brand promises (handmade, personalisation, nationwide delivery), but avoid “no machine embroidery” unless owner confirms it applies to EVERY product.
3. Four stitched circular categories with imagery.
4. “Favourites to personalise” product cards from live published products.
5. Interactive name-on-hoop preview: accepts Unicode names; accurately state **visual preview only**, not a stitch guarantee. Never fake final artwork detail. Accessible fallback.
6. Gift finder by recipient/occasion/budget, connected to real catalogue and filters (not merely decorative).
7. Custom-order section, four transparent steps and CTA.
8. “What are you celebrating?” 12 responsive occasion tiles with tasteful seasonal skins.
9. Gifting calendar countdown from DB settings, adjustable Islamic dates and personalised-order cutoffs; show expired cutoff notice correctly.
10. Trust: approved genuine reviews only (no fabricated stars, testimonials or photos).
11. Instagram “Fresh off the hoop” latest SIX authorised photos, or approved local curated selection fallback with links.
12. Elegant newsletter subscription with opt-in and unsubscribing.

### Category/catalogue listing pages

Two cards per row at mobile widths, four desktop; URL-synchronised filters by occasion, price, size, colour and personalisable; sort featured/newest/price ascending/descending. Filter reset, clear CTA; search. Show from-price calculated from real enabled variants only. Badges New, Personalise it, Made to order, Sold out according to DB. No fake discounts or stock urgency.

### Product detail page

Gallery left, details right on desktop; stacked on mobile, sticky mobile add-to-cart bar. Full accessible product variant/personalisation UI, live accurate price based on real option prices, quantity, availability, add to cart, WhatsApp product question CTA, making time, deadline notice, description/specs/care/delivery tabs, related live products. The final copy is in the original brief; preserve it.

### Other pages

- `/custom-order`: full request and multi-image submission, DB persistence, confirmation reference, owner notification, admin workflow to quote and create a bill later.
- `/reviews`: approved genuine reviews; submission permitted only against verified delivered order, with review moderation.
- `/about`: genuine founder identity/story when provided; otherwise a tasteful truthful interim intro without inventing person's name, and flag missing owner copy in admin.
- `/exhibitions`: past/current events managed in admin; no invented dates.
- `/faq`, `/delivery`, `/returns`, `/privacy`, `/terms`: copy from original brief, saved in editable content/settings and subjected to owner review before production.
- `/contact`: phone/email/Instagram, form with spam protection, stored contact request and configurable notification.
- `/track-order`: lookup by bill/order number + original phone, strict rate limits; share public-safe progress only, no full address, payment numbers or uploaded images.
- not-found: **“This thread has come loose”** and Back to the shop CTA.

## 5. PRODUCT CATALOGUE — PRECISE AND EDITABLE

**Critical count correction:** the source brief calls for **25 launch products**, which are exactly 16 hoop products + 5 totes + 1 clothing + 3 gift boxes. It additionally lists **11 seasonal products** (6 Instagram examples plus 5 as-yet-unmade design IDEAS). Seed **25 core catalogue records**, and create the 11 seasonal items as UNPUBLISHED DRAFTS, subject to owner validation. No autogenerated random product names/prices. Catalogue product codes are stable unique indexed keys.

### Embroidered hoops — H01 to H16 (16)

| Code | Product | Core design requirement |
|---|---|---|
| H01 | Floral Couple Name Hoop | 2 names, date, stitched roses/leaves, pearl border |
| H02 | Bride & Groom Calendar Hoop | silhouette, fabric skirt, calendar/heart |
| H03 | “Created in Pairs” Nikah Hoop | Quran 78:8 quote, names/date; preserve citation accurately |
| H04 | Baby Birth Details Hoop | name, date, time, weight, length; optional icons |
| H05 | Baby Name Hoop | rainbow, giraffe, elephant, sailboat or space motif |
| H06 | Baby Footprints Hoop | floral stitched feet + name/date |
| H07 | Butterfly Garden Name Hoop | wildflower row and butterfly |
| H08 | Initial Hoop | one initial with flowers |
| H09 | Home Sweet Home Hoop | floral house outline, crochet edging |
| H10 | میرا گھر (Mera Ghar) Hoop | Urdu home lettering; supports alternate wording |
| H11 | Tawakkul Hoop | توکل with English translation |
| H12 | Hajj Mubarak Hoop | Kaaba black/gold thread or floral Urdu lettering |
| H13 | Best Mom Hoop | “Best Mom Ever” / “Best Mama” |
| H14 | Photo Memory Hoop | customer-approved photo framed by embroidery |
| H15 | Doctor’s Hoop | stethoscope, flowers and doctor's name |
| H16 | Sisters & Friends Hoop | fabric figures and multiple names |

### Tote bags — T01 to T05 (5)

| Code | Product |
|---|---|
| T01 | Wildflower Tote |
| T02 | Cactus Tote |
| T03 | Monstera Leaf Tote |
| T04 | “I Need Some Space” Tote |
| T05 | Mama Tote |

### Clothing & gift boxes — C01 and G01–G03 (4)

| Code | Product |
|---|---|
| C01 | Embroidered Kurta |
| G01 | New Baby Gift Box |
| G02 | For Her Gift Box |
| G03 | Eidi Basket |

### Seasonal drafts — S01 to S11 (11, NOT part of 25 live launch count)

`S01` Sweet Home Hoop, red border; `S02` Ramadan Gift Box; `S03` “With Hardship Comes Ease” Hoop; `S04` Eid al-Adha Sheep Hoop; `S05` Anniversary Names Hoop; `S06` Embroidered Bookmarks; `S07` Christmas Name Hoop; `S08` Ramadan Mubarak Hoop; `S09` Birthday Name Hoop; `S10` Graduation Hoop; `S11` Welcome Back Haji Hoop.

`S07`–`S11` are ideas requiring owner approval and real samples. Do not show them as available for sale; don't invent images. An older Eidi basket post reportedly used Rs 1,500: DO NOT treat that historic price as a current price.

**Copyright:** exclude publicly advertised reproductions of football badges, Sonic, Minecraft, Harry Potter, BTS or other unauthorised third-party marks/characters. Don't quietly download these assets into product catalogue or Instagram gallery.

### Product options and validators

- Hoops: 6-inch, 8-inch, 10-inch sizes with ADMIN-DEFINED price differences; options for fabric/thread colours, pearl/crochet/plain-wood border, optional ribbon + ribbon colour; Unicode names (30 code points/graphemes per line; choose a grapheme-safe validator), optional dates. Prices update accurately.
- H04: time, birth weight kg, birth length cm, optional. Do not expose babies' private details in public previews/reviews.
- H14: customer-owned JPG/PNG photo up to 10MB, required, warn on width <1000px; private Cloudinary asset only.
- C01: XS–XL, custom size and bust/waist/hip/shoulder/sleeve/length measurements in inches. No pricing until configured.
- Names/text: English/Urdu/Arabic, preserve original Unicode and RTL shaping across admin, order, notification and PDF.
- Notes: “Anything else we should know?”, max 300 characters.
- Required checkbox for personalised items: “I have checked the spelling and dates.”
- Availability/status: published/draft/archived, made-to-order/sold-out; admin-managed inventory or production-capacity status.
- Store price in integer PKR minor units or consistent integer-rupee representation; do not use imprecise float calculations. For PKR display, `Rs 1,500` with grouping; all computations performed on server.
- No prices supplied in the brief: seed as null, mark draft and stop checkout until owner configures them. Never invent a default `Rs 999`.

## 6. COMPLETE CUSTOMER ORDER / CART / PDF / WHATSAPP EXPERIENCE

**Business goal:** A customer who arrives from Instagram can select a real product, personalise it, add to cart, add a gift note, give contact/address, create an accurate invoice, download/print it and press **“Send order on WhatsApp”** with all essential order details and PRIVATE invoice link prefilled. Site does not charge the customer; shop confirms order separately on WhatsApp; customer then transfers funds manually when instructed.

### 6.1 Cart and persistence

- Add/edit/delete items, quantity, exact configuration details, gift wrap/note (200 chars), discount code and delivery-progress indicator.
- Distinguish cart lines by product ID AND selected options/personalisation; changing options creates/updates correct line rather than silently merging personalised gifts.
- Cart is saved for refresh; expires or invalidates stale variants and revalidates at checkout.
- Product option summary visible throughout. Accessible drawer after add-to-cart, then full `/cart` page.
- Never calculate trusted totals from localStorage or client-submitted price values.

### 6.2 Checkout and secure order creation

1. `/cart` button **“Get my bill”** → `/checkout` compact guest form.
2. Required fields: full name, Pakistani mobile number, delivery address, city; optional email, notes. Validate phone like `03XX XXXXXXX`, accept optional `+92` normalization safely; make area/city explicit.
3. Required Terms & Returns acceptance checkbox with links.
4. Server retrieves product/variant records from MongoDB, verifies availability, recomputes option surcharges, subtotal, valid discount, configured delivery/free threshold and exact total. Revalidate before save. Handle configuration missing with clear non-charging error.
5. Create one order with immutable line-item pricing snapshots, a human-readable unique bill number (e.g., `HJ-2026-000001` using atomic counter), a cryptographically random 256-bit unguessable bill token (store hash in DB if feasible) and status `BILL_CREATED`.
6. Idempotency key prevents double bills on double-click/retry. Persist order **before** attempting WhatsApp redirect. Record notification-outbox entry; send owner email if configured, but don't block order if email fails. Reflect email delivery outcome honestly in admin.
7. Bill access path `/bill/[privateToken]`; never expose guessed sequential invoice IDs as public access credentials; `noindex,nofollow`, no public caching, no image URLs for private customer photos. Only show the minimum required customer info; consider masking phone/address on bearer link or private verified access where practical. Token can be rotated/revoked in admin.
8. After creation, show excellent confirmation state and bill preview. WhatsApp handoff must require one customer click and cannot pretend it automatically sends a message. Provide Copy order message button and phone/browser fallback.

### 6.3 Pricing, deposit and discounts

Store pricing policy in `/admin/settings`, including delivery fee, free-delivery threshold, advances, optional gift-wrapping fee and cutoff periods. Do not make any deposit/payment demands until the owner approves policies.

Default suggested policy aligned with the owner brief: if order includes ANY personalised/custom-priced item, advance is **50% of the final payable total**; if all ready-made, the full total is due after shop confirms. Make percentage admin-configurable. This preserves the rule advance + balance = final total (including discount and delivery). Use a documented consistent rounding policy; test odd PKR totals, gifts, shipping waivers and mixed baskets. If admin later wants per-line deposit rules, architecture should permit a policy strategy without rewriting checkout.

Only valid, active discount codes can reduce bill totals. Verify minimum spend, per-customer usage, start/end, maximum redemption and applicable products server-side; protect concurrency. Inactive/past code shows “That code is not valid or has expired.”

### 6.4 Professional PDF bill

A4 portrait, immaculate print-safe layout, subtle lilac/plum design, original round brand logo when available, `HOOPS & JOY EMBROIDERY` and premium typographic treatment. Include:

- Bill number, issue date, price-valid-until date (7-day default, editable), status watermark/text **“UNPAID — Pending Hoops & Joy Confirmation”**.
- Customer name and delivery city/address/contact (minimum required). Never include customer photo on public/private-link preview.
- Line table: product title, code, options (sizes, names, dates, colours and gift note as appropriate), quantity, unit price, line total.
- Subtotal, discount, delivery, gift wrapping where applicable, grand total, **advance due**, **balance due** with exact arithmetic; PKR currency and proper thousands separators.
- Payment note: *“Pay once we confirm. Send us the receipt on WhatsApp with your bill number.”*
- Easypaisa and Meezan Bank transfer details **only after owner verifies them**. Original brief proposes Easypaisa `03215225529` and Meezan `01120111858062`, both named `Rida Nasir`; mark these values `UNVERIFIED_OWNER_INPUT` and keep payment details disabled in public bills until the owner explicitly verifies the digits. Bank details are sensitive admin settings; require 2FA re-authentication to change, log changes and notify owner. Do not hardcode directly into source UI components.
- Shipping/production timing and policy references; timestamp/timezone `Asia/Karachi`.
- `Download bill (PDF)`, Print, `Send order on WhatsApp`, `Change my order` (edit/requote flow, not unsecured arbitrary mutation).
- `lang`/`dir` handling for Urdu and Arabic options, embedded proper fonts; unit/e2e test a mixed-language invoice.
- Print layout without navigation/footer/WhatsApp widget; correct page-breaks for multiple items.

If admin edits line pricing, apply server-side recalculation and revision history; the SAME secure bill URL displays latest approved revision. Do not silently mutate paid amounts without audit.

### 6.5 WhatsApp handoff

Use international-format business number from ADMIN SETTINGS (don't invent). Build `https://wa.me/<digits>?text=<URLENCODED_MESSAGE>` for mobile and desktop; WhatsApp handles app/Web choice. Verify valid configured business number before enabling CTA. Clicking sends user to composed message, **not an automatically sent message**. Example (replace fields from verified saved order):

```text
Assalam o Alaikum! I would like to confirm my order.
Bill no: HJ-2026-000001
Name: [customer]
City: [city]
1 x [product], [size], [name to stitch], Rs [line total]
Delivery: Rs [delivery]
Total: Rs [grand total]
Advance: Rs [advance]
View bill: https://hoopsnjoy.com/bill/[unguessable-token]
```

If >5 items, include first 5 plus `and N more, see bill`. Encode Urdu/Arabic and line breaks properly; `encodeURIComponent` on content, not a hand-escaped broken string. Never put full street address, personal baby details, private image URLs, credentials or bank account details in WhatsApp query. Provide fallback copy button and clickable number if link fails.

**Important:** Creating a bill ≠ order confirmed; WhatsApp send is manual; bill is not proof of payment. Owner changes status once she verifies conversation and funds.

### 6.6 Order status & notifications

Implement valid state machine and audit history:

`BILL_CREATED → CONFIRMED → ADVANCE_PAID → DESIGN_SENT → APPROVED → STITCHING → BALANCE_DUE → DISPATCHED → DELIVERED`, plus `CANCELLED` and `PAID` where applicable. Permit realistic shortcuts for all-ready-made paid orders; disallow impossible transitions unless admin override with reason/audit. Store expected finish date, work notes, paid amounts, refund notes, courier, tracking ID, dispatch city (Wah Cantt or Islamabad), timestamps.

Admin can click **“Send on WhatsApp”** for each stage; messages from section 8.5 of original brief prefilled with correct saved data. If email provider is configured and customer opted/entered email, transactional email sent for statuses, with resilient retry/outbox; no unsanctioned mass messaging. Add optional post-delivery review invitation after 3 days only if scheduled infrastructure is correctly configured; otherwise show owner a pending follow-up queue.

### 6.7 Custom-order quote path

Form: item type; occasion; required description; optional Urdu/Arabic text; up to five **private** JPG/PNG files ≤10MB each; size/colours; quantity; required needed-by date, name, Pakistan WhatsApp number, city; optional budget/email. Provide helpful no-copying-third-party-art warning. Store `CUSTOM_REQUEST` with unique request number, source, files metadata, request status, admin notes, follow-up status. Owner can set quote amount, production time, delivery, add custom line items and convert the quote to bill using the same invoice engine; customer pays nothing until quote agreed. Email owner via outbox if configured. Confirm on screen with real request reference. Admin must be able to download protected uploads after authorization.

## 7. CLOUDINARY AND IMAGE IMPORT — SAFE, REAL, PRACTICAL

The owner asks you to use images from `https://www.instagram.com/hoopsnjoy/`. Attempt a **permitted, public-only** media discovery and inventory only when it is actually accessible; do not bypass login walls, anti-bot gates, IP blocks, platform terms or captchas, and do not use third-party sites to steal photos. Assume brand owner will supply rights-cleared originals or a permitted Instagram export if access fails. Never state images were scraped when none were.

Build a clean importer pipeline:

1. `scripts/import-media.ts` (or equivalent) accepts a local owner-authorised `assets/import/` folder and/or a CSV of permitted source image URLs. Optional Meta Instagram Graph API ingestion only if appropriate account/token/API rights are configured; do not assume eligibility.
2. Validate MIME/size/dimensions, check real file signatures, compute hashes for duplicate detection, strip location EXIF, store attribution/source post URL and import status/rights confirmation in DB or `assets-manifest.csv`.
3. Public product/hero/category photos uploaded to Cloudinary, transformed to optimized responsive formats. Customer uploaded custom photos must be in **private/authenticated delivery**, with short-lived signed access via protected admin routes.
4. `media-manifest.csv` with columns: `productCode, localFile, instagramPostUrl, rightsApproved, consentApproved, description, altText, cloudinaryPublicId, status` and statuses `verified`, `awaiting owner original`, `excluded`.
5. Do not publicly use photos containing identifiable children, customer names, birth details or faces without affirmative owner-provided permission; private orders never appear in public Instagram grid.
6. Never substitute unrelated stock images and claim they depict actual Hoops & Joy products. If needed during development, visually polished abstract thread/floral illustration that is unmistakably a DESIGN PLACEHOLDER is permitted, but disable product publication until real media is verified.
7. Store no Cloudinary secrets or signed URLs in Git or logs. Support `.env.local` for user-provided cloud name, API key and secret. Use Cloudinary signature verification and your own session-bound upload authorisation, not arbitrary unsigned uploads.
8. Set a scheduled data retention job to delete private uploaded customer photos 60 days after delivery as promised; log success/failure and cover undelivered/cancelled requests with an appropriate reviewed policy. Do not pretend `setTimeout` inside a serverless function is a durable scheduled job.
9. Homepage latest-six Instagram cards: owner-curated approved feed fallback, optionally real Meta integration if configured; handle outages/deleted posts.

## 8. MONGODB DATA MODEL & INDEXES

Implement typed, validated Mongoose models with timestamps and appropriate unique indexes. At minimum:

- `AdminUser`: email, password hash or auth provider credentials, role (`owner`, `staff`), TOTP enabled/recovery handling, last login, lockout counters.
- `Product`: stable unique code, title, slug, long/short descriptions, category, occasions, tags, SEO, media refs, status, personalisable, option-schema definitions, price/variant price config, stock/production status, lead times, featured flag.
- `ProductVariant` embedded or separate when needed for priceable combinations and SKU consistency.
- `Occasion`: slug, title, copy, theme, order, dates/cutoffs, products, custom season styling.
- `Cart` optional server-side guest recovery; client cart must never be trusted for price.
- `Order`: unique number, secure token hash, customer snapshot, pricing snapshots, items with Unicode personalisation, address, currency, subtotal/discount/shipping/total/deposit/balance, status, tracking, timestamps, revisions, idempotency.
- `CustomRequest`: private files, contact info, quote state, linked order and admin action history.
- `MediaAsset`: Cloudinary ID/type/privacy, owner consent flag, linked product/order, dimensions, deletion due and status.
- `Discount`: code, redemption conditions, cap, usage count, validity and eligibility.
- `Review`: verified order product link, moderation/consent/status, optional photos rights.
- `PageContent` / `SiteSettings`: editable CMS texts, announcements, delivery fees, advance %, bank verification flags, contact info, footer, logo, calendar defaults and status.
- `ContactMessage`, `NewsletterSubscription` with consent/time and unsubscribe token, `Exhibition`, `AuditEvent`, `NotificationOutbox`, optional `JobRun`.

Security & consistency: unique and compound indexes for codes/slugs/tokens/bill counters; enforce field constraints server-side; use DB projection so the public never gets private PII/payment settings; atomic counter for bill numbers; transactions or compensating logic for discount redemption/order creation; create/update audit trails for money/status changes; sanitize user-controlled content; safe slug generation.

## 9. REAL ADMIN PANEL — BUSINESS OWNER OPERATES WITHOUT DEVELOPER

Provide a modern responsive internal dashboard. Secure EVERY route and action in the server-side service, not just the client nav. Separate `owner` versus `staff` permissions; use TOTP/2FA and a secure bootstrap procedure for first owner, no publicly accessible sign-up.

Admin dashboard KPI cards: bills created, awaiting confirmation, awaiting advance, in stitching, dispatched, fulfilled, revenue from confirmed/paid orders only, pending requests and failed email notifications. Never mislabel unconfirmed bills as sales.

Actions:

- Manage products, option prices, uploads, categories, occasions, publish/draft, availability and merchandising; bulk import with validation and previews.
- View orders list/search/filter; detailed order with all personalisation, restricted image access, notes, payment proof metadata and **print work slip** for production.
- Change each order status, assign finish date and courier, two dispatch points, tracking, WhatsApp/email templates; payment received is MANUALLY verified in account by owner before marking paid.
- Edit/reissue invoice, apply allowed discount, log audit, preserve snapshots and revisions; send quote/invoice via WhatsApp manually.
- View custom requests and convert quote into bill.
- Owner-editable WhatsApp number, email, announcement banner, logo, fee/free-delivery threshold, advance percentage, cutoffs, bank accounts, turnaround times, delivery origin, home photos, policies.
- Owners can temporarily pause new orders until date with appropriate banner: **“We are fully booked until [DATE]. You can still browse and join the list.”**
- Manage product/review approvals, newsletter, events, discounts, contact messages and homepage content.
- Sensitive bank-account changes require fresh 2FA verification AND owner email alert (if email configured); log old/new changes without exposing full numbers in logs.
- Export orders CSV with restricted access, no accidental PII export to unauthorised staff.
- Dashboard empty states and onboarding checklist when MongoDB is new, not dummy sales charts.

## 10. POLICIES, CUSTOMER-FACING COPY, LOCALISATION

Preserve exact brief text from `ORIGINAL_OWNER_BRIEF.txt` sections 4–9 where possible. Critical recurring copy:

- Hero: **Give them a gift with their name in it**
- Footer brand line: **Sewing Happiness, Delivering with Love**
- Announcement suggestion: **Handmade to order in Pakistan. Please allow 7 to 10 working days for personalised pieces.** (subject to owner verification)
- Gift idea: **Have something else in mind?**
- Cart: **Your cart**; button **Get my bill**
- Checkout: **Where should we send it?**; button **Create my bill**
- Bill heading: **Your bill is ready, [FIRST NAME]**; button **Send order on WhatsApp**; secondary **Download bill (PDF)**
- Custom order: **Tell us what you are imagining**
- Order track: **Where is my order?**
- 404: **This thread has come loose**

Avoid exposing bracket placeholders as finished copy. Dates/years should be current or dynamic; use `new Date()` server-time consistently. User interface is English, currency PKR, Pakistan phone/address, Asia/Karachi. Mixed Urdu/Arabic text must survive the whole lifecycle—from input to admin to printed A4 PDF and emails—without replacement glyphs or reversed joining.

Populate FAQ, delivery, returns, privacy and terms from original brief as owner-reviewable draft copy; mark `needsApproval` in admin settings and prevent production launch until policy is confirmed. Do NOT invent claims such as “all products 100% hand-stitched,” exact couriers, always-free shipping or international delivery.

## 11. SEO, SOCIAL, SPEED, ACCESSIBILITY

- Site-wide title templates, original brief's specified title/descriptions for home, categories, about, contact, wedding and custom order; metadata generated for each actual product.
- sitemap.xml only public routes/products; robots.txt excludes admin, checkout, bill tokens, personal uploads; canonical `https://hoopsnjoy.com` when configured.
- Product/Offer/Review structured data ONLY when price/reviews are verified/published; avoid false rating stars; organisation/breadcrumb schema where appropriate.
- OG images and favicons from approved brand imagery; fall back to typographic logo graphic clearly as a placeholder.
- Optional owner-configured GA4, Search Console and Meta Pixel with consent if applicable; no hardcoded guessed tracking IDs.
- Performance: mobile-first 360px/no horizontal overflow, primary content appears quickly on normal 4G, optimised images, lazy offscreen sections, minimal client JavaScript, use accessible skeleton/loading states. The brief targets visible main content within ~2.5 seconds on mid-range Android 4G; measure rather than claim.
- WCAG AA practical standards: semantic HTML, focus management, alt text, keyboard accessible drawers/forms, 44px+ mobile touch targets, contrast, correct error summarisation, accessible dialogs and reduced motion.
- Dark/light aesthetic: brand is light; do not invent unrelated mandatory dark theme.
- HTTPS canonical/redirects, secure headers, CSRF-sensitive mutations, input validation, XSS protection, secure secrets handling, daily backups 30-day retention as a deployment task (not a fake app-side guarantee).

## 12. `.env.example`, `.gitignore`, CONFIGURATION

**Generate these in the ROOT of the actual Next.js repository.** A baseline starter pair is provided in this prompt pack; adjust variable names only if matching code and README remain in sync.

Required/optional placeholders:

```dotenv
NODE_ENV=development
NEXT_PUBLIC_SITE_URL=http://localhost:3000
MONGODB_URI=
AUTH_SECRET=
ADMIN_BOOTSTRAP_EMAIL=
ADMIN_BOOTSTRAP_PASSWORD=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
NEXT_PUBLIC_WHATSAPP_NUMBER=
BUSINESS_EMAIL=
EMAIL_FROM=
RESEND_API_KEY=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
RATE_LIMIT_REDIS_URL=
RATE_LIMIT_REDIS_TOKEN=
TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
NEXT_PUBLIC_GA4_ID=
NEXT_PUBLIC_META_PIXEL_ID=
CRON_SECRET=
```

Rules:

1. `MONGODB_URI` and `CLOUDINARY_API_SECRET` used SERVER ONLY. No secret has `NEXT_PUBLIC_` prefix.
2. Prefer owner-controlled site settings in MongoDB for business WhatsApp number and contact information. An env public phone number may be a bootstrap/fallback only; do not publicly display invented data.
3. `.env.example` ships with placeholders/empty values; `.env.local` is gitignored and NEVER included in ZIP.
4. Validate configuration with clear startup/setup diagnostics. Don't accidentally print credentials in errors.
5. Add `.gitignore` covering `.env`, `.env.*` **except** `.env.example`, `.next/`, `node_modules/`, builds, logs, coverage, Playwright artefacts, `.vercel`, local uploads, OS/editor files, secrets, dumped databases and ZIP outputs as appropriate.
6. Provide `README.md` with exact installation, MongoDB and Cloudinary setup, how to create first admin, how to seed, how to run tests, how to use owner-approved media importer, how to deploy and configure domain/cron/email, plus safe production checklist.
7. Add `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/API.md`, `docs/TESTING.md`, `docs/DEPLOYMENT.md`, `OWNER_ACTION_REQUIRED.md`, `DECISIONS.md` and `ASSET_IMPORT_REPORT.md`.

**NO CREDENTIALS are present yet.** Implement a truthful development path: use an explicit seed/dev mode or local MongoDB URI when provided, and show admin setup instructions when DB is unavailable. You may ship static mock data for visual inspection ONLY when visibly marked development demo and never eligible for real production checkout. No hidden bypass that lets production bills save in process memory.

## 13. PRODUCTION SAFETY / THREAT MODEL / PRIVACY

Assume malicious clients may tamper with cart state, image parameters, form payloads, quoted prices, discounts, invoice URLs and order IDs.

- Recalculate all totals and option values against current DB; never trust client money.
- Enforce RBAC authorization inside every DB mutation and customer-upload download API. `middleware`/`proxy` checks alone are insufficient.
- Protect CSRF-prone mutations, secure cookies and auth secrets, rate limit brute-force attempts, prevent NoSQL operator injection and mass assignment.
- Private bill tokens: CSPRNG minimum 256 bits, rotated on explicit revocation, no index/cache; avoid PII exposure in logs/referrers/search index.
- Image upload: validate signature, size, content type and authorization; private delivery; remove EXIF; no remote arbitrary URL fetching/SSRF.
- Customer PII encrypted at rest where practical and restricted; no public photo or birth details. Define deletion policy and scheduled job/backup retention caveat honestly.
- Bank-details updates subject to owner role+2FA, audited, admin email alert; no card/PIN/OTP collection anywhere.
- PDF and WhatsApp output escapes user content; no HTML/script injection; support Unicode safely.
- Safe email templates; suppression/unsubscribe for marketing, transactional email distinct from marketing.
- Never log or send customer uploaded photos to unauthorised third-party analytics.
- Owner must approve policy, payment details and assets before real launch.

## 14. FILE/FOLDER ORGANISATION (SUGGESTED)

```text
hoopsnjoy/
├── src/
│   ├── app/
│   │   ├── (store)/...            # customer pages
│   │   ├── (admin)/admin/...      # protected owner pages
│   │   ├── api/...                # narrow API handlers
│   │   ├── layout.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/{ui,shop,checkout,admin,forms,layout}/
│   ├── lib/{db,auth,cloudinary,email,permissions,rate-limit,validation,seo}/
│   ├── models/                  # Mongoose schemas
│   ├── services/{pricing,orders,invoices,products,media,notifications}/
│   ├── data/seed/               # REAL named products, prices unset
│   ├── styles/
│   └── types/
├── public/                      # licensed logo/public assets only
├── scripts/{seed,bootstrap-admin,import-media,retention}/
├── tests/{unit,integration,e2e}/
├── docs/
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.ts
├── README.md
├── DECISIONS.md
├── OWNER_ACTION_REQUIRED.md
├── ASSET_IMPORT_REPORT.md
└── ORIGINAL_OWNER_BRIEF.txt
```

Adapt directory organisation to idiomatic current Next.js patterns, but retain a clean separation of UI, data and services.

## 15. CODEX IMPLEMENTATION PHASES — DO THE WORK, DON'T JUST DESCRIBE IT

**Phase A — Requirements and skeleton**
- Read all files. Inspect current repo, assets, env state and commands.
- Record requirement matrix from original brief to implementation files and tests.
- Install Next.js/TypeScript/Tailwind, establish tokens/fonts/components, add `.gitignore` and `.env.example`, create docs.
- Implement full page routing, accessible header/footer and consistently good responsive layouts.

**Phase B — Database and product system**
- DB connection/models/validation, 25 real named core seed drafts, 11 seasonal drafts.
- Admin bootstrap/auth/RBAC/2FA foundation and product CRUD.
- Server-backed product/category/occasion discovery, image manifest/importer.

**Phase C — Public shopping and personalisation**
- Product details, configurable options/price calculations, gift finder, occasion calendar, search/filters and cart persistence.
- Custom order with authenticated private files and admin quote workflow.

**Phase D — Commerce and communications**
- Checkout, server repricing, coupon application, order idempotency, invoice token/PDF, WhatsApp message.
- Order status state machine, admin management, notifications/outbox, public-safe tracking, review moderation.

**Phase E — Polish and verification**
- SEO/metadata/policies/contact/newsletter/events, performance, mobile and accessibility.
- Execute `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, `npm run test:e2e` (adapt actual scripts). Capture actual pass/fail state in handover.
- Fix TypeScript/lint/runtime issues. Test an English order, Urdu/Arabic personalised order, mixed cart, payment arithmetic, 5-file custom request, private-file access, mobile WhatsApp link, PDF font rendering, order status and admin settings.
- Take screenshots at 360px and desktop where browser tools available; inspect and fix visual issues.
- Perform real working smoke-test against configured local DB/service. If credentials absent, report tests that could not run and what is required. No false green checkmarks.

**Phase F — Owner handover**
- Create zip `hoopsnjoy-nextjs-fullstack.zip` of working source excluding `node_modules`, `.next`, `.env.local`, secrets, user data, unsupported scraped media, caches and DB dumps.
- Include `.env.example`, `.gitignore`, README, docs, seed scripts, owner list, permitted uploaded assets and sample test outputs.
- Provide exact local commands, owner action checklist, secrets to fill in, verified build/test results, screenshot paths, and remaining unresolved owner approvals.
- If you cannot produce a ZIP in execution environment, say so explicitly; never pretend it exists.

## 16. MUST-PASS ACCEPTANCE SCENARIOS

Tests should exercise all of the following; mark pass/blocked/fail honestly:

1. At 360px, no horizontal scrolling, fast hero, readable text, sticky CTA and cart drawer; header/menu/search accessible via keyboard.
2. Admin can log in securely, 2FA and roles enforced; unauthed user cannot read orders/customer uploads or change payment details.
3. Owner sees 25 named core seed products + 11 seasonal records in admin, with absent prices/photos not deceptively published.
4. Owner enters price, variants, authorised images and publishes product; real card/detail page updates.
5. Customer enters Urdu and Arabic personalised names; all characters look correct in product page, cart, MongoDB, admin, email and PDF.
6. Toggling hoop size/edge options changes server-calculated bill correctly; tampering with browser price does not change total.
7. Add 2 distinct personalised variants of same product; cart keeps them separate and persists refresh.
8. Mixed ready-made and personalised checkout, coupon and free-delivery threshold; advance + balance == grand total in integer PKR.
9. Double-click Create my bill generates ONE persistent order, one unique invoice, not duplicates.
10. `/bill/[privateToken]` cannot be enumerated, is noindexed/private, shows latest owner-approved revision; PDF prints professionally in A4 with Unicode.
11. WhatsApp opens the **configured correct shop number**, prefilled with accurate bill link and first-five-items overflow handling, on mobile and desktop; it never pretends message sent.
12. If WhatsApp is not opened/sent, the newly created bill remains in DB/admin and owner notification is queued/delivered according to actual email configuration.
13. Custom request with up to 5 valid photos, bad file types blocked, private Cloudinary access enforced, admin converts quote to invoice.
14. Owner changes order states, reviews work slip, records receipt confirmation, sets courier tracking and dispatches from either available city.
15. Bank details NEVER editable without owner privilege and new 2FA confirmation; all changes audited.
16. Contact form, newsletter opt-in, reviews from genuine delivered orders, policies and admin events work without fake submissions.
17. Upload retention operation has durable configured scheduling/instructions; admin audit accessible; no private image in public feed.
18. No copied copyrighted fan-art or unconsented customer photos; media report accurately lists failed/blocked Instagram import.
19. SEO, metadata, robots/sitemap, analytics consent and reduced motion are verified.
20. No live site contains unresolved `[OWNER...]` placeholders, invented prices, unapproved bank settings or publicly visible sample customer data.

## 17. FINAL OUTPUT FORMAT REQUIRED FROM CODEX

Your final response must contain, in this order:

1. **Implemented:** real features, with routes and tests.
2. **Project ZIP:** actual verified relative/absolute path to generated archive.
3. **How to run locally:** copy-paste commands and requirements.
4. **Environment setup:** explicit keys to fill later, without echoing secrets.
5. **Admin first login:** secure creation/2FA instructions (no fixed published password).
6. **Assets:** images sourced/imported vs awaiting owner originals; no false claims.
7. **Test report:** actual lint/typecheck/build/unit/e2e result, with blockers.
8. **Pending owner decisions:** bank digits, contact number, real prices/photos, policies, founder bio, logo, domain/hosting.
9. **Deployment steps:** domain, MongoDB Atlas, Cloudinary, email, schedules, backups and HTTPS.

**Start coding NOW. Aim for production-quality engineering, not a single-page concept.**
