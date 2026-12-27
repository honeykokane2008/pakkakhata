# PakkaKhata

A hackathon demo for a two-sided shop credit ledger. Built with Next.js App Router, TypeScript, MongoDB and Tailwind CSS.

## Features
- Shopkeeper login protected by an HTTP-only signed session cookie.
- Add customer credit entries manually or with browser Hindi speech recognition (`hi-IN`).
- Unique, unguessable customer link per entry.
- WhatsApp share message using `wa.me/91` + 10-digit mobile number.
- Customer can confirm or dispute an entry without an account.
- Customer link exposes only the single entry addressed by its random token.
- Dashboard polls every 2.5 seconds for updates.
- Customer sees a generated UPI QR and demo payment deep link after confirmation.
- Shopkeeper alone can mark an entry paid.
- Outstanding totals grouped by phone, excluding paid and disputed entries.

## Setup
1. Install Node.js 20.9+ and MongoDB Atlas (or a local MongoDB instance).
2. Copy `.env.example` to `.env.local`.
3. Set `MONGODB_URI`, `JWT_SECRET` (32+ random characters), `DEMO_PASSWORD`, `SHOP_NAME`, `SHOP_UPI_ID`, and `NEXT_PUBLIC_APP_URL`.
4. Install and run:
   ```bash
   npm install
   npm run dev
   ```
5. Open `http://localhost:3000`. Login with the `DEMO_PASSWORD` value.
6. Create a credit entry, click **Share on WhatsApp**, open the customer link on another phone/browser, then confirm or dispute it.

## Deploy
Deploy as a standard Next.js application on Vercel. Add every `.env.local` variable in the hosting provider's environment settings. Use a persistent MongoDB database and set `NEXT_PUBLIC_APP_URL` to the deployed origin.

## Demo payment behavior
The QR code and `upi://pay` link are generated from `SHOP_UPI_ID`, amount and shop name. They do not process, verify, or confirm a payment. Only the shopkeeper's **Mark paid** action changes the ledger status to paid. The UI labels this as a demo.

## Important limitations before production
- This is a hackathon demo, not a production financial ledger.
- The demo password is a shared shopkeeper credential. Use a strong secret and do not expose it publicly.
- Add rate limiting, CSRF/origin protections, audit logging, shop tenancy, backups, and stronger operational controls before real-world use.
- Voice parsing is intentionally lightweight and should always be reviewed before saving. Speech recognition availability depends on browser/device and usually requires HTTPS.
- Live updates use 2.5-second polling, not WebSockets.
- The customer token is a bearer link. Anyone who receives that exact link can view that one entry and submit its first response.
