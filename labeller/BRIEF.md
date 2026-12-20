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
- Platform: 30 kg × 10 g. [Ben, 20 Dec]
  - Weights go up in 10 g steps, and the smallest weight it can legally label (Min) is 20 steps = 200 g. [Rule: OIML R76, Class III]
  - Packs under 200 g cannot be labelled with their weight from this scale. [Rule]
  - For fixed-weight packs of 200 to 300 g the legal tolerance is 9 g, which is finer than the scale's 10 g step, so short packs may not be caught reliably. [Suggested; Check with WOMAG and Trading Standards]
  - [Check] Is it a dual-range model (rating plate showing e.g. Max 15/30 kg, e = 5/10 g)? If so, the lower range weighs in 5 g steps and Min is 100 g.

## Still to ask

1. What software came with the OCM-PRO (Centric, WOMAG's own, none).
2. Smallest pack weight we label (anything under 200 g?).
3. Is the cutting room an approved establishment (health mark) or retail-exempt.
4. Packs a day and the busiest hour.
5. Where product data lives today.
6. Chilled, frozen or both at labelling time.
7. How lines sold by the kilo are charged online (estimate then adjust, or weighed before payment).
