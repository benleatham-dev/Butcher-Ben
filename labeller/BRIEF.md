# Brief: Butcher Ben labeller (weight labels, boxes and pallets)

Status: approved by Ben, 20 December 2026, including every [Suggested] point (section 11). Research in `RESEARCH.md`. Answers given on 20 December 2026.

Sense check, 21 December 2026: Ben's answers are written in below and dated. Points still open are in `QUESTIONS.md`.

Tags: [Ben] Ben said so. [Rule] the law or the build process says so. [Code] read from the admin hub's code (`Butcher-Ben/admin-hub`, commit be69d7c). [Suggested] Claude's idea, not yet agreed. [Assumed] gap filled to keep going. [Check] to confirm with WOMAG or by looking.

---

## The brief on one screen

1. **Purpose:** replace Centric on the WOMAG OCM-PRO with our own labeller that labels packs, fills boxes and pallets, and puts packs away in the freezer. It has two parts: a small program on the station PC (scale, printers, working offline) and pages in the admin hub. [Ben; two parts agreed 21 Dec 2026]
2. **Why:** Centric is slow to print, hard to change labels in, confusing, unreliable, costly, fiddly to feed from the hub, and its API is too limited. [Ben]
3. **Done when:** Ben signs off the checklist in section 9 at the station, and Centric is switched off. [Ben]
4. **People:** two or three trained staff at the station, gloves on; anyone can do everything. [Ben]
5. **Speed:** printing starts within 0.2 seconds of the steady weight, and the label is out at least as fast as the old Avery. 500 to over 1,000 packs a day. [Ben; target reworded 21 Dec 2026, because how long a label takes to come out depends on its length]
6. **No prices on labels.** Weight only. Variable-weight and fixed-weight packs. [Ben]
7. **Data:** the hub stays the master for products, batches, labels, boxes and pallets. The station keeps its own copy and keeps labelling when the internet (Starlink) drops. [Ben; Code]
8. **First version:** labelling, boxes and pallets, finding and fixing labels, offline working, writing to the hub, and put-away scanning in the freezer (built last). As soon as possible. [Ben]
9. **Before the real scale and printers are connected:** answers from WOMAG (technical facts) and Trading Standards (the ruling) on keeping the station legal for trade. Everything else is built and tried first with a pretend scale and printer. [Ben, 21 Dec 2026]

---

## 1. Purpose

- Replace Centric (Phoenix's software on the OCM-PRO) with a labeller built into the admin hub. [Ben]
- What's wrong with Centric, all confirmed by Ben [Ben]:
  1. Too slow: too many taps, slow to print.
  2. Label designs are hard to make or change.
  3. The link to the hub works, but sending products and batches to the scale is too fiddly (dry runs, owner ticks).
  4. Confusing screens.
  5. Unreliable: crashes, freezes, printing errors.
  6. Costs too much for what it does.
  7. Its API doesn't cover everything we might want; our own system would be much more flexible. Example: Centric won't add to a batch it already has, so changing a manual batch's weight means resending every batch. [Code: scaleReplace.ts]

## 2. People

- Two or three trained butchers or packers. Any of them can label, box, pallet, open and edit boxes, and reprint. [Ben]
- They wear gloves. [Ben]
- Signing in: scan a staff card with the barcode scanner, or tap your name and type a short PIN. [Ben]
  - Stays signed in until the next person signs in. [Suggested]
  - Every label and every box or pallet change records who did it. [Suggested]

## 3. How it's done today

**Labelling a run** [Ben]:

1. A batch is brought to the scale.
2. Choose the batch (or the product, then the batch), then the product.
3. Put a pack on. As soon as the weight settles, the label prints.
4. Lift it off, stick the label on, put the next pack on. Staff overlap these: the next pack settles while the last is being labelled.
5. The printer won't print a new label while one is still in its mouth.

- Settling to label out takes about 1 to 2 seconds, which sets the pace. The old Avery printed almost the moment the weight settled. [Ben]
- Packaging weight is not taken off today: the label shows meat plus bag, tray and pad. [Ben, 21 Dec 2026] The label must show the meat only [Rule], so this needs fixing whichever software is used. See `QUESTIONS.md`, A1.

**Boxes and pallets** [Ben]:

1. Tick "labelling a box": every pack labelled while ticked goes into that box.
2. Untick, press "Print box label": a loop ticket prints on the second printer and wraps around the case.
3. Pallets work the same way: tick "pallet", every box finished goes on it, untick to finish.
4. Changing an earlier box means going into a different app.
5. Two kinds of box: **single-product cases** (most) and **put-away boxes** (mixed; their packs are moved into the single-product cases in the picking freezer).
6. Moving packs from put-away boxes into freezer cases isn't recorded today, but should be.

## 4. Data

What the hub already holds [Code]:

- **Packs (variants):** Item SKU (weight in grams in the SKU; 00000 = variable weight), Scale PLU, Scale Name, Label Name, ingredients, trace scheme, barcode, Min / Max / Target weights (Min = stated weight minus the legal tolerance; Max = SKU weight + 20%), Storage (chilled or frozen), Shelf Life (days), Storage Advice.
- **Batches:** classes (BEE, POR, LAM…), master batches (CLS-YY-NNNN), sub-batches (CLS-YY-NNNN-SSS) from kill sheets, with farm, breed, ear tag, age, abattoir and plant number, kill and delivery dates. Manual batches (e.g. `PigsInBlankets`).
- **Labels, Warehouse Boxes and Pallets:** today filled from Centric's feed; stock counts and Shopify stock adjustments are worked out from them.
- **Pack story QR:** every pack's QR code links to `butcherben.co.uk/packstory?label=<label ID>`.
- No prices per kilo anywhere; turkeys and geese are sold by size band. [Code; Ben confirmed]

How the labeller uses it [Suggested]:

1. The station keeps its own copy of products, batches and label designs and refreshes it by itself. No sending step, no dry runs.
2. A product or batch appears on the station as soon as it's ready in the hub (e.g. active, with its label details complete).
3. Every label, box and pallet is written straight into the hub's existing Labels, Warehouse Boxes and Pallets, so stock, Shopify adjustments and pack story pages keep working.
4. The station keeps its own record of every label until the hub confirms it has it. [Ben: nothing lost if the internet drops]
5. The station makes its own label numbers, in a format that can't clash with Centric's. Pack story links on packs already labelled keep working. [Ben, 21 Dec 2026]
6. Screens say "Box" (the staff's word, and the hub's record is Warehouse Boxes); the agreed words list is updated to match. [Ben, 21 Dec 2026]

## 5. Rules

**What a label shows** [Ben]:

- Net weight: the actual weight for variable-weight packs; the stated weight for fixed-weight packs. No price.

**The law** [Rule]:

- Name, net weight, dates, storage, business name and address, batch, and the oval identification mark (UK + our approval number), because the cutting room is an approved establishment. [Ben confirmed approved]
- Chilled packs: "Use by" = packing date + shelf life.
- Frozen packs: "Frozen on" = packing date, because they're labelled fresh and blast-frozen the same day [Ben]; "Best before" = packing date + shelf life; "Do not refreeze once defrosted". [Wording Suggested]
- Beef: reference code to the animal or batch; born, reared, slaughtered (with the abattoir's plant number) and cut in (with our approval number).
- Pork, lamb and poultry: "Reared in", "Slaughtered in".
- Made products: ingredients, allergens in bold, meat %. Mince: fat % and collagen line.
- Weight figures at least 3 mm (packs 50 to 200 g), 4 mm (200 g to 1 kg) or 6 mm (over 1 kg); other text at least 1.2 mm.
- Fixed-weight packs: average at least the stated weight; no more than 1 in 40 short by more than the tolerance; none short by more than twice it; records kept. The hub's Min weight already uses these tolerances. [Code: weights.ts]
- The weight printed is a legal measurement and must come from the approved scale. [Rule: NAWI Regulations 2016]

**Our rules** [Suggested]:

- Nothing prints below the scale's legal minimum or below the pack's Min weight: red screen, buzz, no label.
- Over the pack's Max weight: a warning, and a tap to confirm prints the label. An overweight pack is legal; it only gives meat away. [Ben, 21 Dec 2026]
- Nothing prints without a batch code. [Rule]
  - "No batch" [Ben, 21 Dec 2026]: where the packer does not pick a batch, the station makes the code from the class and the day's date, for example POR-211226. One tap, no searching. It is not offered for beef, which must carry the batch that links it to its animals. [Ben; Rule]
  - A "No batch" label carries no farm, breed or kill date. Pork, lamb, goat and poultry labels must still say where the animal was reared and slaughtered, so that wording needs a fixed answer for "No batch" packs. [Rule; Check]
- Packaging weight: each pack has a packaging weight in grams, set in the hub. The station takes it off every weighing. Min, Max and the label use the meat weight. Gross, packaging and meat weights are all recorded. No label prints for a pack with no packaging weight set. [Ben, 21 Dec 2026]
  - Where packaging varies, the heaviest is used; packaging weights round up to the scale's step. [Rule; Suggested]
- Fixed-weight packs: the station shows green, amber or red against the target and keeps the average-system records from every weighing.
- Bulk trim: its own product for each species, under the "Offal and trim" tab. Variable weight with a target: the label shows the bag's actual meat weight, and the screen shows the target the packer is aiming for. [Ben, 21 Dec 2026]
  - The target is a guide only: the screen says how far the bag is from it, and every bag prints with its actual weight. No amber or red for weight, and no average-weight check. [Ben, 21 Dec 2026]
  - The hub has no trim product and no variable-weight pack today. [Live]
  - A bag must be within what the scale can weigh, taken as 12 kg until the rating plate is seen. [Assumed]
- Fixed-weight packs, holding the average: a pack under its stated weight prints only if the run's average stays at or above the stated weight. Otherwise red, no label, and the screen says the pack is under weight and the average is too low. [Ben, 21 Dec 2026]
  - A run here means one product from one batch on one day. [Suggested]

## 6. Jobs

**A labelling run** [Ben, unless marked]:

1. Start either way round: batch first (then the products that can come from it) or product first (then the batches it can come from).
   - "Can come from" = same class (BEE, POR, SAU…), which is how the hub links products to batches; manual batches show only their linked products. [Suggested]
   - Products as large buttons in A to Z order, with a Sort button for other orders [Ben, 21 Dec 2026]; batches newest first. [Suggested]
2. Auto-print the moment the weight is steady.
   - Or tap to print: put a pack on, tap its product, the label prints. For mixed products from one batch. A switch on the run screen chooses which; its two settings read "Automatic" and "Manual" [Ben, 21 Dec 2026]. [Ben, first message; missed from this brief until 20 Dec 2026]
3. Weighing never waits for printing: the weight is locked when steady, the label is sent to the printer at once, and the pack can be lifted while it prints. Labels print in the order packs were weighed. [How: Suggested]
4. The next label waits until the last one is taken from the printer's mouth.
5. At most one label waits. If a third pack is put on while one label is waiting and one is in the printer's mouth, it isn't weighed and the screen says "Take the label". This stops labels queuing up and going on the wrong packs. [Ben, 21 Dec 2026]
6. Picking the size by weight: choose a product once (e.g. Ribeye) and each pack gets the size its meat weight fits, such as a 190 g ribeye or a 380 g sharing steak. [Ben, 21 Dec 2026]
   - A pack gets the largest size it reaches: each size runs from its own Min up to the next size's Min. The hub's ranges do not join up (Topside 1 kg ends at 1,200 g and 1.5 kg starts at 1,477 g), so a pack in between takes the smaller size. [Ben, 21 Dec 2026]
   - A pack over its size's Max still prints, with the same warning as any pack over Max. [Follows from the Max rule]
   - Two sizes whose Min is the same, or within one scale step, cannot be told apart and are flagged before the run starts (Boneless Leg of Pork 1.44 kg and 1.45 kg today). [Suggested; Live]
   - A pack below the smallest size is refused, and the screen says its weight and the sizes available. [Suggested]
   - The chosen size shows in large type. Holding the average applies to each size separately. [Suggested]
   - All sizes in a group use the same label size. Sizes of one hub product are grouped automatically. [Suggested]

**Boxes and pallets** [Ben, unless marked]:

1. One box is open at a time at a station; the next box starts when the open one is finished. [Ben, 21 Dec 2026] A Boxes button on the labelling screen shows the open box and the finished ones: see what's in a box, add or remove packs, reprint its loop ticket.
2. The same for pallets: see, add or remove boxes, close a pallet. [Suggested]
3. When sizes are picked by weight, both sizes go in the one open box, and the screen counts each size in it. The loop ticket lists each size and its count, like a put-away box, and the sizes are split into their cases at put-away. [Ben, 21 Dec 2026. This replaces "one box open per size".]
4. A box is a single-product case unless it is made a put-away box. A different product labelled into a single-product case gets a warning and needs a tap to confirm. [Suggested]
5. A put-away box's loop ticket lists each product and its count, in the order of the picking freezer. [Suggested]

**Finding and fixing a label** [Ben]:

1. Scan any pack to find its label. The QR code already carries the label ID. [How: Suggested]
2. Reprint it exactly as it was (logged).
3. Void it: kept, marked Void, out of stock and out of its box.
4. Move it to another box.
5. Correct its product or batch, with a reason.
6. Re-weigh it and print a new label.
   - For 5 and 6, the old label is voided and a new label with a new ID is printed and linked to it. [Suggested]
   - The new label keeps the original packing, use-by, best-before and frozen-on dates. A correction never extends the shelf life. [Ben, 21 Dec 2026]

**Put-away in the picking freezer** [Ben]:

1. On a handheld scanner or phone: scan the freezer case, then scan each pack into it; the hub moves the pack from the put-away box to that case. [How: Suggested]

**Label rolls** [Ben, unless marked]:

1. Every pack label is the one main size. The other sizes in use are box labels and loop tickets, on the second printer. [Ben, 21 Dec 2026; replaces the earlier note that a few products use other sizes and are labelled together]
2. The printer detects the roll loaded; staff choose nothing. If a product needs a different size, the station says which roll to load instead of printing. A tap-to-choose appears only if the printer cannot tell two rolls apart. [Ben, 21 Dec 2026; reading the size back from the printer still to Check]
3. The hub's label formats 8, 9 and 10 are three designs on the one main size of label, so no roll change is needed between them. The roll check goes by label size, not by format number. [Ben, 21 Dec 2026] The check stays in as a safety net, in case the wrong roll is loaded.

**Fresh or frozen** [Ben, 21 Dec 2026, unless marked]:

1. "Fresh" means the pack is sold chilled: the label carries "Use by" and "Keep refrigerated", and the pack counts as fresh stock.
2. A product that can be sold fresh has its own chilled pack in the hub, with its own SKU (ending CH-R) and its own shelf life in days. "Fresh" is offered only where that pack exists.
3. The station assumes Frozen. Every run starts on Frozen; switching to Fresh takes a tap and a confirm; the next run starts on Frozen again. [The steps: Suggested, approved in the intent note of 21 Dec 2026]
4. A pack with no shelf life in the hub gets no label, fresh or frozen, because its date cannot be worked out. [Rule: the date is required; Suggested as a hard stop, for Ben to confirm]
5. Today the hub has no chilled pack for any everyday product, and the 24 Christmas bird chilled packs have no shelf life (HUB-DATA facts 25 and 26). [Live]

**When things fail:**

- Internet drops: carry on as normal and catch up with the hub afterwards. [Ben]
- Scale or printer fails: the station stops printing and says clearly what's wrong (no weight, printer out of labels, printer offline); nothing is lost. [Suggested]

## 7. Screens and outputs

**At a glance during a run** [Ben]:

1. The live weight, very large; green when the label prints, red if a pack is outside its limits.
2. The product and batch.
3. Packs in this run and their total weight.
4. The open box and pallet, with the Box and Pallet buttons.
5. The last label printed (weight and time).

**Label designs** [Ben, unless marked]:

1. Fixed designs, each with set spaces that fill from the hub: 4 or 5 pack-label designs, the loop ticket, and the pallet label if pallets get one.
2. Each product is given a design in the hub. Wording and data are changed in the hub; layout changes are asked for and built in.
3. Different label sizes are used; each design is tied to a size.
4. Each design is checked once against the legal list and sizes. [Rule; Suggested]
5. Designs are stored on the printer, so each label sends only the changing fields. [Suggested]

## 8. Hardware and connections

- WOMAG OCM-PRO: approved Dini Argeo weighing unit, industrial touchscreen PC (Windows IoT), Honeywell PM45 label printer, and a second printer for loop tickets. [Ben; parts from WOMAG's page]
- Weighing platform: probably 12 kg × 5 g, 230 × 330 mm. [Assumed: Ben "thinks"; check the rating plate]
  - Smallest weight it can legally label: 100 g. Largest: 12 kg, so big turkeys may be too heavy or overhang the plate. [Rule; Suggested]
- Internet at the site: Starlink. [Code]
- Today the hub reaches Centric through a Cloudflare tunnel to the labeller PC. [Code]

## 9. Scope, timing and sign-off

**First version** (all needed to switch Centric off) [Ben]:

1. Labelling, both ways of starting; auto-print on steady weight, and tap-to-print. Picking the size by weight, built straight after the basic labelling screen works.
2. Boxes and pallets, with the Box button.
3. Finding and fixing labels by scan.
4. Working offline and catching up.
5. Labels, boxes and pallets written straight into the hub.
6. Put-away scanning in the picking freezer, built last.

- Built and signed off one page or tool at a time. [Rule: build process]
- Timing: as soon as possible, no fixed date. [Ben]

**Before the real scale and printers are connected** [Ben, 21 Dec 2026]:

1. Packaging weight is being taken off on Centric (see section 3), so the labels are right before anyone is asked.
2. WOMAG: the technical facts. The approval certificate, how to read the Dini Argeo weighing unit (connection and message format), how to drive both Honeywell printers (printer language, peel-and-present), and whether our program can run on the OCM-PRO's own PC.
3. Trading Standards (North Yorkshire): the ruling that our software, reading the approved weighing unit and never changing its weight, keeps the station legal for trade; and whether the scale's step suits the fixed-weight packs.
4. Everything else is built and tried first with a pretend scale and printer.

**Testing** [Ben]:

- Test on dummy packs, then switch over from Centric in one go.
  - A test setting: labels made in it are marked Test, never count as stock and never change Shopify stock. [Ben, 21 Dec 2026]
  - Keep Centric installed, unused, for a few weeks after, as a way back. [Suggested]
- Ben signs off at the station before the switch:
  1. Printing starts within 0.2 seconds of the steady weight, and labels are out at least as fast as the old Avery.
  2. Every label design checked against the legal list.
  3. 200 dummy packs with no wrong labels (product, batch, weight, dates).
  4. Box and pallet counts match what's physically in them.
  5. Internet pulled mid-run: packing carries on, and every label reaches the hub after.
  6. Every label shows correctly in the hub and on its pack story page; test labels are marked Test and are not in stock.

## 10. Still needed (facts and photos, not decisions)

1. Photos: a current pack label (beef if possible), a loop ticket, a pallet label if there is one.
2. The 4 or 5 pack-label designs: name each and what's different.
3. Label sizes in mm (from the roll box or invoice).
4. Our approval number.
5. The rating plate: confirm 12 kg × 5 g.
6. Busiest day's pack count; smallest pack (anything under 100 g?); heaviest turkey.

## 11. Suggestions waiting for Ben's yes

Every point marked [Suggested] above. The main ones:

1. Target: label out within half a second of the weight settling. (Reworded 21 Dec 2026; see the one-screen brief, point 5.)
2. The station keeps its own copy of hub data and refreshes it by itself; no sending step.
3. Labels, boxes and pallets written straight into the hub's existing records.
4. Products and batches matched by species; products as large buttons, most-used first.
5. Single-product case by default; warning if a different product goes in.
6. Put-away loop tickets listed in picking-freezer order.
7. Correcting or re-weighing voids the old label and prints a new one with a new ID.
8. Roll size check before printing.
9. Scale or printer failure: stop, say what's wrong, lose nothing.
10. Our rules: no label outside Min/Max or without a batch; green/amber/red for fixed-weight packs.
11. Keep Centric installed, unused, for a few weeks after the switch.
12. Ask WOMAG the three questions now.
