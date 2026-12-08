# Decisions: recipe sheets printed at the packing station

| Date | Decision | Reason |
| --- | --- | --- |
| 8 Dec 2026 | Print on iPacky's first scan of an order, not on fulfilment. | Ben: it must happen when the first product is scanned. Fulfilment comes after the box is packed. |
| 8 Dec 2026 | Station comes from the iPacky webhook itself. | Ben: iPacky have already added it. Field name to be confirmed from a real payload. |
| 8 Dec 2026 | Side two is a recipe for a product in the box that this customer has not been sent before. | Ben: chosen over "a product never bought" and "a product new in this box". |
| 8 Dec 2026 | Both sides are recipes the customer has not been sent, for two different products in the box. | Ben: simplest rule, most variety. |
| 8 Dec 2026 | Recipes come from a library Ben approves once; the per-order job only picks two. | Unreviewed cooking instructions should not reach customers, it is cheaper to run, and repeats can be tracked. |
| 8 Dec 2026 | No existing recipes; Claude drafts the whole library for approval. | Ben. |
| 8 Dec 2026 | Recipe library kept in Shopify, linked to products, with Draft and Approved statuses. | Ben: one system fewer in the print path. |
| 8 Dec 2026 | First library covers the most-packed cuts, about 3 recipes each; the rest follow in batches. | Ben: covers most boxes with about 90 recipes to approve instead of 500. |
| 8 Dec 2026 | When new recipes run out, repeat the one sent longest ago and log it. | Ben: every box gets a full sheet, and the log shows where the library is thin. |
| 8 Dec 2026 | Every order with meat prints a sheet; gift-card-only orders do not. | Ben: one rule for packers. |
| 8 Dec 2026 | Recipes are chosen the evening before dispatch, not when the order is placed. | Ben: box contents can change after ordering; by the evening before they are settled. |
| 8 Dec 2026 | Existing station printers are used; they print both sides and take A5. | Ben. Make and model still to confirm. |
| 8 Dec 2026 | Station to printer link is read from the printer name in PrintNode. | Ben: no separate list to maintain. |
| 8 Dec 2026 | The worker runs on Cloudflare Workers. | Ben: already connected, fast enough for the 5 second limit, has scheduled jobs and a database. |
| 8 Dec 2026 | How failed prints are reported is left to be confirmed. | Ben: no Microsoft Teams. To be settled when the print tool is designed. |
| 8 Dec 2026 | Launch is everything at once across all stations. | Ben: chosen over proving one station first. |
| 8 Dec 2026 | Target is live before Christmas dispatch, about 19 December. | Ben: chosen over going live in January. |
| 8 Dec 2026 | Station field: Ben says it is "location id" in the webhook. Held as unconfirmed. | iPacky documents that field as a location, the store has one fulfilling Shopify location, so it may be the same for every station. A scan at two stations will settle it. |
| 8 Dec 2026 | Full job parked. First get one recipe sheet to print on a station printer through PrintNode. | Ben: "park this... lets just get a recipe to print". The brief stays as written, unapproved, to come back to. |
| 8 Dec 2026 | Test sheet sent to the Brother MFC-J6940DW through PrintNode as job 9649824183: A5, double-sided on the long edge, one copy. Accepted and queued; not yet printed because the EATTELFIT computer was disconnected. Expires 10 Dec 2026 19:36 UTC. | Ben chose the Brother. |
| 8 Dec 2026 | Recipe sheets use the "general Butcher Ben recipe" template from Ben's cooking cards design (claude.ai artifact TjW3Apt9Usc1As7UwgT7YP). The first plain test design is dropped. | Ben: "please use this design". The card styles are copied unchanged; fonts and logo come from the design. |
| 8 Dec 2026 | Test content is now Ben's two finished cards, Cottage Pie and Sticky Glazed Pork Belly Slices, not the two recipes Claude wrote for the first test. | They are already written and laid out by Butcher Ben, so the print is a true test of the design. |
| 8 Dec 2026 | First test job 9649824183 ended in error at 20:50 UTC: the computer came online, the job ran for 31 seconds, then PrintNode reported "worker exited with return code -15". Not known whether paper came out. | Read from PrintNode's job history. Cause not yet known. |
| 8 Dec 2026 | Second test job 9650713203 sent to the Brother MFC-J6940DW in the new design: A5, double-sided on the long edge, one copy. Queued while the computer is disconnected. | Ben asked for this design. |
| 8 Dec 2026 | A test trigger is built as a Cloudflare worker, `bb-recipe-print`, in `recipe-printing/worker`. It has a private test page with a "Print test sheet" button and the address for iPacky's first-scan webhook. Both print the same fixed test sheet for now. | Ben: "we need a way to fire it for a test". |
| 8 Dec 2026 | The worker holds three secrets in Cloudflare, none stored in the repository: TEST_TOKEN (set), PRINTNODE_API_KEY (Ben to add), IPACKY_WEBHOOK_SECRET (Ben to add). Webhook prints go to the Brother MFC-J6940DW (74992692) until stations are sorted. | The PrintNode key saved for this session cannot be read out, so Ben adds it in Cloudflare himself. |
| 8 Dec 2026 | Jobs sent by the worker give up after one hour if the computer is off. | So a sheet never prints unexpectedly long after the button was pressed. |
| 8 Dec 2026 | The worker reads the PrintNode key from a secret named `printnode` as well as `PRINTNODE_API_KEY`. | Ben saved it in Cloudflare as `printnode`; accepting that name was quicker than asking him to redo it. Live check: the worker lists the Brother and the Epson. |
| 8 Dec 2026 | Worked sample made to show how new cards are produced: one new card, Beef and Ale Stew for Diced Beef, written into the general recipe template and built with the same checks. Not approved, not in the worker, not printed. | Ben: "we need to work out how to design them". |
| 8 Dec 2026 | Card design changes: ingredients always print as bullet points in three columns under "You'll need"; the "Butcher Ben recipe" text is removed; the title sits in the top row with the logo on the right (logo 28px tall so short titles stay on one line). The two existing cards were converted, with each ingredient shortened to fit a column. | Ben: "Always do bullet points for ingredients" and "Drop the butcher ben recipe text and move the logo to the right and the title up". |
| 8 Dec 2026 | Second sample card written: Chicken Tray Bake for Chicken Thighs. The test sheet the worker prints is now Beef and Ale Stew (side 1) and Chicken Tray Bake (side 2) in the new card layout. Neither recipe is approved by Ben yet. Heading "How I do it" renamed "My recipe"; website line removed from the card. | Ben: "Make another recipe and make as a test", "How i do it should be my recipe", "Lose the website". |
| 8 Dec 2026 | Every card carries a "Serve with" note naming a carb or side, so the card is a full meal guide. The build refuses a card without one. | Ben: "always add a carb or side or a serve with note so its a full meal guide". |
| 8 Dec 2026 | The "Serve with" line only suggests sides. It does not explain what is already in the dish. | Ben: "Don't explain what is already there just suggest sides". |
| 8 Dec 2026 | The Butcher Ben product in each card's ingredients gets a rough, hand-drawn double underline. Each recipe names its product, and the build refuses a card where the product is not in the ingredients. | Ben: "underline like hand drawn the product we sell", "Double underline roughly". |
