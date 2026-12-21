# Labeller mock-ups

Drawn 21 December 2026 with the Butcher Ben Internal UI design system. Private to Ben.

Link: https://claude.ai/artifact/933KSuo6EXppcJmix2vApy

Status: drawn, not signed off. Nothing is built until Ben says yes to each screen.

| No. | Screen | What it shows | Plan page |
|---|---|---|---|
| 1 | Labelling run: automatic, label printed | Layout B. Products in tabs by group, "This run" first. Product tapped once, every steady pack prints. Meat weight with packaging taken off. Print switch works in Play | 4 |
| 2 | Size picked by weight | Ribeye tapped once; a 385 g steak prints as the 380 g sharing steak. One open box for each size | 4 (second slice) |
| 3 | Under weight, no label | Red. The pack is under 500 g and the run's average would fall below 500 g | 4 |
| 4 | Printer out of labels, internet down | The weighed pack's label waits. Labels kept on the station until the internet is back | 4, 8 |
| 5 | Box panel | Opens over the run. Take a pack out, add a pack, reprint the loop ticket, finish the box | 9 |
| 6 | Find a label and fix it | Scan a pack, see its details, then Reprint, Move, Correct, Weigh again or Void | 10 |
| 7 | Put-away (scanner) | Scan a freezer case, then each pack into it | 11 |

## Made up for the drawings [Assumed]

- Screen size 1366 × 768 (about 15 inch, landscape). The OCM-PRO's real size is not confirmed.
- Scale step 5 g, so every weight shown is a multiple of 5 g.
- Packaging weight 10 g.
- The groups (Mince, Steaks, Joints, Slow cook, Offal) and most products in them are invented examples. Box, pallet and case numbers are invented.
- Label number format `S1-004821` (station, then a running number). The format is not decided.
- Best before date of 24 June 2028. Shelf life comes from the hub when built.
- The staff name is invented.

## Choices in the drawings that need Ben's yes [Suggested]

1. "Finish and print" on a box: one tap closes the box, prints its loop ticket and starts the next box. Today it is untick, then "Print box label".
2. Under weight with a low average is a hard stop: no button to print anyway.
3. Printer out of labels: the pack already weighed keeps its label waiting, and no more packs are weighed until the printer is ready.
4. Void asks first and needs a reason.
5. Put-away: a pack of a different product from the case is refused.
6. "This run" is empty at the start of a run, so the screen opens on the first group.
7. A group with more than eight products gets Next and Back buttons, not scrolling.

## Out of step with the live hub (found 21 Dec 2026, see `HUB-DATA.md`)

To correct at the next redraw: use real product names (Beef Mince 400g, Beef Ribeye Steak 190g); drop "Variable weight"; box numbers as plain numbers (162, not 0187); label numbers as seven digits carrying on from Centric's; the groups, once Ben chooses how products are grouped.
