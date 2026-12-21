# Custom page note: Labelling run (station)

**Page and app:** Labelling run, labeller in the admin hub. **Kind:** working screen.

1. **The job:** label a batch as fast as packs can be put on and lifted off. [Ben]
2. **Who and where:** two or three butchers or packers, gloves on, standing at the OCM-PRO touchscreen in the cutting room. [Ben] Screen about 15 inches, landscape. [Assumed]
3. **How it's done today:** choose batch, then product; each steady pack prints; staff overlap the steps. Settling to label out takes 1 to 2 seconds in Centric, which sets the pace. [Ben]
4. **Why no template fits:** T15 Scanner task is one step per screen for a 360 px scanner; WeightCapture asks for a tap to take each weight. Neither shows a live weight that prints by itself, with box and pallet counts beside it. [Rule]
5. **What it must show first:** the weight, very large, and whether the label printed or was refused. [Ben]
6. **When things fail:** [Suggested]
   - Scale not sending: weight shows "No reading", grey, nothing prints.
   - Outside Min or Max, or under the scale's legal minimum: red, buzz, no label, says why.
   - Printer offline or out of labels: says so in words, stops printing; the weighed pack waits and prints when the printer is back.
   - Internet down: carries on; "12 labels waiting to send" shows until the hub has them.
7. **Alternative to the picture:** not a visual screen.
8. **New parts needed:** a large live weight with print state (a station-size version of WeightCapture); a PIN option on sign-in. Folded back into the design system once they work. [Rule]
9. **How it will be tried:** Ben and a packer, gloves on, at the station, with the pretend scale first and then dummy packs; good enough = the sign-off checklist in the brief. [Ben]

## Rough options

### A. Weight first

```
+------------------------------------------------------------------------+
| Labeller · Station 1          Sam Hartley   Online   Printers ready      |
+------------------------------------------------------------------------+
| Beef mince 500 g  BEE-MINCE-00500-FR-R            [Change product]       |
| Batch BEE-26-0012-003 · Telfit Farm · Frozen on 20 Dec  [Change batch]  |
+------------------------------------------------+-----------------------+
|                                                |  [Box: on]  CASE-0187  |
|                 0.506 kg                       |   18 packs · 9.12 kg   |
|            Steady · label printed              |  [Pallet: on] PAL-0042 |
|        Target 500 g · Min 485 g · Max 600 g    |   6 boxes              |
|                                                |  [Print box label]     |
+------------------------------------------------+-----------------------+
| This run: 112 packs · 56.90 kg · average 508 g            [Find a label] |
| Last: 0.506 kg 10:42:07 · 0.511 kg 10:42:04 · 0.498 kg 10:42:01  [End run]|
+------------------------------------------------------------------------+
```

- Does well: the biggest weight, the least on screen; long runs of one product.
- Costs: changing product takes 2 taps and a second screen; tap-to-print for mixed packs means 2 taps per pack.

### B. Product buttons beside the weight

```
+------------------------------------------------------------------------+
| Labeller · Station 1          Sam Hartley   Online   Printers ready      |
| Batch BEE-26-0012-003 · Telfit Farm · Frozen   [Change batch]            |
|                                   Print: (Automatic) (Tap product)       |
+-------------------------------------+----------------------------------+
| [Beef mince 500 g ] [Beef mince 400 g] |          0.506 kg              |
| [Sirloin 210 g    ] [Braising 875 g ] |   Beef mince 500 g · printed   |
| [Ribeye           ] [Brisket        ] |   Target 500 · Min 485 · Max 600|
| [Diced beef 400 g ] [Oxtail         ] |----------------------------------|
|  products from this batch,            |  [Box: on]    CASE-0187         |
|  most-used first                      |   18 packs · 9.12 kg            |
|                                       |  [Pallet: on] PAL-0042 · 6 boxes|
+-------------------------------------+----------------------------------+
| This run: 112 packs · 56.90 kg      [Find a label]  [Print box label]  [End run] |
+------------------------------------------------------------------------+
```

- Automatic: tap a product once; every steady pack prints as that product.
- Tap product: put a pack on, tap its product, it prints.
- Does well: both ways of printing on one screen; changing product is one tap; suits a beef batch cut into many products.
- Costs: the weight is smaller (still the largest thing on screen); a wrong tap with gloves is possible, so the chosen product shows in large type under the weight and buttons are at least 64 px.

**Suggested: B.** Both ways of printing are needed [Ben], and one batch gives many products, so switching in one tap matters. Box, Pallet and Find a label open as side panels over either option.

Which option? 1. A  2. B  3. Combine them (say how)

## Decided, 21 December 2026

- Ben chose layout B.
- Ben then asked for more organisation of the products. Agreed: tabs by group across the top of the product area, with a "This run" tab first. "This run" holds only the products already labelled in this run, so going back to a product is one tap. [Ben]
- At the start of a run "This run" is empty, so the screen opens on the first group. [Suggested]
- A group with more than eight products gets Next and Back buttons. No scrolling, because of gloves. [Suggested]
- The design system's tabs are desk size, too small for gloves. The group tabs are drawn as large buttons (56 px high) from the design system's colours and spacing. Worth adding a touch-size tab to the design system later. [Check]
- Where the group names come from is open. The hub's "Scale Group ID" is only a number sent to the old Avery scales, with no name, and the hub's own help page says scale groups are not in the hub yet. The hub also has a "Cut Type" text field on each unit, from Shopify. Either a short named list of groups is added to the hub, or Cut Type is used. [Check]
- Settled 21 Dec 2026: broad groups, set once per product in the hub [Ben]. The hub needs a new "Scale group" choice field on Products to hold it [Code]. The first pass of the groups is in SCALE-GROUPS.md [Suggested].

## Added 21 December 2026: search, sort and pages

- **Search bar** above the groups [Ben]. Tapping it swaps the box card for large letter keys (56 px), so the live weight stays in view [Suggested]. Results come from every group of the batch's species. Tapping a result chooses the product and closes the search. The Windows on-screen keyboard is not used: it would cover the product buttons. [Check on the station]
- **Sort button** beside it [Ben]. Orders: A to Z and Most used [Ben, 21 Dec 2026; "Most in this batch" dropped]. A to Z is the standing order, so a button stays in the same place from day to day [Ben: "A to z is good"]. Whether the station remembers a changed order or goes back to A to Z at the next run is open. [Check]
- **More than eight products in a group:** seven buttons and a "Next page" button in the eighth place. Steaks has 14 beef products in the hub. [Live; layout Suggested]
- The product column is 600 px wide (was 560) so seven group buttons fit in one row.
- "Change batch" opens Start a run (page 3).
- The batch bar names the sub-batch being labelled and, above it, the batch it belongs to ("Sub-batch of BEE-26-0003"). A sub-batch with no batch shows its number alone. [Suggested, 21 Dec 2026]
- The Print switch reads **Automatic** and **Manual** [Ben, 21 Dec 2026]. "Manual" replaces "Tap product" used in the sketches above: put a pack on, tap its product, it prints.
- The Automatic / Manual switch is drawn as two large buttons (48 px high). The design system's own switch is desk size and too small for gloves. [Suggested]
