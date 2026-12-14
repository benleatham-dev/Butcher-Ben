# Changelog: Delivery day tracker

## 14 Dec 2026: slice 1, Order read

Added
- `app/order-read.js`: reads orders from Shopify and works out each order's sending day, arrival day, type, sent or not, marks, packs, weight, and frozen or chilled. Reads only. Takes order number, postcode and town; no name, street, email or phone.
- `app/check-page.js` and `app/index.html`: a check screen with the Sending day / Arrival day switch, a table of orders by day, a "Needs a look" table and a "Things to pack" table.
- `app/ds/`: the Butcher Ben internal design system files, copied unchanged.

Published
- Private page "Delivery days: order read check", allowed to use one Shopify tool: reading (`graphql_query`).

Checked
- Counts by day against Shopify's own tag filter, on 153 orders read 14 Dec at about 13:40. Sending day: Thu 17 Dec 17, Fri 18 Dec 4, Sun 20 Dec 12, Mon 21 Dec 27, Tue 22 Dec 58: all equal. Arrival day: Fri 18 Dec 17, Wed 23 Dec 57: equal. Tue 22 Dec shows 28 against Shopify's 29, because #BB01149 carries two arrival days and is listed under "No day set".
- In a browser with a stand-in for Shopify: normal read, the switch, Refresh while Shopify is down (last read kept, warning shown), first open while Shopify is down, connector not connected, connector needing sign-in, permission declined, Shopify refusing the query, reply too large, a 400 px wide screen.

Not yet checked
- The page reading Shopify for real through Ben's own connection. Only Ben can run this: it needs him to open the page and allow it.

## 14 Dec 2026: slice 1 signed off

- Ben opened the published page, allowed it to read Shopify, and confirmed the numbers. The real read through Ben's connection is now checked.

## 14 Dec 2026: item 2 mock-up (Delivery days page)

Added
- `app/days-model.js`: the figures for the page from one Order read: bars for today and the next 20 days, still to send, busiest day, needs attention, no day set, products to pack, parcel totals.
- `app/days-page.js`: the Delivery days page (T5 Dashboard with a section for the picked day, as agreed in the intent note).
- `app/shared.js` and `app/app.js`: one read of Shopify shared by both pages, the sidebar, and the problem messages.

Changed
- `app/check-page.js`: no change to what it shows. It now uses the shared read, so both pages read Shopify once between them.
- `app/index.html`: loads the new files. The live published page has not been changed; it still shows only the Order read check until the mock-up is signed off.

Published
- Private page "Delivery days: mock-up", using orders saved from Shopify at 13:40 on 14 Dec. It does not read Shopify.

Checked
- Figures against the signed-off check page: 132 still to send; Thu 17 Dec 17 orders, 82 packs, 85.1 kg; busiest sending day Tue 22 Dec with 58, busiest arrival day Wed 23 Dec with 57.
- In a browser: the switch, clicking figures, the side panel, the three tabs, a 400 px screen, and with a stand-in for Shopify: Shopify down on first open, down on Refresh (last read kept), permission declined. The check page's earlier tests, run again: all pass.

Known limit
- Below about 1440 px wide, the order lists scroll sideways to reach the Notes column.

## 14 Dec 2026: item 2 live

- Published the Delivery days page to the private page Ben already uses (renamed "Delivery days"). Delivery days opens first; Order read check is the second item in the sidebar.
- The page's permission to read Shopify carried over unchanged (one tool: `graphql_query`).
- The published files were checked against the repository by fingerprint: all match.
- Not yet checked: the page reading Shopify for real through Ben's connection. Only Ben can run this.
