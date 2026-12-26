# Vanity storefront

Run `npm run dev` to start the storefront and `npm run lint` to check TypeScript.

## Enable online checkout

Use the [checkout migration](supabase/migrations/202612270001_store_checkout.sql) on the Supabase project that already hosts the `products` table. The migration creates the orders table and saves orders and stock changes in one transaction.

Set the storefront URL and publishable key from `.env.example`. Keep the secret key in the local maintenance scripts’ environment only. Rotate any secret key previously included in a deployed browser bundle before accepting customer orders.

For live Orders and Catalog access, sign in with a Supabase Auth account whose `app_metadata.role` is `admin`. The sample admin sign-in is for the local dashboard demo.
