# Brief: weigh-price labeller

Status: questions in progress. Research in `RESEARCH.md`.

Tags: [Ben] Ben said so. [Rule] the law or design system says so. [Suggested] Claude's idea, not agreed. [Assumed] gap filled to keep going.

## Outputs: what packs show

- Two kinds of pack, both labelled from the same station [Ben, 20 Dec]:
  1. **Variable-weight packs** (most cuts for the Box): label shows the actual net weight, no price, because packs go into fixed-price boxes.
  2. **Fixed-weight packs** (e.g. "500 g mince"): label shows the stated weight, no price.
- **Lines sold by the kilo** (e.g. turkeys, whole cockerels): label shows weight, price per kg and the price to pay. [Ben]
  - Price per kg must be shown whenever a variable-weight pack carries a price. [Rule: Price Marking Order 2004]
- Fixed-weight packs come under the average system: average at least the stated weight, no more than 1 in 40 short by more than the tolerance, none short by more than twice it, and records kept. [Rule: Packaged Goods Regulations 2006]
  - The station checks each fixed-weight pack against its target, refuses packs that are too short, and keeps the average-system records from every weighing. [Suggested]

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

## Software today

- The OCM-PRO came with Centric. Ben's view: "it's rubbish". [Ben, 20 Dec]
- What is wrong with it, all confirmed by Ben [Ben, 20 Dec]:
  1. Too slow to label with: too many taps per pack, slow to print.
  2. Label designs are hard to make or change.
  3. It doesn't talk to the admin hub, so products and batches are typed in twice.
  4. The screens are confusing for staff.
  5. It's unreliable: crashes, freezes, printing errors.
  6. It costs too much for what it does.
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

1. Busiest day's pack count.
2. Smallest pack weight we label (anything under 100 g?), and the heaviest turkey.
3. Is the cutting room an approved establishment (health mark) or retail-exempt.
4. Where product data lives today.
5. Chilled, frozen or both at labelling time.
6. How lines sold by the kilo are charged online (estimate then adjust, or weighed before payment).
