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
