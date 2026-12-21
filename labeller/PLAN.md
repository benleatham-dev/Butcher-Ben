# Plan: Butcher Ben labeller

Status: draft for Ben, 20 December 2026; updated 21 December 2026 after the sense check (packaging weight, holding the average, test setting, station-made label numbers). Built only from the approved brief (`BRIEF.md`).

Tags: [Ben] Ben said so. [Rule] the law, the build process or the design system says so. [Code] read from the admin hub. [Suggested] Claude's idea, waiting for Ben's yes. [Assumed] a gap, to check.

---

## 1. Pages and tools, in build order

Station pages run on the OCM-PRO touchscreen, with gloves, in the design system's touch size (`bb-touch`). [Rule]

| # | Page or tool | What it's for | Template | Device |
|---|---|---|---|---|
| 1 | **Station copy** (tool) | Keeps products (with packaging weights), batches, label designs and the open box on the station; refreshes itself from the hub. No sending step. Makes its own label numbers. Has a test setting. | none | Station |
| 2 | **Sign in** | Scan a staff card, or tap a name and type a PIN. [Ben] | BadgeSignIn, with a PIN added (see risk 5) | Station |
| 3 | **Start a run** | "Start labelling by" Batch, Species or Product [Ben, 21 Dec 2026]. Batch: sub-batches are grouped under their batch [Ben, 21 Dec 2026]; pick a batch, then its sub-batch, and products follow on page 4. Two lists: "In production" and "Older batches" to look up from [Ben, 21 Dec 2026]; a batch is in production if labelled or opened in the last 7 days, or marked "in production" in the hub [Ben, 21 Dec 2026]; the mark is a new tick on batches in the hub [Code]. A "No batch" button [Ben, 21 Dec 2026]: pick the class and the station makes the code from the class and the date (POR-211226); not offered for beef [Ben, 21 Dec 2026]. Species: pick a species (the hub's classes), then one of its open batches and its sub-batch. Product: pick a product, then a batch of the same species; the run opens with that product chosen. Search and sort on the batch and product lists. [Ben; layout Suggested] | T15 steps, station size [Suggested] | Station |
| 4 | **Labelling run** | Live weight; prints on steady weight, or when a product is tapped. Both ways. A batch offers the products of its class; a hand-made batch (PorkChipolatas) offers only its own product or products [Ben, 21 Dec 2026], which needs a new link from each hand-made batch to its products in the hub [Code]; first-pass links are in `BATCH-PRODUCTS.md` [Assumed]. Products sit in tabs by group, with a "This run" tab first that holds only the products already labelled in this run [Ben, 21 Dec 2026]. Each product button shows how many packs have been labelled from the batch in use, with their total weight [Ben, 21 Dec 2026]; counted by the hub's "Counts In Batch" link on each label [Code]. A search bar (large letter keys, results from every group) and a Sort button (A to Z or Most used) sit above the groups [Ben, 21 Dec 2026; details Suggested]. Then, as its second slice: picks the size by weight (190 g ribeye or 380 g sharing steak), one open box per size. [Ben] | Custom working screen: no template shows a live weight with auto-print [Rule] | Station |
| 5 | **Pretend scale and printer** (tool) | Lets pages 3 and 4 be tried before WOMAG answers. Never used for real labels. [Suggested] | none | Station |
| 6 | **Label designs** (tool) | The 4 or 5 pack designs and the loop ticket, stored on the printers, filled from the hub. Each product gets a design in the hub. [Ben] | LabelPreview to check them | Station, hub |
| 7 | **Real scale and printers** (tool) | Reads the approved Dini Argeo weight and steady flag; drives both Honeywell printers (peel-and-present, label-taken sensor, roll size). [Ben; how Suggested] | none | Station |
| 8 | **Catch-up to the hub** (tool) | Writes every label, box and pallet into the hub's existing records; holds them while the internet is down. [Ben] | ConnectionStatus shows waiting count | Station, hub |
| 9 | **Box and Pallet panel** | Open any box or pallet: see, add, remove, move, reprint loop ticket, close. [Ben] | SidePanel over page 4 (T12 entry patterns) | Station |
| 10 | **Find a label** | Scan any pack: reprint, void, move, correct, re-weigh. [Ben] | SidePanel over page 4, pack history from T14 | Station |
| 11 | **Put-away** | Scan a freezer case, then each pack into it. Built last. [Ben] | T15 Scanner task | Zebra scanner or phone |

## 2. Main journeys

1. **Run, automatic:** sign in → batch → product → pack on → steady → label prints → lift and stick, next pack already settling → … → End run. [Ben]
2. **Run, Manual (tap to print):** sign in → batch → pack on → tap its product → label prints. For mixed products from one batch. [Ben, first message]
3. **Run, size by weight:** sign in → batch → Ribeye → pack on → steady → the station gives the pack the largest size its weight reaches and prints it; a pack below the smallest size is refused. [Ben, 21 Dec 2026]
4. **Box:** tap Box on → every label goes into that case → Box off → Print box label (loop ticket, second printer). With Pallet on, each finished box goes on the pallet. [Ben]
5. **Fix:** Find a label → scan pack → Reprint, Void, Move, Correct or Re-weigh. Correct and Re-weigh void the old label and print a new one with a new ID. [Ben; Suggested]
6. **Put-away:** scan freezer case → scan packs → each moves from its put-away box to that case. [Ben]

## 3. Data

- Uses the hub's existing records: packs (variants), batches, Labels, Warehouse Boxes, Pallets. [Code] How the live hub holds them, with counts, is in `HUB-DATA.md` (read 21 Dec 2026).
- Adds [Suggested, to check against the hub code before building]:
  - pack: which label design; packaging weight in grams [Ben];
  - label: who printed it, gross, packaging and meat weights, Test or real, Void and its reason, the label it replaced;
  - box: single-product case or put-away box.
- Links: batch → label → box → pallet; label → pack (variant). Put-away: label moves from box to box.

## 4. Key figures (on the run screen, not a list page)

Packs this run, total weight, average weight; open box count and weight; open pallet box count; labels waiting to reach the hub. [Ben; last one Suggested]

## 5. Not in the first version

Prices on labels [Ben]; staff designing label layouts (layout changes are asked for and built) [Ben]; in-line automatic labelling; reports beyond what the hub already has. [Suggested]

## 6. Risks and open questions

1. WOMAG may say our software affects the trade approval. Pages 1 to 6 can be built and tried before their answer; page 7 can't. [Suggested]
2. Platform probably 12 kg × 5 g: nothing under 100 g, big turkeys may not fit. [Assumed until the rating plate is checked]
3. The PM45 needs the peel-and-present option and label-taken sensor fitted. [Check with WOMAG]
4. Screen size of the OCM-PRO touchscreen is not known; sketches assume about 15 inches, landscape. [Assumed]
5. The design system's sign-in is badge only, no PIN. The brief has name + PIN as well. Add a PIN option to the design system once it works. [Ben; Rule]
6. The design system's words list shows batch numbers as `BEE-2611-03`; the hub uses `BEE-26-0012-003`. The hub's format is used. [Code]
