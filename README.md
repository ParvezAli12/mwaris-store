# M. Waris Communication: Store

E-commerce website for M. Waris Communication, selling chargers and mobile accessories.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · PostgreSQL (Prisma) · next-themes · Zod

## Getting started

```bash
npm install
cp .env.example .env      # then set DATABASE_URL
npx prisma generate
npm run dev
```

Open http://localhost:3000

## Theme

Black and orange brand, hybrid by default (dark header/hero/footer, light product sections)
with a visitor-controlled light/dark toggle. Colors live as CSS variables in `src/app/globals.css`.

## Structure

```
src/
  app/
    (store)/     home, shop, product/[slug], cart, checkout, deals, about, contact, track-order
    admin/       dashboard, products, orders, customers, banners
    api/         products, orders, auth
  components/
    ui/          buttons, cards, badges, inputs
    layout/      header, footer, theme toggle
    store/       product card, filters, cart drawer
  lib/           db client, helpers, validators
prisma/
  schema.prisma
```

## Build phases

1. Design system: tokens, theme toggle, header, footer, hero
2. Storefront UI: home, listing, product, cart, checkout (sample data)
3. Backend and database: products, orders, auth, APIs
4. Admin dashboard: product and order management
5. Payments, WhatsApp ordering, SEO, performance
6. Testing, real products, deployment, launch
