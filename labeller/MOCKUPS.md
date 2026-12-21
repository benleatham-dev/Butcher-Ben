# Labeller mock-ups

Drawn 21 December 2026 with the Butcher Ben Internal UI design system. Private to Ben.

Link: https://claude.ai/artifact/933KSuo6EXppcJmix2vApy

Status: drawn, not signed off. Nothing is built until Ben says yes to each screen.

| No. | Screen | What it shows | Plan page |
|---|---|---|---|
| 1a | Start a run: batches in production | "Start labelling by" Batch, Species or Product, as three buttons that work in Play. Two lists [Ben, 21 Dec 2026]: "In production" and "Older batches", as two buttons. "In production" shows the batches labelled or opened in the last 7 days [Suggested]. Sub-batches are grouped under their batch [Ben, 21 Dec 2026]: tap a batch, then one of its sub-batches. A "No batch" button [Ben, 21 Dec 2026], shown on 1e. A search and a sort. The chosen sub-batch shows what has been labelled from it so far | 3 |
| 1b | Start a run: by species | Tap a species (the hub's classes), then one of its open batches | 3 |
| 1c | Start a run: by product | Tap a product, then the batch it comes from. The run opens with that product already chosen | 3 |
| 1d | Start a run: older batches | The look-up list: every open batch that is not in production, newest first, in pages, with the same search. Start labelling an older batch and it moves back to "In production" [Suggested] | 3 |
| 1e | Start a run: no batch | Tap "No batch", then the class. The station makes the code from the class and today's date (POR-211226) [Ben, 21 Dec 2026]. Beef is not offered. Works in Play from 1a | 3 |
| 2 | Labelling run: automatic, label printed | Layout B. Search bar and Sort button, then products in tabs by group, "This run" first. Each product button shows the packs labelled from this batch and their weight. A group over eight products gets a "Next page" button. Tabs, Sort and the Print switch work in Play | 4 |
| 3 | Searching for a product | Large letter keys in place of the box card; results from every group. The keys work in Play | 4 |
| 4 | Size picked by weight | Ribeye tapped once; a 385 g steak prints as the 380 g sharing steak. One box is open at a time [Ben, 21 Dec 2026], so both sizes go in it and the card counts each size [Ben, 21 Dec 2026] | 4 (second slice) |
| 4b | Bulk trim: any weight, with a target | "Beef Trim" under the "Offal and trim" tab. The label shows the actual meat weight; the screen shows the target and how far the pack is from it. Every pack prints | 4 |
| 5 | Under weight, no label | Red. The pack is under 400 g and the run's average would fall below 400 g | 4 |
| 6 | Printer out of labels, internet down | The weighed pack's label waits. Labels kept on the station until the internet is back | 4, 8 |
| 7 | Box panel | Opens over the run. One box is open at a time [Ben, 21 Dec 2026]: take a pack out, add a pack, reprint the loop ticket, finish the box. Finished boxes are listed below it. "Make this a put-away box" [Suggested] | 9 |
| 8 | Find a label and fix it | Scan a pack, see its details, then Reprint, Move, Correct, Weigh again or Void | 10 |
| 9 | Put-away (scanner) | Scan a freezer case, then each pack into it | 11 |

## Made up for the drawings [Assumed]

- Screen size 1366 × 768 (about 15 inch, landscape). The OCM-PRO's real size is not confirmed.
- Scale step 5 g, so every weight shown is a multiple of 5 g.
- Packaging weight 10 g.
- The groups (Mince, Diced, Steaks, Joints, Slow cook, Offal and trim) are a first pass. "Offal and trim" is Ben's name for the last one (21 Dec 2026). Ben chose broad groups set once per product in the hub (21 Dec 2026); which product sits in which group is in SCALE-GROUPS.md and is not yet agreed.
- The 380 g sharing steak is not in the hub yet. Beef Ribeye Steak has only its 190 g size today.
- "Beef Trim", its 5 kg target, its 20 g packaging and the run of six on screen 4b are invented. The hub has no trim product yet.
- Sub-batch BEE-26-0003-02 is invented, to show a batch with two sub-batches. In the hub every batch has one sub-batch today.
- On 1a, BEE-26-0003 is shown as in production although its real sub-batch was last labelled on 30 Nov 2026. It is there because the invented sub-batch -02 would have been opened this week. The other rows on 1a and all rows on 1d are real hub batches with their real label counts and dates. "Page 1 of 8" on 1d is an estimate.
- Today's run (174 packs, the last labels, box contents), Pallet 12 and Case F-12 are invented. The hub has no pallets yet.
- The staff name is invented.

Taken from the live hub on 21 Dec 2026 [Live]:

- Batch BEE-26-0003-01 (Old Hall Farm, Belted Galloway, killed 23 Oct 2026) and the packs labelled from it per product (Diced Beef 430g 321, Beef Mince 400g 258, and so on; 1,024 in all). These weights are as recorded by Centric, with packaging.
- The other open batches on the start screens, their farms, breeds, kill dates and pack counts; 74 open batches in all.
- The species list and the number of open batches on each.
- All 34 beef product names; Beef Mince 400g limits (stated 400 g, minimum 388 g, maximum 480 g).
- "Most used" order: labels printed per product since 30 Oct 2026.
- Plain box numbers (160 to 164), seven-digit label numbers carrying on from Centric's, the 550-day shelf life behind the best before date.

## Choices in the drawings that need Ben's yes [Suggested]

1. "Finish and print" on a box: one tap closes the box, prints its loop ticket and starts the next box. Today it is untick, then "Print box label".
2. Under weight with a low average is a hard stop: no button to print anyway.
3. Printer out of labels: the pack already weighed keeps its label waiting, and no more packs are weighed until the printer is ready.
4. Void asks first and needs a reason.
5. Put-away: a pack of a different product from the case is refused.
6. "This run" is empty at the start of a run, so the screen opens on the first group.
7. A group with more than eight products shows seven and a "Next page" button, not scrolling.
8. Agreed 21 Dec 2026: "Start labelling by" is three buttons, not a dropdown [Ben].
9. Agreed 21 Dec 2026: product buttons sit in A to Z order unless Sort is changed, and Sort offers A to Z and Most used only [Ben].
10. Searching uses large letter keys drawn by the labeller, placed where the box card is. The Windows on-screen keyboard would cover the product buttons.
11. On the start screen, species and made products with no open batch are hidden.
12. A batch is "in production" if it was labelled or opened in the last 7 days; every other open batch is in "Older batches". Starting a run on an older batch moves it back. (This replaces the "Not under a batch" group, which Ben turned down on 21 Dec 2026 in favour of two lists and a "No batch" button.)
13. Agreed 21 Dec 2026: counts on the product buttons are per sub-batch, because the sub-batch is what the label carries [Ben, answered "A", read as the first choice].
14. Agreed 21 Dec 2026: "No batch" prints a code the station makes from the class and the date, and is not offered for beef [Ben]. Still to agree: the code's exact form (POR-211226 as drawn), and what a "No batch" label says about farm and origin.
15. Agreed 21 Dec 2026: with one box open at a time, sizes picked by weight both go in the open box, and the loop ticket lists each size [Ben].
16. A box is a single-product case until "Make this a put-away box" is tapped in the box panel.
17. One pallet is open at a time too, the same as boxes. [Assumed]

## Brought into step with the live hub (21 Dec 2026)

The first drawings used invented names and number formats. They now use the hub's, as listed above. The run screens now also use a real batch and its real counts. Still to follow the hub: the groups, once Ben chooses how products are grouped.
