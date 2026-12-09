# Brief: recipe sheets printed at the packing station

Status: brief approved by Ben on 9 Dec 2026, with all six suggested points accepted. Recipes are written by AI inside the worker. The card design is final (see DECISIONS.md, 8 Dec 2026).

Tags: [Ben] Ben said so. [Checked] read from the supplier's own documentation. [Suggested] builder's idea, not agreed. [Assumed] gap filled to keep going.

## 1. Purpose

1. When a packer scans the first product of a box in iPacky, the printer at that station prints one double-sided A5 recipe sheet for that order. [Ben]
2. Each side is a recipe for a product in the box. The two sides are for two different products. [Ben, 8 Dec 2026]
3. Neither recipe has been sent to this customer before, so regulars do not get repeats. [Ben, 8 Dec 2026] This needs a record of which recipes each customer has had.
4. Stopgap until iPacky offers this itself. [Ben]

## 2. People and equipment

1. Each packing station has a paper printer on PrintNode that prints both sides automatically and takes A5. [Ben, 8 Dec 2026] Make and model not yet given; needed to set the paper size and double-sided options correctly.
2. The worker finds a station's printer from the printer's name in PrintNode (for example "Station 3 Recipes"). Swapping a printer means renaming it in PrintNode; there is no separate list. [Ben, 8 Dec 2026]
3. Number of stations: not yet given.
4. What PrintNode shows (read 8 Dec 2026, about 19:30): [Checked]
   1. One computer, "EATTELFIT", disconnected at the time of checking.
   2. Two printers can print both sides and take A5: "Brother MFC-J6940DW Printer" (74992692) and "EPSONAFFF71 (ET-2850 Series)" (75805041).
   3. "PackingStation1" (75022353) and "Picking Station 2" (75022874) are label printers: one paper size, no double-sided printing. They cannot print a recipe sheet.
   4. This does not match point 1 above. As PrintNode stands, there is not a double-sided A5 printer per station.

## 4. Data

1. Recipes come from a library. Each product holds many recipes in Shopify, and only approved recipes can print. [Ben, 8 and 9 Dec 2026]
2. The worker writes recipes itself: it sends the recipe prompt and the product to Claude, checks the reply against the card rules and the fit check, and saves it as a draft. A person approves every recipe before it can print. [Ben, 9 Dec 2026]
3. Writing a recipe must be cheap: the cheapest suitable Claude model, and a recipe is written only when one is needed, never once per order. [Ben, 9 Dec 2026]
4. When a customer has already had every approved recipe for a product, the worker writes a new draft for that product and asks for it to be approved. [Ben, 9 Dec 2026] The order in hand cannot wait for approval, so it gets the fallback in section 5, point 1. [Suggested]
5. Recipes, and the record of which recipes each customer has been sent, are kept in a small database with the worker on Cloudflare (D1), not in Shopify. Each recipe is linked to its cut by the Shopify product, with a status of Draft, Approved or Binned. Ben sees and approves them on the review page. Recipes are for print only, never shown on the website. [Ben, 9 Dec 2026: "We actually don't need these on the website just printed", and chose Cloudflare over Shopify]
6. No recipes exist today apart from the six sample cards. The first library is written the same way, by the worker, and approved before launch. [Suggested]
7. The worker needs an Anthropic API key, added as a secret in Cloudflare, never pasted in chat. To do. [Ben, 9 Dec 2026]
8. The worker reads orders, products and customers from Shopify with the existing Shopify app used by the other workers. No new app, and nothing in Shopify is changed. Its ID and secret are added to this worker in Cloudflare. To do. [Ben, 9 Dec 2026: "We don't need to build an extra app"]

5. How an order looks in Shopify (read from orders #BB01105 to #BB01110, 8 Dec 2026): [Checked]
   1. A subscription box is one "Butcher Ben Box" line, then each cut appears twice: the cut itself (for example "Diced Beef", type Beef, SKU BEE-DICED-U) and its pack ("Diced Beef - Pack", type Pack, SKU BEE-DICED-00430-FR-R).
   2. One-off orders (for example the Christmas turkey order) list products directly with no box line.
   3. Some orders have no meat at all (gift cards only).
6. Recipes link to the cut, not the pack, so one recipe covers every pack size of that cut. [Suggested]
7. The store has 386 active products. Roughly half are packs, which leaves somewhere near 170 to 190 cuts and other items. Some are ready meals (Beef Bourguignon, Beef Rendang, Beg Wot) or items such as stock bones and carcasses that do not suit a normal recipe. [Checked, cut count estimated from the first 100 products]
8. First library: about 3 recipes each for the 30 or so cuts that go into the most boxes (around 90 recipes), counted from real orders. Other cuts are added in batches later. [Ben, 8 Dec 2026]
9. An order metafield "Recipe Card" (`custom.recipe_card`, a file) already exists in Shopify. [Checked]

## 5. Rules

0. Every sheet is one piece of A5 paper printed on both sides: two recipes per order. [Ben, 9 Dec 2026]
0a. The two products are the two this customer has had the fewest recipes for, among products in the order that have an approved recipe they have not had. A tie goes to the more expensive cut. [Ben, 9 Dec 2026]

1. If two new recipes for two different products are not available, fill the gap with the recipe this customer was sent longest ago, keeping two different products where possible. Every sheet is double-sided. Each time this happens it is logged, so cuts that need more recipes show up. [Ben, 8 Dec 2026]
2. Every order with meat prints a sheet, subscription box or one-off, as long as at least one product has an approved recipe. Gift-card-only orders print nothing. [Ben, 8 Dec 2026]
3. The two recipes are chosen and the PDF attached the evening before dispatch, by a scheduled job that reads the order's "Dispatch" date tag. A check at first scan catches contents changed on the day. [Ben, 8 Dec 2026]

## 9. Connections

1. Trigger: iPacky webhook "Order First Scan", topic `order.first_scan`. [Checked: iPacky webhook guide, dated 3 Dec 2026]
2. The documented payload carries the Shopify order ID, order name, Shopify location ID (`actionFromLocationId`) and iPacky user ID (`actionByUserId`). It does not show a station number. [Checked]
3. Ben: iPacky have added the station to the webhook, and it is the field called location id (`actionFromLocationId`). [Ben, 8 Dec 2026] **Not yet confirmed, and the evidence points the other way:** [Checked]
   1. iPacky's guide describes that field as "the location from which the action was performed". In iPacky, "Locations" means Shopify locations (Dashboard, Tools, Locations lists the store's Shopify locations). "Workstations" is a separate iPacky feature.
   2. The Butcher Ben store has two Shopify locations: "Butcher Ben" (121488146564) and "My Custom Location" (121563250820). If the field is the Shopify location, every station sends 121488146564 and stations cannot be told apart.
   3. Test that settles it: scan the first product of one order at two different stations and compare the location id in the two webhooks. Different values means it is the station. The same value means it is the warehouse.
   4. If it is the warehouse, the fallbacks are: one iPacky login per station and use `actionByUserId`, or ask iPacky to add the workstation to the webhook.
4. iPacky allows 5 seconds for a reply, retries failures at 1m, 5m, 30m, 2h, 12h, and switches the webhook off after 6 failures in a row. Each delivery has an ID for spotting duplicates and a signature to prove it came from iPacky. [Checked]
5. Each approved card is drawn once and kept with the worker; at first scan the worker puts the two cards together and prints. Replaces the earlier idea of a PDF attached to the order in Shopify. [Ben approved the plan, 9 Dec 2026]
6. Printing goes through PrintNode, one printer per numbered station. [Ben]
7. The worker runs on Cloudflare Workers, with the code in this repository. It answers the webhook, runs the evening job and keeps the log. [Ben, 8 Dec 2026]
8. How people are told about a failed print: to be confirmed. Butcher Ben does not use Microsoft Teams. [Ben, 8 Dec 2026] Until it is decided, every failure is written to the log so none is lost. [Suggested]

## 10. Scope

0. Ben chose a cut-down Christmas version (9 Dec 2026). By about 19 December: [Ben]
   1. Sheets print at one printer, not one per station, the moment the packer scans the first item (iPacky first-scan webhook). The printer must be near the packing benches. [Ben, 9 Dec 2026]
   2. A small first library, approved by Ben, covering the cuts in Christmas week orders.
   3. Automatic AI drafting when a product runs out waits until after Christmas. Until then the fallback in section 5, point 1 applies.

1. The whole thing is built and switched on across all stations together, not one station first. [Ben, 8 Dec 2026]
2. The work is still built and checked one tool at a time before launch, as the Butcher Ben build process requires, and a real test print is made early because printing is the riskiest part. Nothing goes live to packers until all of it is ready. [Suggested]

3. Target: live before Christmas dispatch, about 19 December 2026. [Ben, 8 Dec 2026]
4. Because of that date, the first library is counted from the orders due out in Christmas week, so it includes Christmas products such as the turkey, and may be smaller than 90 recipes at launch. [Suggested]
5. Waits until later: recipes for the remaining cuts, a personal line per customer. [Suggested]

## Suggested points for Ben to accept or change

1. Recipes link to the cut, not the pack (section 4, point 6).
2. One sheet per order. A second first-scan message for the same order does not print again. A reprint is a deliberate action.
3. A recipe counts as "sent" to a customer only once its sheet has printed. The history is kept on the customer in Shopify.
4. Ready meals, stock bones, carcasses and offal get no recipe in the first library.
5. Built and checked one tool at a time, with an early real test print (section 10, point 2).
6. Failures go to the log until the alert method is chosen (section 9, point 8).
7. First library counted from Christmas week orders (section 10, point 4).

## Open questions (9 Dec 2026)

1. Which two products get a side: answered, see section 5, point 0a.
2. Where recipes are approved: answered, a private review page on the worker. Each draft shows as the printed card with Approve, Edit and Bin. [Ben, 9 Dec 2026]
3. How Ben hears a draft is waiting: answered, one email each morning on days when drafts are waiting, with a link to the review page. Address to send to: not yet given. [Ben, 9 Dec 2026]
4. Deadline: answered, live by about 19 December with a cut-down first version (section 10). [Ben, 9 Dec 2026]

## Needed from Ben

1. Two real first-scan webhooks from two different stations, to prove the location id differs by station.
2. Number of stations, printer make and model, and each printer's name in PrintNode.
3. A PrintNode API key: done, saved in Cloudflare as `printnode` (8 Dec 2026).
4. Cloudflare access: in place. Cloudflare's address is allowed for this environment and a saved API token is accepted; with it this session can see the account and its 7 workers (checked 8 Dec 2026). Permission to publish is proven only at the first deploy. [Checked]
5. The iPacky webhook secret, added the same secure way.
6. How failed prints should be reported, since Teams is not used.
7. The look of the recipe sheet: done, the card design is final (8 Dec 2026).
8. An Anthropic API key, added in Cloudflare.
9. The existing Shopify app's ID and secret, added to this worker in Cloudflare.
