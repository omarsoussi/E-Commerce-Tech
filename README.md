# NEXORA

NEXORA is a full-stack e-commerce foundation for a Tunisian tech retailer. It uses Next.js 14, TypeScript, Tailwind CSS, Prisma 5, PostgreSQL, Zustand, TanStack Query, and a Gemini-backed AI concierge route with a graceful fallback when the Gemini key has no active quota.

## What is included

- Storefront routes: `/`, `/products`, `/products/[slug]`, `/cart`, `/checkout`, `/wishlist`, `/compare`, `/account`, `/admin`
- Clean layering:
  - Backend: domain -> application -> infrastructure -> presentation/controller
  - Frontend: page/view -> view-model hooks -> client state stores
- Prisma schema for the requested commerce domain with 24+ related models
- API-backed seed ingestion using DummyJSON and Fake Store API
- Local PostgreSQL setup scripts and demo seed users
- Gemini chat endpoint at `/api/ai/chat`
- Three generated ad creatives in `public/ads`

## Local run

```bash
npm install
npm run db:setup
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo credentials

- Admin: `admin@nexora.tn` / `Admin1234!`
- Customer: `customer@nexora.tn` / `Customer1234!`

## Data sources

- DummyJSON: category product feeds and images
- Fake Store API: electronics feed and images
- Gemini API: conversational product support

## Notes

- The Gemini key is wired from your other project into local env files, but the current key is quota-limited right now, so the assistant route falls back cleanly instead of failing.
- The current build is a strong production-style foundation with real architecture, seeded catalog data, and runnable routes. Stripe, Cloudinary mirroring, Redis persistence, Resend delivery, and deeper admin CRUD are scaffold-ready through the env surface but still need live service credentials to complete end-to-end.
