# NOMA Furniture storefront demo

This project is presented as a Persian RTL furniture and home-living storefront named NOMA.

## Demo behavior
- Homepage, collection listing, product details and cart use local mock data in `components/furniture/data.ts`.
- Product cards, category selection, search, sorting, favorites, quantity controls and local demo cart are interactive.
- Cart contents are stored in browser `localStorage` under `noma-cart`.
- Checkout/payment and the original API/database are intentionally not used by the furniture demo.
- Existing API routes, Prisma schema, auth implementation and admin routes have not been rewritten.

## Assets
Generated interior photography is in `public/furniture/`.
