# Bechedaw.com — Client

A community marketplace for buying and selling pre-owned goods, with role-based access, moderated listings, online payment and an AI shopping assistant.

**Live site:** https://bechedaw-client-sigma.vercel.app
**Server API:** https://bechedaw-server-henna.vercel.app

## Test accounts

| Role  | Email           | Password   |
| ----- | --------------- | ---------- |
| Admin | admin@gmail.com | Admin12345 |

## Features

- Email and Google login with Buyer, Seller and Admin roles
- Admin approval for sellers and listings, and a Become a Seller application
- Search, filters, sorting and pagination
- Product management with image upload for sellers and admins
- SSLCommerz checkout (sandbox), order status tracking and PDF receipts
- Wishlist, featured listings and seller reviews
- Admin user moderation (ban, suspend, promote)
- AI shopping assistant powered by Google Gemini
- Responsive design with animations

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, BetterAuth, MongoDB

**npm packages:** next, react, react-dom, better-auth, mongodb, motion, lucide-react, jspdf
**Dev packages:** typescript, tailwindcss, @tailwindcss/postcss, @types/node, @types/react, @types/react-dom

## Run locally

Requires Node.js 22+, a MongoDB Atlas database and the server running.

```bash
npm install
npm run dev
```

Create `.env.local`:

```env
API_URL=http://localhost:5000
NEXT_PUBLIC_API_URL=http://localhost:5000
MONGODB_URI=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

Open http://localhost:3000
