# Plan: Delivery day tracker, first version

Status: agreed by Ben, 14 December 2026, including its [Suggested] points. Built from the brief approved the same day.

Tags: [Ben] Ben said so. [Shopify] read from the live store. [Records] read from the theme repo, Admin Hub notes or Notion. [Rule] the internal design system says so. [Suggested] Claude's idea, not agreed.

## 1. Pages and tools, in build order

| No. | What | Kind | Template and layout | Why |
| --- | --- | --- | --- | --- |
| 1 | Order read | Tool | None (no screen) | Reads Shopify orders through Ben's connection and works out each order's sending day, arrival day, type, marks, packs and weight. Everything else depends on it, so it comes first. [Suggested] |
| 2 | Delivery days | Page | T5 Dashboard: four figures, one bar chart, and a section for the chosen day under it | Ben asked for bars by day [Ben]. Charts belong on dashboards, not on calendar or list pages [Rule: presentation rules, sections 0 and 11]. The chosen-day section is one addition to T5, shown in the mock-up. [Suggested] |
| 3 | Limit and weight bands | Tool | A small settings panel on the page | Holds the daily limit and the weight bands so Ben can change them without a rebuild. [Suggested] |

## 2. Journeys

1. **Plan the week.** Open the page. It opens on Sending day, from today for the next 3 weeks. Each day is a bar split into Christmas, subscription box and other. A day over the limit is amber. Click a bar to see that day. [Suggested: opening on Sending day, because packing is planned by the day boxes leave]
2. **Flip to arrival day.** Use the switch. The same orders are regrouped by the day they reach the customer. The date range, the chosen filters and the figures follow. [Ben]
3. **Get the pack list for a day.** Click a day, then Products to pack: one line per product with the total needed. [Ben]
4. **See the parcels for a day.** Click a day, then Parcels: how many in each weight band, frozen and chilled counted apart. [Ben; chilled apart is Suggested]
5. **Sort out an order with no day.** The "No day set" figure opens those orders. Each opens in Shopify, where the day is added. [Ben]

## 3. Data

Nothing is stored. The page reads the live store each time it opens, and on Refresh. [Suggested]

| Field | Where it comes from |
| --- | --- |
| Sending day | Shopify tag `Dispatch DD/MM/YYYY` [Shopify] |
| Arrival day | Shopify tag `delivery-YYYY-MM-DD` [Shopify] |
| Type | Tag `Christmas` → Christmas; tag `Subscription` → Subscription box; anything else → Other [Suggested] |
| Courier service | Tags `dpd-saturday`, `dpd-2day`, `dpd-morning`; none means next day [Records] |
| Marks | Tags `Check dispatch`, `Check address`, `HOLD: …` [Records] |
| Sent or not | Shopify's fulfilment status, set by Sendcloud when the label is made [Records] |
| Postcode and town | The delivery address. No name, street, email or phone is read. [Ben] |
| Things to pack | Order lines that need shipping, leaving out the box line itself. For boxes these are the pack lines iPacky picks. [Shopify] |
| Weight | The weight in each pack's SKU (the five digits, in grams), or Shopify's weight for the pack if the SKU has none [Suggested] |
| Frozen or chilled | The SKU: `-FR-` frozen, `-CH-` chilled [Shopify] |
| Left out | Cancelled orders and orders tagged TEST [Ben] |

## 4. Figures above the chart

Four, following the switch and the date range. [Suggested]

1. Still to send: orders in the range not yet sent.
2. Busiest day: the day and its count, amber if over the limit.
3. Needs attention: orders with a mark. Click to show them.
4. No day set: orders with no day or more than one. Click to show them.

## 5. Left out of the first version

Expected renewals and the placed / expected switch, the tablet page, the wall screen, office team sign-in, changing an order's day from the tracker, comparing planned days with what DPD did. [Ben]

## 6. Build order, smallest useful slice first

1. Order read, shown as a plain table of counts by day on both switch settings. Checked against Shopify's tag filter for Thu 17, Mon 21 and Tue 22 Dec.
2. The bars, the switch, the split by type and the four figures.
3. The chosen day: its list of orders.
4. Products to pack.
5. Parcels by weight band and the daily limit. Needs the two values from Ben.

Target: mock-up on Tue 15 Dec, slices 1 to 3 on Wed 16 Dec, slices 4 and 5 as soon as the two values are in. [Suggested]

## 7. Risks and open questions

1. **Weights do not always agree.** Pigs in Blankets has 400 g in its SKU and 300 g in Shopify. Shopify's own order weight is not usable: #BB01148 shows 12.4 kg against 4.5 kg of packs. The plan uses the SKU weight, which is the Admin Hub's rule. [Shopify; choice is Suggested]
2. **Subscription boxes show only 3 days ahead** until the Hub version adds renewals. [Records]
3. **The page works only for Ben**, signed in to Claude with Shopify connected. The first time it opens, Claude asks Ben to allow it to read Shopify. [Records]
4. **Loading takes a few seconds.** About 150 orders with their lines are read in pages of 100. The page shows when it last read the store, and has a Refresh button. [Suggested]
5. **Two values still needed** for slice 5: the weight bands and the daily limit. Slices 1 to 4 do not wait for them.
