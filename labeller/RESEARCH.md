# Weigh-price labeller: research

Date: 20 December 2026. Status: research only. Nothing is planned or built yet.

Tags: [Rule] the law or official guidance says so. [Market] what bought-in systems do. [Suggested] Claude's idea, not agreed. [Check] not confirmed, needs checking before we rely on it.

---

## 1. The short version

1. A weigh-price labeller is simple in principle: read a steady weight, look up the product, work out the dates, price and codes, print a label, keep a record. The difficult parts are the law, avoiding double or wrong labels, and speed.
2. Both modes you asked for are standard on bought-in machines [Market]:
   - **Choose, then weigh:** tap the product, put it on the scale, it prints (or press Print).
   - **Lock the product, auto-print:** pick the product once; every pack prints as soon as the weight settles; the next print waits until the pack is lifted off.
3. **The biggest risk is legal, not technical.** A scale used to make up packs for sale must be approved and verified for trade. If our own software works out the weight or the price that goes on the label, that software can count as part of the weighing instrument. This must be settled with WOMAG and Trading Standards before we build (section 4).
4. **"Centric" is real and off the shelf**, but it is not just a label designer. It is a factory traceability and production system (goods-in to despatch) sold by Hub & Spoke, WOMAG's partner. Label designs inside it are made in BarTender or DevExpress. It would overlap heavily with the admin hub (section 6).
5. **A question about our own business that changes the design:** the Butcher Ben Box is sold at a fixed price per box, with every cut an equal-value choice. If packs never carry a price, we need a weight labeller, not a weigh-*price* labeller. Price only matters for anything sold by the kilo (for example Christmas turkeys, whole cockerels, wholesale). This needs answering first.

---

## 2. What the WOMAG kit is

- WOMAG Weighing Ltd is a Coventry scale company: supply, service and UKAS-accredited calibration. It partnered with Radwag in February 2025.
- Its weigh-price labeller is the **OCM-PRO** [Market, from WOMAG's product page]:
  - Stainless frame, Dini Argeo weighing indicator, industrial Windows touchscreen PC, Honeywell PM45 label printer, optional barcode scanner.
  - Platforms: 12 kg × 5 g, 30 kg × 10 g, 60 kg × 20 g, or dual range.
  - "UKCA/CE-M and Factory Trade Approved", with **alibi memory** (the approved indicator keeps its own tamper-proof record of every weighing).
  - Handles average weight, catch weight, best-before calculation (fresh or frozen), traceability and audit trail.
  - Label design: BarTender or DevExpress "when using Phoenix Centric Software".
- Smaller versions sold through Hub & Spoke: OCM-LITE and OCM-DEX (desktop).
- [Check] We need to know exactly which WOMAG unit you bought: just a scale, or the full OCM station with PC and printer? Which indicator model, and which ports (Ethernet, RS-232, USB)? This decides how our software talks to it.

---

## 3. What other weigh-price labellers look like

Main makers: Bizerba, Mettler Toledo, DIGI, Avery Berkel, Ishida, Espera, Marel, Dibal; plus PC-based systems such as WOMAG OCM, Radwag DWM and Tamtron.

Two families [Market]:

| Type | How it works | Typical speed |
|---|---|---|
| Manual station | Operator puts pack on scale, label prints, operator sticks it on | Depends on the person; roughly 15 to 40 packs a minute [Check: our own estimate] |
| Automatic in-line | Packs run on a conveyor, weighed moving, label applied by machine (e.g. Dibal LS-5000, Bizerba GLM) | Dozens to over 100 packs a minute; Radwag's DWM quotes 60 a minute |

Features almost all of them have [Market]:

1. **Product list (PLU file):** name, price per kg or fixed price, preset tare, shelf life, label layout, barcode, ingredients and allergens, min and max weight.
2. **Pricing types:** by weight, fixed price, by count.
3. **Print triggers:** on key press, or automatically when the weight is stable.
4. **Weight limits per product:** refuses to print if a pack is too light or too heavy.
5. **Dates:** pack date, use-by or best-before worked out from shelf life; "frozen on" for frozen lines.
6. **Batch or lot:** set once per run; printed on each label and kept in the record.
7. **Totals:** count and weight per product, batch and shift; case or "outer case" labels that total the packs in a box.
8. **Central product management:** products and label layouts sent from a PC or server to each scale.
9. **Label designer:** drag-and-drop layouts (Bizerba BRAIN2, BarTender, Radwag Label Editor and so on).
10. **Audit trail:** every label printed, reprints marked, voids kept.

---

## 4. The law (England, prepacked meat)

This is a guide to what applies, not legal advice. Our local Trading Standards service, ideally under a Primary Authority agreement, can give advice we are allowed to rely on.

### 4.1 The scale and the software

1. **Non-automatic Weighing Instruments Regulations 2016:** a scale used to work out a price from weight, or to make up packs, must be approved (UKCA or CE with the M mark) and verified. [Rule]
2. **Price-labelling instruments** (OIML R76 / EN 45501, the standard behind those regulations) must not print below the scale's minimum (Min, which is 20 divisions on a Class III scale, e.g. 100 g on a 5 g scale) and must only print a settled weight. [Rule] [Check exact clauses with WOMAG]
3. **Where custom software fits:** WELMEC guides 2.5 and 7.2 cover PCs and software connected to approved scales. In short: if the PC works out, changes or prints the legal weight or price, that part generally has to be covered by the approval or kept separate from it. [Rule, general reading; Check with WOMAG and Trading Standards]
4. **What this means for us [Suggested]:**
   - Let the approved indicator do the legal work: weighing, zero, tare, deciding when the weight is stable, and storing each weighing in alibi memory.
   - Our software only reads the weight the indicator has already decided on, never changes it, and stores the alibi record number with every label.
   - Ask WOMAG in writing whether a third-party app can drive the OCM in this way and keep the approval, or whether price calculation must stay inside their approved software.

### 4.2 Weight on the pack

1. **Net weight must be on every prepack of meat**, in grams or kilograms, excluding packaging. Preset tare for the bag or tray is needed for this. [Rule: Food Information Regulations 2014; Weights and Measures (Food) (Amendment) Regulations 2014]
2. **Minimum height of the weight figures:** up to 50 g: 2 mm; 50 to 200 g: 3 mm; 200 g to 1 kg: 4 mm; over 1 kg: 6 mm. Other required text: at least 1.2 mm x-height. [Rule]
3. **Two ways to pack:**
   - **Variable weight (catch weight):** each pack shows its own actual weight. Simple and honest; what weigh-price labellers are built for.
   - **Fixed weight (e.g. "500 g mince"):** packed under the **average system** (Weights and Measures (Packaged Goods) Regulations 2006). Three rules: the average must be at least 500 g; no more than 1 pack in 40 may be short by more than the tolerance; none may be short by more than twice the tolerance. Records of checks must be kept. [Rule]
   - Tolerances (TNE): 100 to 200 g: 4.5%; 200 to 300 g: 9 g; 300 to 500 g: 3%; 500 g to 1 kg: 15 g; 1 to 10 kg: 1.5%. [Rule]
   - [Suggested] For fixed-weight packs the station can act as a checkweigher: it refuses short packs, shows green/amber/red against the target, and produces the average-system records automatically from every weighing.

### 4.3 Price on the pack

1. If a variable-weight pack shows a price, the **price per kg** must be shown too. [Rule: Price Marking Order 2004]
2. Packs that go into a fixed-price box do not need a price on them; the price shown to customers is on the website. [Check against how Butcher Ben actually sells]

### 4.4 What a meat label must show

Every prepacked meat label [Rule: Food Information Regulations 2014 and retained Regulation 1169/2011]:

1. Name of the food (e.g. "Beef sirloin steak").
2. Net weight.
3. Use-by date (chilled) or best-before (frozen).
4. Storage instructions.
5. Business name and UK address.
6. Lot or batch code.
7. Health / identification mark (oval "UK AB123") if the meat comes from or is cut in an approved establishment. [Check: is the Butcher Ben cutting room approved, or registered under the retail exemption?]

**Frozen meat** (relevant because Butcher Ben ships frozen):

8. **"Frozen on" date** (day, month, year), as well as the best-before date. Where packs combine meat frozen on different days, the oldest date is used. [Rule: Annex III point 6 of 1169/2011; GOV.UK meat guidance]
9. "Do not refreeze once defrosted" is the usual wording. [Suggested]

**Origin and traceability by species:**

| Species | What the label needs [Rule] |
|---|---|
| Beef and veal | Reference code linking the meat to the animal or group; "Slaughtered in: UK, plant no."; "Cut in: UK, plant no."; Born in, Reared in, Slaughtered in (or "Origin: UK" if all three are the UK). Beef mince: "Prepared in", "Slaughtered in", origin. (Regulation 1760/2000; Beef and Veal Labelling Regulations 2010) |
| Pork, lamb, mutton, goat, poultry | "Reared in", "Slaughtered in", batch code. "Origin" only if born, reared and slaughtered in the same country. (Regulation 1337/2013) |

**Products with more than one ingredient** (sausages, burgers, marinated cuts):

10. Ingredients list, with allergens in bold (sausages often have gluten from rusk, sulphites, mustard, celery).
11. Meat content % (QUID).
12. Mince: "% fat less than" and "collagen/meat protein ratio less than". [Rule: Annex VI Part B]

### 4.5 Barcodes (only if needed)

1. Packs sold only online through our own boxes do not need a retail barcode.
2. If packs go to shops or wholesale: GS1 UK variable-measure barcodes (EAN-13 starting 20 to 29 for in-store use; GS1-128 or GS1 DataMatrix for supply chain, carrying GTIN, net weight (AI 3103), price (AI 3922), batch (AI 10), use-by (AI 17) and freeze date (AI 7006)). [Rule: GS1 standards]
3. [Suggested] More useful to us: a small QR or DataMatrix code holding a unique pack ID. Scanned at box packing, it ties each pack to the order, the batch and the farm, and keeps stock right. It could also link to the farm page, which matches the "every cut traceable to a named farm" promise.

---

## 5. How the logic works (for our own build)

### 5.1 Reading the scale

1. The indicator sends a weight reading many times a second, with a flag for stable or moving.
2. Use the indicator's own stable flag, not our own guess. [Rule, see 4.1]
3. Treat no reading for more than about 1 second as "scale offline": stop printing, show a clear warning.

### 5.2 Mode A: choose, then weigh

1. Operator taps the product (big buttons, gloves-friendly, favourites first).
2. Puts the pack on. Screen shows weight, and price if used.
3. Prints either when they press Print / a foot pedal, or automatically on first stable weight (setting per station).
4. Screen goes back to the product list, or stays on the same product (setting).

### 5.3 Mode B: lock product, auto-print (fastest)

1. Operator picks product and batch once, presses Start.
2. **Ready**: waits for a load.
3. **Settling**: weight above the product's minimum; waits for the stable flag.
4. **Check**: net weight inside min/max? If not, red screen, buzz, no label.
5. **Print**: label prints; record saved; green flash and beep.
6. **Wait for removal**: no further labels until the weight drops back near zero. This "return to zero" step is what stops double labels.
7. Back to step 2.

Options: stop after a set count (e.g. "24 packs for today's orders"); case label automatically every N packs.

### 5.4 Calculations

1. Net weight = what the approved indicator reports after preset tare. Stored in whole grams.
2. Price in pence = round(grams × price per kg in pence ÷ 1000), worked out in whole numbers, never floating-point, so a penny is never lost. [Suggested]
3. Use-by = pack date + shelf life days. Frozen: "frozen on" = freezing date, best-before = freezing date + months.
4. Nothing prints without a batch selected (traceability). [Suggested]

### 5.5 Records

Every label: pack ID, product, batch, net weight, tare, price, dates, station, operator, time, indicator alibi number, reprint flag. Reprints and voids are logged, never deleted.

### 5.6 Speed: where the seconds go

| Step | Typical time [Check: estimates, to be measured on our kit] |
|---|---|
| Pack placed and weight settles | 0.5 to 1.0 s |
| Label prints (60 mm label) | 0.2 to 0.5 s |
| Operator peels and sticks label | 1 to 2 s |

How to make it fast [Suggested]:

1. **Print locally.** The station talks straight to the printer on the local network. No internet round trip per label. Product list cached on the station; records sent to the admin hub in the background, so a broadband drop does not stop packing. (PrintNode, already connected for other printing, goes through the cloud, so it is slower for this job.)
2. **Store the label layout on the printer** and send only the changing fields (weight, date, batch). Each print is a tiny message.
3. **Peel-and-present printer mode:** the printer peels the label so it is ready to grab.
4. **Mode B for runs** of the same product; Mode A for mixed work.
5. **Later, if volume needs it:** a label applicator or an in-line automatic labeller.

---

## 6. "Centric": what it is

- **What we found:** WOMAG's OCM-PRO page lists label design as "BarTender, Dev Express (when using Phoenix Centric Software)". Hub & Spoke (FoodService Solutions, Birmingham), which resells WOMAG and Dibal labellers, lists "Centric ERP" in its software menu and describes it as modular SaaS for food manufacturers covering purchasing, inventory, production, traceability, yield and despatch. [Market]
- **So:** Centric is an off-the-shelf factory system, not a standalone label designer. Label designs are made in **BarTender** (a widely used commercial label designer) or DevExpress report designs inside it.
- **What can go on the labels:** anything Centric holds about a product or batch: name, weight, price, dates, batch, ingredients, allergens, barcodes, logos. That is normal for BarTender. [Market]
- **Not to be confused with** Centric Software (product-development software for big food and fashion brands), which is unrelated.
- **What we don't know yet** [Check]: price; whether it has an API to share products and records with the admin hub; whether WOMAG's approval covers Centric's price calculation; whether "Phoenix" is the maker or the version name.
- **Fit for us [Suggested]:** Centric would duplicate much of what the admin hub does or will do (products, batches, stock, despatch). Two systems holding the same product list is how labels end up wrong. If we buy anything, it should probably be the approved labelling part only, fed from the admin hub.

---

## 7. Three ways forward

| Option | What it means | For | Against |
|---|---|---|---|
| A. Buy WOMAG OCM-PRO with Centric | All off the shelf | Approved, supported, quickest to legal | Cost; second product list outside the hub; hub link depends on Centric |
| B. WOMAG station, fed by the hub | Keep WOMAG's approved labelling software; hub sends products and layouts, receives every label record | Legal question handled by WOMAG; one product list (the hub's) | Depends on WOMAG's software accepting imports; layouts may be designed in their tool |
| C. Our own labeller app in the hub | Our app reads the approved indicator and prints to the printer | Full control of both modes, screens and speed; one system | Must settle the legal question first; we own every bug |

[Suggested] Decide between B and C after WOMAG answers the approval question in writing. Either way, the admin hub stays the master for products, batches and farms.

---

## 8. Questions still open

1. Do packs need a price, or only a weight? What, if anything, is sold by the kilo?
2. Which WOMAG unit was bought, and what came with it (PC, printer, software, Centric)?
3. Fixed-weight packs ("500 g"), variable-weight packs, or both?
4. Is the cutting room an approved establishment (health mark) or retail-exempt?
5. How many packs a day, and the busiest hour?
6. Where does product data live today: the admin hub, Airtable, Shopify?
7. Chilled, frozen or both at labelling time? (Freezer-grade label adhesive is needed for frozen packs.)

---

## Sources

- [WOMAG OCM-PRO Weigh Price Labeller](https://www.womag.co.uk/products/womag-w-ocm-weigh-price-labeller)
- [Hub & Spoke: Industrial weigh price labellers](https://foodservices.solutions/weigh-price-labellers/)
- [Hub & Spoke: Traceability software](https://foodservices.solutions/traceability/)
- [Hub & Spoke: Mock recalls (mentions Centric modules)](https://foodservices.solutions/mock-recalls/)
- [Womag partners with Radwag](https://powderbulksolids.com/weighing-systems-scales/womag-partners-with-radwag)
- [Radwag DWM HPE labelling checkweigher](https://radwag.com/en/labelling-scales,4,107-110)
- [Bizerba GLM-Emaxx weigh price labellers](https://bizerba.com/gb/en/products/glm_emaxx_50_70)
- [Bizerba BRAIN2 Label Designer](https://www.bizerba.com/gb/en/products/brain2_label_designer)
- [Weights and Measures (Packaged Goods) Regulations 2006](https://www.legislation.gov.uk/uksi/2006/659/pdfs/uksi_20060659_en.pdf)
- [Business Companion: Packaged goods, average quantity](https://www.businesscompanion.info/en/quick-guides/weights-and-measures/packaged-goods-average-quantity)
- [Business Companion: Weighing and measuring meat](https://www.businesscompanion.info/en/quick-guides/weights-and-measures/weighing-and-measuring-meat)
- [GOV.UK: Food information, net quantity labelling](https://www.gov.uk/guidance/food-information-to-consumers)
- [GOV.UK: Meat products, sell them legally in England](https://www.gov.uk/guidance/meat-products-sell-them-legally-in-england)
- [Food Standards Scotland: Meat labelling guidance](https://foodstandards.gov.scot/publications-and-research/publications/meat-labelling-guidance)
- [Anglesey Trading Standards: Weighing equipment for legal use](https://anglesey.gov.wales/en/business/trading-standards/trading-standards-guidance/weights-and-measures/331433)
- [WELMEC Guide 2.5: PCs and peripherals connected to weighing instruments](https://www.welmec.org/welmec/documents/guides/2.5/2-5.pdf)
- [WELMEC Guide 7.2 (2026): Software](https://www.welmec.org/welmec/documents/guides/7.2/2026/WELMEC_Guide_7.2_2026__English_.pdf)
- [BFFF Primary Authority advice: date of freezing and lot coding](https://bfff.co.uk/wp-content/uploads/2025/01/CCC-860039-E-Date-of-freezing-and-lot-coding.pdf)

## Can the printer tell which roll is loaded? (21 Dec 2026)

- The Honeywell PM45 has a sensor that finds the gap (or black mark) between labels. Its "smart media calibration" detects the media type, the print method and the **label length** in one step when a roll is loaded. Source: Honeywell support article "Smart media calibration", sps-support.honeywell.com. [Rule: maker's own page]
- It does **not** sense the label width. Width is a setting on the printer. [From the PM45 and older Honeywell/Intermec manuals; Check on the real printer]
- Not yet confirmed: that our program can read the measured length back from the printer, and how many labels a calibration feeds. [Check with WOMAG, or try on the printer]
- What this means: the station can know the roll by its length without staff tapping anything, as long as no two of our roll sizes share a length. If two do, staff would have to say which one is loaded.

## Connecting the scale and printer (21 Dec 2026)

### The scale

- WOMAG lists the OCM-PRO's standard weighing unit as the **Dini Argeo DFWK Hygienx**, with alibi memory and Ethernet, and an 18 inch touchscreen. [Market: WOMAG product page] Not confirmed that ours is the same. [Check: plate photo]
- Dini Argeo's own page: RS232 connections are standard; Ethernet (ETHD) and alibi memory (ALMEM-1, up to 120,000 weighings) are optional boards. It describes ALMEM-1 as "for approved weight transmission to PC/PLC". [Market: diniargeo.com]
- From the DFW technical manual, version 5 (same family; the DFWK's own manual still to be checked) [Check]:
  - Every message starts with the state: `ST` steady, `US` unsteady, `OL` overload, `UL` underload.
  - Message settings: on request; 8 times a second; or automatically when steady.
  - `REXT` reads the net weight and the packaging weight. `TMAN` sets a packaging weight. `ZERO` zeroes.
  - `PID` stores the weighing in alibi memory and sends back the state, gross weight, packaging weight and a record number. It refuses to store an unsteady weight.
  - On an approved scale only some of the settings that decide how quickly the weight settles can be chosen.

### The printer

- PM45: up to 350 mm a second at 203 dpi, 300 mm a second at 300 dpi. Peel unit with label-taken sensor is an accessory. [Honeywell datasheet] The sensor makes the printer wait for a label to be removed before it prints the next. [PM45 user guide]
- Takes jobs straight over the network (port 9100 by default). Languages: Fingerprint, Direct Protocol, ZSim (Zebra's ZPL), DPL, IPL. [PM45 user guide]
- Not found: whether our program can read "label taken" and the measured label length back from the printer. The command manual was not reachable. [Check on the printer]

### Time from steady weight to print starting (worked out, not measured)

- Hearing that the weight is steady at 8 messages a second: 0 to 0.125 s.
- `PID` reply, about 52 characters: about 0.055 s at 9,600 baud, about 0.005 s at 115,200. Which speeds the DFWK allows: [Check]
- Our program: aim for under 0.01 s. The printer's own start-up time: [Check]
- The label then takes about 0.3 s per 100 mm to come out.

### What Centric is used for today [Live, read 21 Dec 2026]

- 7,421 labels: 7,402 "In stock", 19 "Used or despatched". So packs are almost never scanned out, and the hub's "In stock" count only goes up. Shopify takes sales off its own figure. [Code: inventoryAdjust.ts]
- 5,158 labels are in a box. None is on a pallet. No operator name is recorded on any label.
- Busiest day: 1,127 labels (2 Dec 2026).
- The hub already takes each label, change and deletion from Centric through one feed, with version numbers, so repeats and late messages do no harm. [Code: centricFeed.ts, centricLabels.ts]

Sources: [WOMAG OCM-PRO](https://www.womag.co.uk/products/womag-w-ocm-weigh-price-labeller), [Dini Argeo DFWK Hygienx](https://www.diniargeo.com/dini-product/dfwk-hygienx-new-multifunctional-weight-indicator-for-industrial-industries-with-high-hygiene-requirements), [DFW technical manual v5](https://www.vetek.com/Dynamics/Documents/543cef61-c61d-4fdb-b350-f7d6b7fdb100/Technical%20Manual%20DFW%20V5%20ENG.pdf), [PM45 datasheet](https://prod-edam.honeywell.com/content/dam/honeywell-edam/sps/ppr/es-mx/public/products/printers/industrial/pm45-pm45c/sps-ppr-pm45-pm45c-industrial-printer-datasheet-en.pdf), [PM45 user guide](https://www.posnet.com.pl/files/products_download/608/sps-ppr-pm45-65-en-ug.pdf)
