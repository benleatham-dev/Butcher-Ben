# Brief: Delivery day tracker

Status: approved by Ben, 14 December 2026. Points marked [Suggested] were accepted with the brief.

Tags: [Ben] Ben said so. [Shopify] read from the live store on 14 Dec 2026. [Records] read from the Admin Hub notes or the food safety procedures in Notion. [Rule] the internal design system says so. [Suggested] Claude's idea, not agreed. [Assumed] gap filled to keep going.

## 1. Purpose

- A tracker for ecommerce orders that shows them by day, with a switch between the day we send the box and the day the customer receives it. [Ben]
- Main job: plan ahead. Show how many orders, and which ones, are sent and arrive on each day, so packing and stock can be planned. Checking what really happened (late or missed orders) is not the main job. [Ben, 14 Dec]
- Each day shows: [Ben, 14 Dec]
  1. The number of orders, split by type: Christmas, subscription box, other.
  2. The list of its orders: order number, postcode, what is in it, whether it has been sent.
  3. Products to pack: a total of each product across that day's orders.
  4. Boxes by size or weight: how many parcels and roughly how heavy.
- How Ben will know it works: for Thu 17, Mon 21 and Tue 22 Dec, the tracker's count on each switch setting matches the Shopify order list filtered by that day's tag. [Suggested]

## 2. People

- Used by: Ben at a desk; the office team on laptops; the dispatch team on a tablet in the Box Packing Room; and a screen on the wall in the packing area that nobody touches. [Ben, 14 Dec]
  - These are four different ways of using it. A wall screen and a tablet in a cold room need their own layouts, so the plan will list them as separate pages and say which comes first. [Suggested]
- Customer details shown: order number, postcode and town only, with a link to open the order in Shopify for the name and address. No names on any page. [Ben, 14 Dec]

## 3. How it is done today

- In the Shopify order list, filtering by the delivery or dispatch tag one day at a time. There is no view of several days side by side. [Ben, 14 Dec]

## 4. Data

- Every website order already carries both days. [Shopify]
  - Day it arrives: tag `delivery-2026-12-18`, and the order details "Delivery date" and "Shipping-Date".
  - Day we send it: tag `Dispatch 17/12/2026`, and the order details "Dispatch date" and "Ship by".
- The courier service is marked by tag where it is not the standard next day: `dpd-saturday` (4 orders arriving Sat 19 Dec) and `dpd-2day` (1 order, sent Tue 29 Dec to arrive Thu 31 Dec). [Shopify]
- Subscription renewals become Shopify orders with the same tags once they are charged. Renewals that have not been charged yet are only in Recharge. [Shopify]
  - Renewals are charged 3 days before delivery, and customers can change their box up to 5 days before delivery. So without Recharge, the tracker sees a subscription box only 3 days ahead. [Records: theme repo, recharge-worker]
  - Each subscription keeps its next delivery day in Recharge ("Next delivery"). [Records: theme repo, recharge-worker]
- The tracker shows both placed orders and renewals that are due but not yet charged, with a switch to show each. Shown as a bar chart by day, because customers can move their dates and the bars make the changes easy to see. [Ben, 14 Dec]
  - To confirm at the mock-up: whether the switch is Placed / Expected / Both, and whether the bar chart replaces the calendar or sits with it. [Suggested]
- The two tags are written by the recharge-worker (a Cloudflare Worker kept in the theme repo) when an order is created. iPacky filters on the Dispatch tag for picking; Sendcloud makes the DPD label and marks the order sent. [Records: theme repo]
- Each order lists its packs as their own lines (for example "Whole Chicken - Pack - 1.80kg"), which is what iPacky picks. Products to pack can be totalled from these. [Shopify]
- When DPD delivers, Shopify records the time against the order (for example #BB01091: sent Wed 9 Dec, delivered Thu 10 Dec at 14:38). So planned and actual days can be compared. [Shopify]
- Orders placed since 10 Nov, not cancelled: 145. By arrival day: [Shopify]

| Sent | Arrives | Orders |
| --- | --- | --- |
| Mon 14 Dec | Tue 15 Dec | 4 |
| Tue 15 Dec | Wed 16 Dec | 3 |
| Wed 16 Dec | Thu 17 Dec | 1 |
| Thu 17 Dec | Fri 18 Dec | 17 |
| Fri 18 Dec | Sat 19 Dec | 4 |
| Sun 20 Dec | Mon 21 Dec | 12 |
| Mon 21 Dec | Tue 22 Dec | 27 |
| Tue 22 Dec | Wed 23 Dec | 57 |
| Tue 29 Dec | Wed 30 Dec | 2 |
| Tue 29 Dec | Thu 31 Dec | 1 |
| Tue 5 Jan | Wed 6 Jan | 1 |

  The other 16 have already been sent (arrival days 8 to 11 Dec) or have no day (below).

- Parcel size: add up the pack weights on each order and group orders into the weight bands used for packing out. [Ben, 14 Dec] The bands are not written down in SOP-29 or elsewhere in Notion ("pack-out specification, site rule"), so Ben needs to give them. Open point 1.
- Orders with no day, or with more than one, are shown in their own "No day set" group with a count. Each links to Shopify, where the day is added. The tracker does not change orders. [Ben, 14 Dec]
- Orders with a gap: [Shopify]
  - #BB01149 (made by hand in Shopify): two arrival tags, 21 and 22 Dec, and no sending day.
  - #BB01101 (made by hand): no days; tagged "Take to Leyburn hall on the 23rd".
  - #BB01079 (made by hand): no days, not yet sent.
  - #BB01064 (till sale): has the tags but not the order details.
  - #BB01100 and #BB01106 (made by hand): no days, already sent.

## 5. Rules

- Courier is DPD next day, 48 hours at most in transit. Delivery days are Tuesday to Saturday. No box is sent on a day that would leave it in transit over a Sunday. [Records: SOP-29, POL-35]
- Sending day is 1 day before arrival, or 2 days for two-day postcodes (Highlands and Islands). No sending on Saturday or Sunday or on closed dates; a blocked sending day moves earlier. [Records: theme repo, recharge-worker]
- Arrival days are Tuesday to Saturday. No arrivals on 24, 25, 26 and 29 Dec 2026 or 1 and 2 Jan 2027, with more closed dates set for 2027. [Records: theme repo, recharge-worker]
- Sun 20 Dec 2026 is set as an extra sending day, so 12 Christmas orders arrive Mon 21 Dec. This is set on purpose in the worker. SOP-29 and POL-35 still say Tuesday to Saturday only, with nothing in transit over a Sunday, and do not mention this exception. [Records] Worth adding a line to the SOP. [Suggested]
- One daily limit on boxes packed and sent, the same for every day. Days over it are marked amber. [Ben, 14 Dec] The number is needed from Ben. Open point 2.
- Orders tagged Check dispatch, Check address or HOLD stay in the day's count with a warning mark, and a figure at the top shows how many need attention. Test orders and cancelled orders are left out. [Ben, 14 Dec]
- An order is tagged "Check dispatch" when a person should look at its day (blocked postcode, two-day postcode on the wrong day, sending day already past). [Records: theme repo, recharge-worker]

## 9. Connections

- The Admin Hub (admin.butcherben.co.uk) is the system of record and the only system meant to talk to Shopify and Recharge. It reads Shopify orders every 10 minutes for Doorstep, and stores no customer names or emails. [Records: admin-hub]
- Where the tracker lives: a quick standalone page first, private to Ben in Claude, reading Shopify orders live through Ben's Shopify connection. The Admin Hub version follows in January. [Ben, 14 Dec: answered "B", read as the second option]
  - The standalone page only reads. It cannot change orders. [Records: Shopify connection]
  - It cannot read Recharge renewals: the Recharge connection in Claude gives past figures only, with no upcoming charges. Expected renewals wait for the Hub version. [Records: Recharge connection]

## 10. Scope

- First version, the quick standalone page, for Ben only: [Ben, 14 Dec]
  1. Bars by day, with a switch between sending day and arrival day.
  2. Each day split into Christmas, subscription box and other orders.
  3. The list of orders for a day: order number, postcode, town, what is in it, sent or not.
  4. Products to pack for a day.
  5. Parcels by weight band for a day.
  6. The daily limit warning.
  7. A "No day set" group, and marks on flagged orders.
- Needed before Thu 17 Dec 2026, the first busy sending day. [Ben, 14 Dec]
- Left for the Admin Hub version in January: expected renewals with the placed / expected switch, the tablet page for the dispatch team, the wall screen, office team sign-in. [Ben, 14 Dec]

## 11. Testing and sign-off

- Ben tests it on his own computer against the live store. Nothing is written to Shopify, so there is no test data to clean up. [Suggested]

## Words

- On screen the two days are called "Sending day" and "Arrival day", Ben's own words. "Sending day" is the date in the Shopify `Dispatch` tag; "Arrival day" is the date in the `delivery-` tag. Both to be added to the words list in the design system once agreed. [Suggested]

## Open points (needed before the mock-up is final)

1. The weight bands used for packing out (for example up to 5 kg, 5 to 10 kg), and whether Christmas chilled turkey parcels use different bands.
2. The daily limit: the most boxes the team can pack and send in one day.

## How it would be shown

- Ben asked for bars by day. [Ben, 14 Dec] The design rules open date-planned records as a Calendar with a Table as the other layout (T3 Calendar), and keep charts on dashboards (T5). [Rule: presentation rules, sections 0 and 12] Which template fits, and how the bars and the day's detail sit together, is decided in the plan and shown in the mock-up.
- The switch between sending day and arrival day is a two-part switch at the top of the page. [Suggested]

## Item 2: Delivery days page (guidance, 14 Dec 2026)

1. When the page opens, the day picked in the section under the chart is the next day to send: today if it still has orders to send, otherwise the next day that does. [Ben]
2. The bar chart starts at today. Days already gone are not shown; late unsent orders show in "Needs attention", marked Overdue. [Ben]
3. The picked day's section has three tabs: Orders, Products to pack, Parcels. Orders opens first. [Ben]
4. In the day's order list, each row shows packs, weight and frozen / chilled. Clicking an order opens a side panel listing every pack. [Ben]
5. Products to pack is grouped frozen first, then chilled, each sorted by product name. [Ben]
6. On screen only. No print or file before the Admin Hub version in January; iPacky already gives the pickers their lists. [Ben]
