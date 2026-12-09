# Changelog

## 9 Dec 2026: slice 1 of 5, the recipe store (waiting for Ben's sign-off)

- New Cloudflare D1 database `bb-recipes` (Western Europe) with three tables: `recipes`, `sent` and `writing_log`. Schema in `worker/migrations/0001_recipe_store.sql`.
- New Cloudflare KV namespace `bb-recipe-cards` for each approved card drawn once as a one-page PDF.
- Both connected to the `bb-recipe-print` worker (bindings `DB` and `CARDS`), deployed as version 9ebbccb5.
- The six sample cards loaded as Approved, each linked to its cut in Shopify: Cottage Pie (Beef Mince), Sticky Glazed Pork Belly Slices (Pork Belly Slices), Beef and Ale Stew (Diced Beef), Chicken Tray Bake (Chicken Thighs), Chimichurri Ribeye (Beef Ribeye Steaks), Peppercorn Sirloin (Beef Sirloin Steaks).
- Store code `worker/src/store.js` with 7 tests on the real schema (`worker/test/store.test.mjs`). All 25 worker tests pass.
- Nothing in Shopify was changed. Product IDs were read only.
