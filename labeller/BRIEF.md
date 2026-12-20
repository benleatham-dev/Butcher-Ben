# Brief: weigh-price labeller

Status: questions in progress. Research in `RESEARCH.md`.

Tags: [Ben] Ben said so. [Rule] the law or design system says so. [Suggested] Claude's idea, not agreed. [Assumed] gap filled to keep going.

## Outputs: what packs show

- Two kinds of pack, both labelled from the same station [Ben, 20 Dec]:
  1. **Variable-weight packs** (most cuts for the Box): label shows the actual net weight, no price, because packs go into fixed-price boxes.
  2. **Fixed-weight packs** (e.g. "500 g mince"): label shows the stated weight, no price.
- **No prices on any label.** Nothing is priced per kilo: everything is sold per pack, and turkeys and geese by size band ("4-5kg"), as in the hub. [Ben, 20 Dec; replaces his earlier choice of price-per-kg lines]
  - So the labeller never works out a price. It is a weight labeller, not a weigh-price labeller. [Suggested]
  - This makes the legal question smaller but doesn't remove it: the weight printed on a pack is still a legal measurement, made on an approved scale. [Rule: NAWI Regulations 2016; Check with WOMAG]
- **Label designs** [Ben, 20 Dec]: a few fixed designs (pack label, loop ticket, pallet label), each with set spaces that fill from the hub. Each product is given a design in the hub. Layout changes are asked for and built in; wording and data are changed in the hub.
  - Each design is checked once against the legal list (name, weight, dates, storage, business name and address, batch, health mark, origin, allergens) and sizes (weight figures 4 to 6 mm, other text at least 1.2 mm). [Rule; Suggested]
  - The designs are stored on the printer, so each label sends only the changing fields. [Suggested]
  - At least 4 or 5 pack-label designs are needed. [Ben, 20 Dec] Which ones: to ask.
  - Different label sizes are used. [Ben, 20 Dec] Sizes (width × height in mm) and when rolls are swapped: to ask.
  - Rolls are swapped rarely: most products use one main size, and the few others are labelled together in one go. [Ben, 20 Dec]
  - When the roll is changed, staff tap the size now loaded; if a product needs a different size, the station says which roll to load instead of printing. [Suggested]
  - The printer holds one roll at a time, so a design is tied to a label size, and the station should check the roll loaded matches the product's design before printing, so a label never prints squashed or cut off. [Suggested]
- Fixed-weight packs come under the average system: average at least the stated weight, no more than 1 in 40 short by more than the tolerance, none short by more than twice it, and records kept. [Rule: Packaged Goods Regulations 2006]
  - The station checks each fixed-weight pack against its target, refuses packs that are too short, and keeps the average-system records from every weighing. [Suggested]

## Screens

- **Start either way round** [Ben, 20 Dec]:
  - Batch first: choose the batch, then the products that can come from it.
  - Product first: choose the product, then the batches it can come from.
  - "Can come from" = same class (a beef batch shows beef products, a beef product shows beef batches); manual batches show the products linked to them. [Suggested]
  - Products show as large buttons, most-used first; batches show newest first. [Suggested]
- **At a glance during a run** [Ben, 20 Dec]:
  1. The live weight, very large; green when the label prints, red if a pack is outside its weight limits.
  2. The product and batch being labelled.
  3. Packs labelled in this run, and the total weight.
  4. The open box and pallet: box number, packs in it, Box and Pallet buttons.
  5. The last label printed (weight and time).
- **Find any label by its unique label ID**, by scanning its barcode. [Ben, 20 Dec]
  - The QR code on every pack already carries the label ID (pack story link), so scanning the pack's QR finds it; a separate barcode isn't needed unless Ben wants one. [Suggested; Code: batches.ts]
- **What can be done with a found label** (all, Ben, 20 Dec):
  1. Reprint it exactly as it was (logged as a reprint).
  2. Void it: kept in the records marked Void, out of stock and out of its box.
  3. Move it to another box.
  4. Correct its product or batch, with a reason, logged.
  5. Re-weigh it: back on the scale, new label with the new weight, old one voided.
  - A correction (4) or re-weigh (5) changes what is printed, so the old label is voided and a new label with a new label ID is printed and linked to the old one. [Suggested]

## Scope: first version

- Everything needed to switch Centric off at the station, plus the put-away scanner in the freezer [Ben, 20 Dec]:
  1. Labelling in both modes (choose then weigh; lock product and auto-print).
  2. Boxes and pallets, with the Box button.
  3. Find a label by scanning: reprint, void, move, correct, re-weigh.
  4. Keeps working offline.
  5. Labels, boxes and pallets written straight into the hub.
  6. Put-away scanning in the picking freezer (handheld scanner or phone).
- Built and signed off one page or tool at a time, put-away scanning last. [Rule: build process]
- Timing: as soon as possible; no fixed date. [Ben, 20 Dec]
  - The first thing that can hold it up is WOMAG's written answer on keeping the station's trade approval, and how our software can read the Dini Argeo indicator and drive the printers. Ask now, in parallel with the brief. [Suggested]

## Testing and sign-off

- Test on dummy packs first, then switch over from Centric completely in one go. [Ben, 20 Dec]
  - Keep Centric installed, unused, for the first few weeks after the switch, so there is a way back if something goes wrong on a busy day. [Suggested]
- **Before switching over, Ben signs off this checklist at the station** [Ben, 20 Dec]:
  1. Labels come out within half a second of the weight settling.
  2. Every label design checked against the legal list.
  3. 200 dummy packs printed with no wrong labels (product, batch, weight, dates).
  4. Box and pallet counts match what's physically in them.
  5. Internet pulled mid-run: packing carries on, and every label reaches the hub afterwards.
  6. Every label shows correctly in the hub, in stock and on its pack story page.

## People

- Two or three trained butchers or packers use the station. Any of them can do everything: label, box, pallet, open and edit boxes, reprint. [Ben, 20 Dec]
- Each label and box change still records who did it. [Suggested]
- Signing in at the station: scan a staff card with the barcode scanner, or tap your name and type a short PIN (for a forgotten card). [Ben, 20 Dec]
  - The person stays signed in until the next person scans or signs in. [Suggested]

## Hardware

- Station: WOMAG OCM-PRO, which includes an approved Dini Argeo indicator, an industrial touchscreen PC (Windows IoT) and a Honeywell PM45 label printer. [Ben, 20 Dec; parts from WOMAG's product page]
  - So the approved scale, PC and printer are already on site. The open question is the software. [Suggested]
- Platform: probably 12 kg × 5 g (230 × 330 mm). Ben first said 30 kg × 10 g, then "think its 12 x 5". [Assumed until the rating plate is checked]
  - Weights go up in 5 g steps; the smallest weight it can legally label (Min) is 20 steps = 100 g. [Rule: OIML R76, Class III]
  - Packs under 100 g cannot be labelled with their weight from this scale. [Rule]
  - Fixed-weight packs: 5 g steps are fine against the legal allowances from 200 g up (9 g or more). Packs of 100 to 200 g are marginal (allowance 4.5 to 9 g). [Suggested; Check with WOMAG]
  - Largest item: 12 kg, on a 230 × 330 mm plate. Big turkeys may be too heavy or overhang the plate. [Suggested]

## Volume

- A normal day: roughly 500 to over 1,000 packs. [Ben, 20 Dec]
- Busiest day (e.g. Christmas): not yet given.
- At this volume, saving 1 to 1.5 seconds a pack is roughly 10 to 25 minutes of labelling a day. [Suggested, worked out from Ben's figures]

## When things fail

- Internet drops: the labeller carries on as normal with the products and batches it already holds, and sends the label records to the admin hub once the internet is back. Nothing is lost. [Ben, 20 Dec]
  - So the station keeps its own copy of products, batches and label designs, and its own record of every label until the hub confirms it has it. [Suggested]
- Scale or printer fails: not yet asked.

## Data: what the admin hub already holds

Read from the admin hub's code (`Butcher-Ben/admin-hub`, commit be69d7c, 20 Dec 2026). The hub is a custom app on Cloudflare, built with Claude Code, and is the master for products and batches. [Ben; code]

- **Products and packs:** every variant is one labelled pack, with Item SKU (weight in grams inside the SKU, 00000 = variable weight), Scale PLU, Scale Name, Label Name, ingredients, trace scheme, barcode, and Min / Max / Target weights. Min = the nominal weight minus the legal tolerance (T1) by default; Max = SKU weight + 20%. [Code: scales.ts, weights.ts]
- **Batches:** classes (BEE, POR, LAM…), master batches (CLS-YY-NNNN) and sub-batches (CLS-YY-NNNN-SSS) from kill sheets, with farm, breed, ear tag, age, plant, kill and delivery dates, weight. Manual batches too (e.g. `PigsInBlankets`, max 20 characters, the scales' limit). [Code: batches.ts, killSheetImport.ts]
- **Hub → Centric (built 8 to 17 Dec):** sends sub-batches as lots and creates new products on the scales, through a Cloudflare tunnel to the labeller PC, with a dry run and an owner's tick each time. [Code: scaleSend.ts, scaleNewProducts.ts]
- **Centric → Hub (built 8 Dec):** every label printed is pushed to the hub within about 5 seconds: serial / label ID, product, batch, weight, use-by, box number, pallet number, and every later change (re-boxed, despatched, deleted). The hub turns these into Labels, Warehouse Boxes and Pallets, counts stock from them, and prepares Shopify stock adjustments. [Code: centricFeed.ts, centricLabels.ts, stock.ts]
- **QR code on each pack** points to `butcherben.co.uk/packstory?label=<label ID>`. [Code: batches.ts]
- **Internet at the site is Starlink.** [Code comment in centric.ts] This supports the decision that the labeller works offline.
- **No price per kg anywhere in the hub catalogue.** Turkeys and geese are named by size band ("4-5kg") and declare the lower end. [Code: catalogue.ts, weights.ts]

What this changes [Suggested]:

1. Problem 3 confirmed as: the link works, but sending products and batches to the scale is too fiddly (dry runs, owner ticks). [Ben, 20 Dec]
   - With our own labeller there is no sending step: the station keeps its own copy of the hub's products and batches and refreshes it by itself. A product or batch shows on the station as soon as it is ready in the hub (for example, active and with its label details complete). [Suggested]
2. Replacing Centric means the new labeller must give the hub everything Centric now sends: a unique label ID, product, batch, weight, dates, and box and pallet numbers if Centric's boxing is in use. Stock counts and Shopify stock adjustments depend on it.
3. Our own labeller could write labels straight into the hub, with no feed in between, and keep the same Labels, boxes and pack story QR.
4. "Lines sold by the kilo": confirmed none; no prices on labels. [Ben, 20 Dec]

- **Boxing and pallets:** packs are scanned into boxes, and boxes onto pallets, in Centric. Not despatch. [Ben, 20 Dec]
  - So replacing Centric's labelling also means replacing its boxing and pallets: if the new labeller prints the labels, Centric no longer knows the packs and can't box them. Boxing and pallets move into the new system, or the changeover waits until they can. [Suggested]
  - The hub already keeps Warehouse Boxes and Pallets from Centric's numbers, so they have a home. [Code: centricLabels.ts]
- **Boxing today, in Ben's words** [Ben, 20 Dec]:
  1. Tick "labelling a box". Every pack labelled while it's ticked is added to that box.
  2. Untick it, then press "Print box label".
  3. A loop ticket (a label that wraps around the case) prints on a second printer and goes around the case.
  4. To change an earlier box (add or remove packs) you go into a different app. Clunky.
- **Wanted:** a Box button on the same labelling screen. Press it to pull up any box, see what's in it, add or remove packs, and reprint its loop ticket. "A fairly simple function." [Ben, 20 Dec]
  - The box being filled shows on screen all the time: box number, packs in it, total weight. [Suggested]
  - Packs are added to or removed from an earlier box by scanning their QR code or picking them from the box's list. [Suggested]
  - Every change to a box is recorded in the hub (who, when, what), and the loop ticket can be reprinted. [Suggested]
- **Pallets work the same way** [Ben, 20 Dec]: tick "pallet"; every box finished while it's ticked goes onto that pallet; untick it and the pallet is done. Packs count into a box, boxes count onto a pallet.
  - The Box button also opens pallets: see, add or remove boxes, close a pallet. [Suggested]
- **Put-away boxes** [Ben, 20 Dec]: mixed cases. Their packs are taken to the picking freezer and each pack is put into the case that holds the rest of that product. So a box can hold mixed products, and the loop ticket lists what's in it.
  - The loop ticket for a put-away box lists each product and its count, in the order of the picking freezer, so the put-away walk is quick. [Suggested]
- **Two kinds of box** [Ben, 20 Dec]:
  1. **Single-product cases:** most boxes.
  2. **Put-away boxes:** mixed cases whose packs are moved into the single-product cases in the picking freezer.
  - Starting a box: single-product case by default, put-away box as the other choice. If a different product is labelled while a single-product case is open, the station warns and won't add it without a tap to confirm. [Suggested]
  - Moving packs from a put-away box into freezer cases: not recorded today, but wanted, so we always know which case each pack is in. [Ben, 20 Dec]
    - This happens in the freezer, away from the labeller, so it needs a handheld scanner or phone screen: scan the case, then scan each pack into it; the hub moves the pack from the put-away box to that case. In the first version, built last. [Ben, 20 Dec]
- Hardware: the station has a second printer for loop tickets. [Ben, 20 Dec]

## Rules: chilled and frozen

- Both chilled and frozen packs are labelled, depending on the product. [Ben, 20 Dec]
- The hub already holds this per pack: Storage (FR frozen / CH chilled, also inside the SKU), Shelf Life (days) and Storage Advice. So the station takes it from the hub; nobody chooses it at the scale. [Code: catalogue.ts]
- Chilled packs: "Use by" = packed date + shelf life. [Rule; Suggested for the sum]
- Frozen packs: "Frozen on" date and "Best before" date, plus "Do not refreeze once defrosted". [Rule: Annex III point 6 of 1169/2011; wording Suggested]
  - Frozen packs are labelled fresh and go into the blast freezer the same day, so "Frozen on" = the packing date. [Ben, 20 Dec]
  - Best before = packing date + the pack's shelf life in the hub. [Suggested]
- Labels for frozen packs need freezer-grade glue. [Suggested; test on our packs]
- **Health mark:** the cutting room is an approved establishment, so the oval identification mark (UK + approval number) goes on every label. [Ben, 20 Dec; Rule]
  - Beef labels also carry "Cut in: UK, [our approval number]" and "Slaughtered in: UK, [abattoir's plant number]" (the abattoir's number comes from the batch). [Rule: Regulation 1760/2000]
  - Our approval number is needed. [To ask]

## Scope

- **First version** [Ben, 20 Dec]: everything needed to switch Centric off at the station:
  1. Labelling, both ways of starting (batch first or product first), auto-print on stable weight.
  2. Boxes and pallets, with the Box button (open, edit, reprint loop tickets).
  3. Finding labels by scan: reprint, void, move, correct, re-weigh.
  4. Working offline, catching up with the hub afterwards.
  5. Labels written straight into the hub (Labels, Warehouse Boxes, Pallets, stock).
- **Later:** the put-away scanner in the picking freezer. [Ben, 20 Dec]
- **Before anything is built** [Suggested]:
  1. WOMAG's written answer that our software reading the approved indicator keeps the station legal for trade.
  2. How our software reads the Dini Argeo indicator (connection and message format) and drives the Honeywell PM45 (printer language). [Check with WOMAG]
  3. Whether our software runs on the OCM-PRO's own PC beside Centric, or on its own PC or tablet.

## Software today

- The OCM-PRO came with Centric. Ben's view: "it's rubbish". [Ben, 20 Dec]
- What is wrong with it, all confirmed by Ben [Ben, 20 Dec]:
  1. Too slow to label with: too many taps per pack, slow to print.
  2. Label designs are hard to make or change.
  3. It doesn't talk to the admin hub, so products and batches are typed in twice.
  4. The screens are confusing for staff.
  5. It's unreliable: crashes, freezes, printing errors.
  6. It costs too much for what it does.
  7. Its API doesn't cover everything we might want to do; our own system would be much more flexible. [Ben, 20 Dec]
     - Example from the hub's code: Centric refuses to add to a lot that already exists, so the hub has to resend the whole stock with REPLACE to change a manual lot's weight. [Code: scaleReplace.ts, CLAUDE.md]
- Labelling is done on the OCM-PRO with Centric today, every day, despite these problems. [Ben, 20 Dec]
  - So the new labeller replaces Centric on a working line: changeover must not stop packing (run both side by side until the new one is trusted). [Suggested]
- A run today, in Ben's words [Ben, 20 Dec]:
  1. A batch of product is brought out to the scale.
  2. Choose the batch it belongs to (or choose the product, then the batch).
  3. Select the product being labelled.
  4. Put a pack on the scale. As soon as the weight settles, the label prints.
  5. Lift the pack off, stick the label on, put the next pack on. Repeat.
  - Staff wear gloves. [Ben]
  - Main complaint: it takes too long to print. [Ben]
  - Time from weight settling to label out: about 1 to 2 seconds. [Ben, 20 Dec]
  - A local labeller with the design stored on the printer should get this to roughly half a second, saving about 1 second a pack. [Suggested; to be measured]
  - Lifting, peeling and sticking take longer than printing, so the bigger saving may come from the routine: put the next pack on, then stick the last label while it settles; and peel-and-present on the printer. [Suggested]
  - Staff already overlap the steps: the next pack goes on and settles while the last one is being labelled. So the time from settling to print directly sets the pace. [Ben, 20 Dec]
  - Weighing must not wait for printing. Once the weight is captured, the pack can be lifted straight away, while its label is still printing, and the next pack can go on and settle at the same time. [Ben, 20 Dec]
    - How: the weight is locked the moment the scale reports it steady; the label goes into a print queue; the scale is ready again as soon as the pack is lifted, whether or not the printer has finished. [Suggested]
    - The printer will not print the next label while one is still sitting in its mouth. [Ben, 20 Dec]
    - So the printer itself stops labels piling up. Our software sends each label to the printer as soon as the weight is locked, so it prints the instant the previous label is taken. Labels always print in the order packs were weighed, and the screen shows the last weight printed. [Suggested]
  - Benchmark: the previous Avery system was much faster than Centric. The new labeller must be at least as fast as the Avery was. [Ben, 20 Dec]
    - What made the Avery faster: the label came out almost the moment the weight settled. [Ben, 20 Dec]
    - Target for the new labeller: label out within about half a second of the weight settling (to be measured against a stopwatch on the OCM-PRO). [Suggested]
  - So Centric already works like Mode B (lock the product, auto-print on stable weight). The new labeller must do the same, but faster. [Suggested]
- So the new labeller must be: fast (fewest taps, quick print), easy to change label designs, fed from the admin hub, simple screens, reliable, and not carry a costly licence. [Suggested, from the list above]
- The station's trade approval may cover Centric as the program that works out and prints weight and price. Replacing it needs WOMAG's written answer on what keeps the approval. [Suggested; Check with WOMAG]

## Still to ask

1. The 4 or 5 pack-label designs: name each and what's different about it.
2. Our approval number (as printed in the oval mark).
3. What a loop ticket shows (photo), and whether a pallet gets a label.
4. Busiest day's pack count.
5. Smallest pack weight we label (anything under 100 g?), and the heaviest turkey.
