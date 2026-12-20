# Decisions

- Next.js App Router and MongoDB implement the requested stack. The original brief's WordPress suggestion is overridden.
- All 25 core products and 11 seasonal entries seed as drafts with null prices and no photos. No product can be purchased until the owner approves price and image.
- Public policy text is deliberately brief until the owner approves the proposed policy language. Checkout remains closed until `policiesApproved`, shipping fee and WhatsApp number are set.
- Payment accounts in the brief are treated as unverified and not seeded. The owner enters and verifies them through an owner-only, TOTP-gated settings update.
- Monetary values use integer Pakistani rupees. A personalised order's advance is rounded up to a whole rupee; balance equals total minus advance.
- Customer-uploaded assets use Cloudinary private delivery. A scheduled job must be configured for retention; it is not self-running.
- Browser print is the fallback when Chromium is unavailable for PDF creation.
- No Instagram images were imported. Illustrative CSS elements are decorative and are not presented as actual products.

