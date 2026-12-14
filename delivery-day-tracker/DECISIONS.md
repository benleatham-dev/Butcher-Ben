# Decisions: Delivery day tracker

| Date | Decision | Reason |
|---|---|---|
| 14 Dec 2026 | Main job is planning ahead: how many orders, and which, are sent and arrive on each day | Ben chose it over checking what happened afterwards |
| 14 Dec 2026 | Each day shows orders by type, the list of orders, products to pack and parcels by weight band | Ben chose all four |
| 14 Dec 2026 | Customer details limited to order number, postcode and town, with a link to Shopify | Ben; one planned use is a wall screen, and the Admin Hub keeps no names or emails |
| 14 Dec 2026 | Placed orders and expected renewals both shown, with a switch, as bars by day | Ben: customers can change dates, so bars are a useful way to see it |
| 14 Dec 2026 | Orders with no day go in a "No day set" group; the tracker does not change orders | Ben |
| 14 Dec 2026 | One daily limit for every day; days over it marked amber. Number still needed | Ben |
| 14 Dec 2026 | Held and "check" orders are counted and marked; test and cancelled orders left out | Ben |
| 14 Dec 2026 | Quick standalone page first (private to Ben, reads Shopify live), Admin Hub version in January | Ben answered "B" to where it lives; confirmed by his next answer on the first version's contents |
| 14 Dec 2026 | First version includes everything Shopify can give; expected renewals, tablet page, wall screen and team sign-in wait for the Hub version | Ben; the Recharge connection in Claude has no upcoming charges |
| 14 Dec 2026 | Needed before Thu 17 Dec 2026 | Ben; first busy sending day of Christmas week |
| 14 Dec 2026 | Brief approved, including its [Suggested] points: the done check on 17, 21 and 22 Dec, the words "Sending day" and "Arrival day", Ben testing on his own computer | Ben answered "1" (Yes) |
| 14 Dec 2026 | Plan agreed, including its [Suggested] points: T5 Dashboard with a chosen-day section, opening on Sending day, the four figures, SKU weight over Shopify's weight, nothing stored, build order | Ben: "ok no problem" |
| 14 Dec 2026 | Intent note for item 1 (Order read) approved, including its [Suggested] points: sent orders stay in view for 7 days, a new "Overdue" mark, type worked out from tags, days read from tags rather than order attributes | Ben answered "1" (Yes) |
| 14 Dec 2026 | Built as a plain page using the Butcher Ben internal design system, not Claude's ready-made data page type | The ready-made type cannot run the design system's components, and the build rules require them |
| 14 Dec 2026 | Orders are read 50 at a time, not 100 as the plan said | 100 orders with their lines came back too large in testing. The page halves the size again by itself if Shopify says a reply is too big |
| 14 Dec 2026 | Where an older order line has no product code, the product's current code is used, then Shopify's product weight | 123 of 478 order lines to send (in 46 orders, read 14 Dec) have no code saved on the order. Without this they would show no weight and no frozen / chilled |
| 14 Dec 2026 | If Shopify does not answer on Refresh, the page keeps showing the last read with a warning and its time. If nothing has been read, it shows the reason and no counts | A count of 0 must never stand in for "could not read" |
| 14 Dec 2026 | The order count is right: Shopify shows 132 unfulfilled orders and the tracker shows the same 132 (128 with a sending day, 4 without) | Ben asked whether the count was too low; after the check against Shopify he said "No its good!" |
| 14 Dec 2026 | Item 1 (Order read) signed off. Ben opened the page, it read Shopify through his connection, and the numbers looked right | Ben chose "Yes, sign off" |
| 14 Dec 2026 | Intent note for item 2 (Delivery days page) approved, including its [Suggested] points: one bar for every calendar day, "Still to send" counts every unsent order (132, not just the 3 weeks shown, a change from the plan), "Needs attention" includes "Weight not known", the picked date stays the same when switching, the page goes in the same private page with "Order read check" kept as a second sidebar item | Ben answered "1" (Yes) |
| 14 Dec 2026 | Mock-up of item 2 (Delivery days page) signed off, including its differences from the intent note: "Sent" tag beside the order number in place of a Status column, marks and courier service in one Notes column, the picked bar not highlighted on the chart | Ben: "yes" to "Sign off the mock-up? 1. Yes, build it live" |
| 14 Dec 2026 | Item 2 (Delivery days page) signed off. Ben opened the live page, it read Shopify, and the numbers were right | Ben: "yes" to "1. Yes, it reads Shopify and the numbers are right" |
