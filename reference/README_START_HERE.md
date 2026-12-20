# Hoops & Joy — Codex full-stack build pack

This is a **build-instruction pack**, NOT the completed e-commerce website. Feed it to Codex to generate the actual Next.js project.

## Use in Codex

1. Extract this ZIP into a new workspace. Keep `HOOPSNJOY_CODEX_MASTER_PROMPT.md` **and** `ORIGINAL_OWNER_BRIEF.txt` together.
2. Open that folder in VS Code with Codex or from the Codex CLI.
3. Give Codex this first message:

   > Read `HOOPSNJOY_CODEX_MASTER_PROMPT.md` and `ORIGINAL_OWNER_BRIEF.txt` completely. Implement the requested website in a new `hoopsnjoy` directory in this workspace. This is a real full-stack application, not just a frontend mockup. Continue implementing and running available tests. Save final source as a ZIP, report missing owner decisions honestly, and do not invent prices/images.

4. Copy `.env.example` into the generated **Next.js project root** as `.env.example` if Codex has not already created a matching one. Fill `.env.local` **later** with your own MongoDB Atlas, Cloudinary and other secrets. Keep `.env.local` private.
5. `OWNER_ACTION_REQUIRED.md` will be produced by Codex to collect data before live checkout.

## Important clarifications

- The old source brief says WooCommerce by default. The new requirement is Next.js: this prompt explicitly overrides it.
- 25 core launch products + 11 seasonal entries (11 are drafts, not extra 11 confirmed ready-to-sell listings).
- Instagram may require account-owner media exports and permission. No one should pretend that all Instagram photos were scraped successfully without evidence. Upload approved originals for best quality.
- Owner must confirm bank details, contact, all prices and legal/policy text before launch.
- `.env.example` and `.gitignore` are starter files; Codex should add/modify them in the actual generated project to match its code.

## Goal

Phone-friendly shopping → product options → add to cart → guest address form → server-priced professional PDF bill → customer taps WhatsApp message to shop → owner confirms → manual transfer payment. Admin handles products, pricing, orders and private photos.
