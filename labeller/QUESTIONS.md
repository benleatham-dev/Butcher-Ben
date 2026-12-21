# Open questions: labeller

From the sense check of `BRIEF.md` on 21 December 2026.

**Answered by Ben on 21 December 2026 and written into the brief:** A1, A3, A4, A5, A6, B1, B2, B3, B4, B7, B8, C1, C2, C3 (screens say "Box"), C4.

**Still open:**

1. A2: photo of the scale's rating plate, then Trading Standards on whether its step suits the fixed-weight packs.
2. B5: put-away device, signal in the picking freezer, scanning the QR code on a phone. Asked when put-away is designed.
3. B6: is there a scanner at the station that reads QR codes? Do staff cards exist?
4. C5 and C6: noted, no change asked for.
5. New, 21 Dec: Ben asked whether the scale can pick the size by weight (a 190 g ribeye or a 380 g sharing steak). Answered 21 Dec: in the first version, built straight after the basic labelling screen. To check when it is designed: whether the 190 g and 380 g steaks are one hub product or two.
6. New, 21 Dec: **fresh or frozen control** [Ben asked for it]. Agreed 21 Dec: "fresh" means sold chilled, with "Use by" and "Keep refrigerated" [Ben]. Agreed 21 Dec: a fresh product is its own chilled pack in the hub, with its own SKU and shelf life [Ben]. Not yet agreed: which products can be fresh; where the chilled shelf life in days comes from (the hub holds none for the 199 active packs: HUB-DATA fact 25); whether a fresh pack gets its own SKU so fresh and frozen stock stay apart; Agreed 21 Dec: the station assumes Frozen and Fresh is hard to switch on [Ben]; the exact steps are to be confirmed in the intent note. A plain switch that only changes the wording is not enough: the dates, the storage line and the SKU all change with it. [Suggested]
7. New, 21 Dec: **label format control** [Ben asked for it]. Agreed 21 Dec: the printer detects the roll, the product decides the design, staff choose nothing [Ben]. Not yet known: whether the station can read the measured label length back from the PM45 [Check]; the roll sizes in mm; what the 50 active packs with no format should use (HUB-DATA fact 26). Answered 21 Dec: formats 8, 9 and 10 are three designs on one size of label [Ben], so the roll check follows the size, not the format number. Every pack label is the main size; other sizes are only box labels and loop tickets on the second printer [Ben], so the hub needs no label size field for now. Built in the prototype 21 Dec.
8. Answered 21 Dec: **a pack with no shelf life in the hub gets no label** [Ben]. Still needed from Ben: the shelf lives, starting with Delmonico Steak 190g. The station refuses the pack ("No label. This product has no shelf life set in the hub"), because the date cannot be worked out. 50 active frozen packs and all 24 chilled bird packs are in this state. These must be filled in on the hub before go-live.

The tables below are the sense check as first written.

Tags: [Code] read from the admin hub (commit be69d7c). [Rule] law or official guidance. [Suggested] Claude's idea. [Check] to confirm by looking or asking.

## A. Could make labels wrong, or stop the project

| # | Point | Why it matters | Who can answer |
|---|---|---|---|
| A1 | **Packaging weight (tare) is missing from the brief.** The hub holds no packaging weight for any pack. [Code: scales.ts] | The label must show the weight of the meat only. If the bag, tray and pad are weighed too, every label overstates the weight. [Rule] | **Answered 21 Dec: nothing is taken off today.** **Fix agreed 21 Dec: a packaging weight per pack, set in the hub, taken off automatically.** |
| A2 | **A 5 g scale step is too coarse for most fixed-weight packs**, if the platform is 12 kg × 5 g. Trading Standards' general rule: the scale should measure to one fifth of the pack's legal tolerance. [Rule: Business Companion, "Packaged goods: average quantity"] | 210 g pack needs 1 g steps; 400 g, 500 g and 1 kg packs need 2 g; 5 g steps only suit fixed-weight packs from about 1.7 kg. Variable-weight packs are not affected (legal minimum 100 g). This is true on Centric today as well. | Rating plate photo (it may be a dual-range scale); then Trading Standards |
| A3 | **Nothing checks the average.** The brief blocks packs under Min, but a run of 500 g packs all at 490 g would print. [Rule: average must be at least the stated weight] | Suggested: the run screen shows the running average and warns when it drops below the stated weight. Or set Min to the stated weight (the hub already has this setting), which gives away a little meat but needs no averaging. [Code: scales.ts `ScaleMin`] | **Answered 21 Dec: hold the average.** An under-weight pack prints only if the run's average stays at or above the stated weight. |
| A4 | **Dates on a corrected or re-weighed label.** The brief doesn't say. | The new label must keep the original packing, use-by and frozen-on dates. Using the day of the correction would extend the shelf life. [Rule; Suggested] | Ben to confirm |
| A5 | **WOMAG doesn't decide what is legal.** Trading Standards does, and WOMAG sells Centric through its partner. | Ask both: WOMAG for the technical facts and the approval certificate; North Yorkshire Trading Standards for the ruling on our software and on A2. [Suggested] | Ben (Claude can draft both emails) |
| A6 | **The half-second target was set without knowing the label length.** | A printer feeds roughly 150 to 300 mm a second, so a 100 mm label takes 0.3 to 0.6 seconds to come out whatever the software does. Suggested rewording: "printing starts within 0.2 seconds of the steady weight, and the label is out at least as fast as the old Avery". [Suggested; printer speed Check] | Label sizes from Ben |

### A1, after Ben's answer

- Every variable-weight label overstates the weight by the weight of its packaging. Fixed-weight packs may or may not be short; the records can't show it, because Min is checked against meat plus packaging. [Rule]
- The hub's label weights, and any yields or stock weights worked out from them, include packaging too. [Code: centricLabels.ts `actual_weight_g`]
- Suggested fix in the labeller: a packaging weight in grams for each pack in the hub; the station takes it off every weighing; Min, Max and the label use the meat weight; gross, packaging and net are all recorded; no label for a pack with no packaging weight set. Where packaging varies, use the heaviest. Packaging weights round up to the scale's step. [Suggested; Rule]
- Suggested now, on Centric: zero the scale with the empty packaging on it before each run, or set a packaging weight per product if Centric has one. [Suggested; how: Check with WOMAG]

## B. Gaps to fill

| # | Point | Suggested answer |
|---|---|---|
| B1 | Who makes label IDs? Centric makes them today (a number). [Code: centricLabels.ts] Offline working means the station must make its own. | Station-made IDs in a new format that can't clash with Centric's numbers; old pack story links keep working. |
| B2 | Test labels would count as stock and change Shopify stock. Sign-off item 6 ("shows in stock") clashes with testing on dummy packs. | A test setting: labels marked Test, never counted as stock, never sent to Shopify. |
| B3 | "Part of the admin hub" is half right. The hub runs on Cloudflare; a web page can't read a scale or drive printers with the internet down. | Two parts: a small program on the station PC, and pages in the hub. Decide who looks after the PC. |
| B4 | A third pack put on while one label is waiting and one is in the printer's mouth. | At most one label waiting. The third pack isn't weighed; screen says "Take the label". |
| B5 | Put-away: which device, is there signal in the picking freezer, and a phone camera opens the pack story website when it scans the QR. | Ask when put-away is designed (it is built last). |
| B6 | Is there a scanner at the station that reads QR codes? Do staff cards exist? | Ben |
| B7 | Brief says nothing is built before WOMAG answers; the plan says pages 1 to 6 can be built and tried with a pretend scale first. | Follow the plan; only the real scale and printer link waits. |
| B8 | Max weight is a hard stop. Overweight packs are legal; they only give meat away. | Max becomes a warning with a tap to confirm; Min stays a hard stop. |

## C. Small corrections

1. "Same species" should be "same class": products link to batches by class in the hub, and SAU (sausages) and CUR (cured) are not species. [Code]
2. "Oval health mark" should be "identification mark" (the health mark is the stamp on carcasses). [Rule]
3. The brief says "box" where the agreed words list says "Case" (a warehouse container with a loop ticket); "Box" is the wholesale delivery box. The hub's own record is called "Warehouse Boxes". One word needs choosing.
4. Section 9's first-version list leaves out tap-to-print.
5. "Who printed it" means who was signed in. With a shared station that is a guide, not proof.
6. "Frozen on" assumes every pack is frozen the day it is labelled. If the blast freezer is full, the label is wrong.
