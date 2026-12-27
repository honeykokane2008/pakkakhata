# PakkaKhata

A mobile-first udhaar (shop credit) ledger for local shopkeepers.

> Khata apps record what the shopkeeper says. PakkaKhata records what both sides agree on.

## Problem
Shops track customer credit in notebooks. Payments get forgotten, reminders feel awkward and amounts get disputed.

## Features
- Add credit entries by form or Hindi voice input (review before saving)
- Share a private confirmation link on WhatsApp
- Customer confirms or disputes the entry without logging in
- Dispute reasons and confirmation time shown to the shopkeeper
- Outstanding total per customer, with auto-refresh
- Mark entries as paid
- Demo payment screen (no real money moves)

## Tech stack
Next.js, React, TypeScript, Tailwind CSS, MongoDB (Mongoose). Gemini API is optional for voice parsing.

## Setup
```bash
git clone https://github.com/honeykokane2008/pakkakhata.git
cd pakkakhata
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

## Environment variables
| Name | Required | Purpose |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Random text, 32+ characters |
| `DEMO_PASSWORD` | Yes | Shopkeeper login |
| `SHOP_NAME` | No | Name shown to customers |
| `GEMINI_API_KEY` | No | Better voice parsing (a built-in parser is used without it) |
| `GEMINI_MODEL` | No | Gemini model name |

Never commit your `.env` files.

## Deploy on Vercel
1. Import the GitHub repository.
2. Add the environment variables.
3. Allow Vercel to connect under MongoDB Atlas **Network Access**.
4. Deploy. Redeploy after changing any variable.

## How to demo
1. Log in and add a credit entry.
2. Share the link and open it on a second phone.
3. Tap **Sahi hai** and watch the dashboard update.
4. Show the demo payment, then tap **Mark paid**.

## Limitations
- One shared shopkeeper login, for a single shop
- Anyone with a customer link can respond to it (no OTP)
- Voice input depends on browser support
- Payments are simulated

## Roadmap
OTP verification, multiple shops, automatic reminders and real payment verification.
