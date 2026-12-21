# How the live admin hub holds its data

Read on 21 December 2026 from the live hub (database `admin-hub-core`, read-only queries) and the hub's code at commit `be69d7c`. Nothing was changed. Figures are counts on that day.

Tags: [Live] seen in the live data. [Code] seen in the hub's code. [Check] needs Ben's answer.

## 1. The shape

Products → Variants (packs) → Unit Lines → Units → Boxes (subscription boxes). [Code]

| Record | Live count | What it is |
|---|---|---|
| Products | 208 | The thing as named on the website, for example "Beef Ribeye Steak". Holds no weight. |
| Variants (packs) | 243 | One labelled pack: one size, one storage, one channel. Holds the Item SKU, weights, scale limits, PLU, label format, shelf life. This is what a label is for. |
| Units, Unit Lines | 150 units | What a subscriber orders: a recipe of packs. Not used by the labeller. |
| Classes | 27 | BEE, LAM, POR, CHI and so on (group "Species", batches from kill sheets), plus made-meat classes SAU, BUR, CUR, PRE, RDY, PIE (batches from production). |
| Master batches, Sub-batches | 5, 77 | A label links to a sub-batch. |
| Labels | 7,373 | One per printed pack label, pulled in from Centric. First 30 Oct 2026. |
| Warehouse Boxes | 154 | Box number is a plain running number (160, 161). Status "In use" or "Empty". |
| Pallets | 0 | The table exists; no pallet has been recorded and no label is on a pallet. |

## 2. Facts that change the labeller design

1. **A product button on the scale is a hub Product; the size is its Variant.** 191 products have one variant, 17 have two to seven (Christmas Turkey 4 to 10 kg, gammon joints, Beef Wing Rib Roast 2, 2.5 and 3 kg, Beef Topside Joint 1 and 1.5 kg, Lamb's Kidneys 100 and 150 g, Pigs Liver 250 and 400 g). Picking the size by weight is therefore "tap the Product, the scale picks the Variant". [Live]
2. **The size ranges in the hub do not join up.** Each variant's range is its own minimum to its own +20%. Topside 1 kg is 985 to 1,200 g and 1.5 kg is 1,477 to 1,800 g, so a 1.3 kg joint fits neither. Wing Rib 2.5 kg (to 3,000 g) and 3 kg (from 2,955 g) overlap. Boneless Leg of Pork has 1.44 kg and 1.45 kg variants that cannot be told apart by weight. The rule in the brief ("a pack that fits no size is refused") would refuse good joints. [Live]
3. **Beef Ribeye Steak has one variant today (190 g).** There is no 380 g sharing steak in the hub yet. Beef Mince has one variant (400 g). [Live]
4. **Every pack is fixed weight.** No Item SKU uses 00000 (variable weight) and all 243 are marked "Weighed". The mock-ups showed "Variable weight" products; the live hub has none. [Live]
5. **The Class link on Products is empty on all 208.** The class is carried by the first three letters of the Item SKU and by the pack's trace scheme number. "Products of the same class as the batch" has to be worked out from the SKU, or the Class link has to be filled. The Product "Species" field holds "Pack" on 193 of 208 and is no use. [Live]
6. **Grouping that exists today: Primal.** 192 of 243 packs have a Primal, written "Species - Primal" (for example "Beef - Rib", "Beef - Rump", "Beef - Mince Trim", "Pork - Leg"). Beef has 20 primals, pork 13, chicken 10, lamb 9. 51 packs have none (whole birds, game, turkey, and second sizes of joints). Made products sit under the primal they are made from (Lasagne and Burgers under "Beef - Mince Trim"). [Live]
7. **Scale Group ID is empty on all 243 packs.** [Live]
8. **Label format:** 8 on 117 packs, 10 on 29, 9 on 2, empty on 95. [Live]
9. **Storage and channel:** frozen retail (FR-R) 217, chilled retail (CH-R) 24, not set 2. The chilled packs are the Christmas birds. [Live]
10. **Everything is Draft.** All 208 products and all 243 packs have status Draft; none is Locked. The labeller cannot use "Locked" as its test for a pack that is ready. [Live]
11. **Label number.** Today it is Centric's serial number, seven digits (3277462 to 3304488), and the pack story link uses it (`…/packstory?label=3304479`). The station's own numbers should carry on above Centric's last number so no two labels share a number. [Live]
12. **Batch codes on labels are mixed.** 7,022 labels carry text codes ("BEE-26-0001-01", "UnsmokedStreakyBacon"), 239 carry "NOBATCH", 112 carry numbers. Every label links to a sub-batch record all the same. Of 77 sub-batches, 53 are type "Manual" and many are named after a product ("BeefBourguignon"); 19 are from kill sheets ("POR-26-0005-001"). The batch "part" field is not used. [Live]
13. **Not recorded today:** who printed the label (operator empty on all), the frozen-on date (empty on all), and the pallet. 5,158 of 7,373 labels are in a box. [Live]
14. **How busy a day is.** Busiest day 1,127 labels (2 Dec, chicken, 3 products). Beef days: 964 labels across 20 products, 803 across 24, 580 across 9. So a beef day uses 20 or more products; a chicken day uses 3 to 5. [Live]
15. **Which batch a label counts in.** Each label has two batch links: the batch number printed on it, and "Counts In Batch", which follows a number that has been wrapped into another batch. The hub already totals packs per batch ("Packs" on each sub-batch and master batch) but has no count per product within a batch. The count on the scale's product buttons should use "Counts In Batch". [Code: `batches.ts`, `batchWrap.ts`]
16. **Classes carry a Group.** The Classes table has 27 classes, each in a group: Species (Beef, Pork, Chicken, Lamb, Mutton, Turkey, Goose, Venison, Wild game, plus Duck reserved and an "ALL Classes" row), Made meat (Sausages, Burgers, Cured and smoked, Prepared, Ready meals and sous vide, Pies, Fats, Stocks and broths, Meat boxes) and Grocery (not labelled on the scale). GAM is Wild game. Every batch links to a class. This is what "start labelling by species" uses. [Live]
17. **74 batches are open.** Beef 10, Pork 5, Chicken 2, Lamb 2, Turkey 1, Sausages 16, Cured and smoked 13, Ready meals and sous vide 9, Burgers 5, Prepared 5, Fats 3, Pies 1, no class 2. Batches are not being closed when finished, so the list on the scale will keep growing unless they are. [Live]
18. **Beef has 37 packs across 34 products**, 14 of them steaks. Labels per product since 30 Oct 2026: Beef Mince 400g 1,036, Diced Beef 430g 627, Beef Sirloin Steak 210g 168, Beef Stir Fry Strips 230g 144; 14 beef products have never been labelled. [Live]
19. **Batches and sub-batches.** The hub has 5 batches (master batches): BEE-26-0001 (Cannerheugh, killed 13 Oct 2026), BEE-26-0002 (Castle Bolton Farms, 12 Oct), BEE-26-0003 (Old Hall Farm, 23 Oct), CHI-26-0004 (Fosse Meadows, 16 Nov) and POR-26-0005 (BEARY, 10 Dec). Each has exactly one sub-batch today (BEE-26-0001-01, BEE-26-0002-01, BEE-26-0003-01, CHI-26-0004-01, POR-26-0005-001), so no batch has yet been split. The other 72 sub-batches have no batch above them: 53 hand-made ("Manual"), 14 from kill sheets, 2 "Production" and 3 with no type. Of those 72, 69 are open: Sausages 16, Cured and smoked 13, Ready meals and sous vide 9, Beef 7, Burgers 5, Prepared 5, Pork 4, Fats 3, Lamb 2, Chicken 1, Pies 1, Turkey 1, no class 2. Labels from BEE-26-0003-01 were packed 24 to 30 Nov 2026. (Read 21 Dec 2026.) [Live]
20. **Which batches are in use.** 18 sub-batches have had labels packed since 15 Dec 2026; the rest of the 77 have not. The busiest in the last week: UnsmokedBackBacon (437 labels, last 15 Dec), NOBATCH (256, 18 to 21 Dec), PorkChipolatas (99), SmokedStreakyBacon (65), 0000771707 Pork from Gaythorne Hall (64), PorkBreakfastBurgers (62). CHI-26-0004-01 was last labelled 20 Dec. The three beef batches were last labelled 30 Nov (BEE-26-0001-01, BEE-26-0003-01) and 9 Dec (BEE-26-0002-01). (Read 21 Dec 2026.) [Live]
21. **Hand-made batches are one per product, not one per day's make.** The 53 hand-made sub-batches are named after a product (LeekChiveSausages, PorkChipolatas, SmokedBackBacon and so on) and were all created on 9 Dec 2026. Every pack of that product gets the same code whatever day it was made. [Live]
22. **"No batch" is already in the hub.** A sub-batch coded "NOBATCH" (created 18 Dec 2026) has 256 labels packed between 18 and 21 Dec. "BEE-NOBATCH" and "POR-NOBATCH" were made the same day and have no labels. [Live]
23. **What has been labelled "NOBATCH".** Of the 256 labels: Unsmoked Streaky Bacon 255g 92, Unsmoked Bacon Lardons 250g 52, Prune, Bacon and Onion Stuffing 500g 23, Christmas turkeys and turkey cuts 32, gammon joints 15, cockerels and chickens 10, lamb 7, Cumberland Sausages 3, beef 3 (Beef Wing Rib Roast 2kg and 3kg, Beef Sous Vide Lean Roast 575g), and 19 with no pack recorded. (Read 21 Dec 2026.) [Live]
24. **Class codes.** Species: BEE, POR, CHI, LAM, MUT, TUR, GOO, VEN, GAM, with DUC reserved. Made meat: SAU, BUR, CUR, PRE, RDY, PIE, FAT, STK, BOX. The "No batch" code uses these. [Live]

## 3. Things found that need Ben's eye [Check]

1. **Stated weight and packed weight disagree on some packs.** Streaky bacon is 255 g in the hub; all 165 labels weighed 200 to 225 g. Chicken wings are 575 g in the hub; 152 labels averaged 417 g. Breakfast sausages are 490 g; 15 labels averaged 409 g. In all, 491 labels are under the pack's minimum and 412 are under its lowest floor (these weights still include the packaging). Either the hub's weights are not what is packed, or these packs went out short. The new labeller would refuse them, so the hub's weights must be right before it is switched on.
2. **Odd weights on labels:** 5 g, 10 g, 10,000 g and 2,000 g on a 185 g steak. These look like test weighings or wrong products that still printed and still count as stock.
3. **A chilled Christmas turkey labelled 21 Dec 2026 has best before 20 Jun 2028.** The 6 kg chilled turkey variant has no shelf life set in the hub, so the date came from Centric. Check what date a chilled bird should carry (a use-by date, most likely).
4. **Label Weight reads "approx. 1 kg".** Check where this wording is printed. On a pack label the weight should be a plain figure.
5. **Boneless Leg of Pork 1.44 kg and 1.45 kg** look like one pack entered twice.
6. Batch 0000771706 is classed Lamb, but its breed is "oxford sandy and black" (a pig) and its farm is Gaythorne Hall, the same as pork batch 0000771707 killed the same day. It has 12 labels. Probably pork entered as lamb. (Found 21 Dec 2026.)
7. 346 labels carry the scale SKU `SAU-PIGBL-00000-FR-R`, a variable-weight code, although no live pack has a 00000 SKU. (Found 21 Dec 2026.)
8. 14 kill-sheet sub-batches (Beef 7, Pork 3, Lamb 2, Chicken 1, no class 1) have no batch above them, so they cannot be grouped under a batch on the labeller until they are linked in the hub. The 53 hand-made sub-batches (sausages, bacon, ready meals and so on) have none either. Should they have one? (Found 21 Dec 2026.)
9. Two products are entered twice: "Beef Short Rib" and "Chicken Drumsticks". The second record of each holds a larger pack (Beef Short Rib 1.2kg, Chicken Drumsticks 480g) with no Item SKU and no weight, and no labels. So the hub has 208 product records but 206 product names. (Found 21 Dec 2026.)
10. 256 packs were labelled "NOBATCH" in four days (18 to 21 Dec 2026). Which products and species were they, and can they be traced back to a kill or a make if one had to be recalled? A recall of a "NOBATCH" pack means recalling everything with that code. (Found 21 Dec 2026.)
11. Hand-made batches carry one code per product for ever (fact 21). A problem with one day's sausages could not be told apart from any other day's. Should made products get a new batch per make day? (Found 21 Dec 2026.)
12. Two fresh beef joints (Beef Wing Rib Roast 2kg on 20 Dec, 3kg on 21 Dec) were labelled "NOBATCH". Beef must carry a code that links it to its animals. Can these two be traced and relabelled? (Found 21 Dec 2026.)
13. 19 "NOBATCH" labels have no pack recorded against them. (Found 21 Dec 2026.)

