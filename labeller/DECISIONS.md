# Decisions: labeller

| Date | Decision or approval | Reason |
|---|---|---|
| 20 Dec 2026 | Research written (`RESEARCH.md`): weigh-price labellers, UK rules, WOMAG OCM-PRO, Centric | Ben asked for research before building |
| 20 Dec 2026 | Build our own labeller in the admin hub to replace Centric on the OCM-PRO | Ben: Centric is slow, hard to change, confusing, unreliable, costly, fiddly and too limited |
| 20 Dec 2026 | Brief approved, including all 12 suggestions in section 11 | Ben: "1" (yes, including all suggestions) |
| 20 Dec 2026 | Two answers recorded wrongly by another writer on this branch were corrected (put-away scanning is in the first version; put-away isn't recorded today) | Ben's answers in this conversation: "1 and 2", "3" |
| 20 Dec 2026 | Brief corrected: tap-to-print (pack on, tap product, label prints) added beside auto-print | Ben asked for both ways in his first message; the brief had left it out |
| 21 Dec 2026 | Brief sense-checked at Ben's request; 6 serious points, 8 gaps and 6 small corrections written to `QUESTIONS.md`. Brief not changed yet | Ben: "sense check the brief" |
| 21 Dec 2026 | Fact recorded: packaging weight is not taken off labels today | Ben: "3" |
| 21 Dec 2026 | Each pack gets a packaging weight in the hub; the station takes it off every weighing; no label without one | Ben: "1". The label must show the meat only |
| 21 Dec 2026 | Fixed-weight packs: an under-weight pack prints only if the run's average stays at or above the stated weight | Ben: "1". The law needs the average at or above the stated weight; nobody has to watch a number |
| 21 Dec 2026 | Eleven sense-check points agreed: original dates kept on corrected labels; Trading Standards asked as well as WOMAG; speed target reworded; station makes label numbers; test setting; station program plus hub pages; build with a pretend scale first; wording fixes; screens say "Box"; at most one label waiting; Max weight is a warning | Ben: "yes" to all eleven |
| 21 Dec 2026 | Picking the size by weight is in the first version, built straight after the basic labelling screen; one open box per size | Ben: "1". Removes a tap on every change of size |
| 21 Dec 2026 | Labelling run screen uses layout B: product buttons on the left, weight and box on the right | Ben: "1" (layout B, from `RUN-SCREEN-NOTE.md`) |
| 21 Dec 2026 | Seven screens drawn (`MOCKUPS.md`). Not signed off yet. Nothing is built until Ben says yes to each screen | Ben: "draw the designs", then "1" (the screens) |
| 21 Dec 2026 | Products on the run screen sit in tabs by group, with a "This run" tab first holding only the products already labelled in this run | Ben: "We will want a bit more organisation on the scale", then "1" |
| 21 Dec 2026 | Correction: the hub's scale group is a number with no name, so it cannot name the tabs by itself. Where group names come from is open (`RUN-SCREEN-NOTE.md`) | Checked in the hub's code after telling Ben the groups could come from the scale group |
| 21 Dec 2026 | Live hub data read (read-only) and written up in `HUB-DATA.md`. The design follows the hub's shape: a button on the scale is a hub Product, the size is its Variant | Ben: "its important to note the way the data is structured in the live admin hub" |
| 21 Dec 2026 | Every product button on the run screen shows how many packs have been labelled from the batch in use, with their total weight. A product with none shows "None yet" | Ben: "could it have the number labelled of each product in each batch" |
| 21 Dec 2026 | The count follows the hub's "Counts In Batch" link on each label, so labels printed under a batch number that was later wrapped into another batch count in the right place. Voided labels are left out [Suggested] | Hub code (`batches.ts`, `batchWrap.ts`): the hub already totals packs per batch this way, but not per product |
| 21 Dec 2026 | Drawings redrawn with real hub product names, limits and number formats (Beef Mince 400g, minimum 388 g, maximum 480 g, Box 162, seven-digit label numbers) | Follows `HUB-DATA.md` |
| 21 Dec 2026 | Run screen gets a search bar and a Sort button above the product groups. Sort offers A to Z, Most used and Most in this batch [Suggested list]. Searching brings up large letter keys in place of the box card, so the weight stays in view [Suggested] | Ben: "A sort by function would be good also and a search bar". Read as "a sort-by function"; to confirm |
| 21 Dec 2026 | Start a run offers "Start labelling by" Batch, Species or Product | Ben: "a dropdown button that says organise by and it goes start labelling by, product, species or batch" |
| 21 Dec 2026 | Drawn as three buttons, not a dropdown [Suggested, waiting for Ben's yes] | Three choices fit on screen; a dropdown is two taps with gloves and hides the choices |
| 21 Dec 2026 | "Species" on the start screen is the hub's Class list: its Species group first (Beef, Pork, Chicken, Lamb, Turkey and so on), then its Made meat group (Sausages, Cured and smoked, Ready meals and sous vide, Burgers, Prepared, Fats, Pies). Grocery classes are left out. Classes with no open batch are hidden [Suggested] | Hub Classes table has a Group on every class [Live] |
| 21 Dec 2026 | A group with more than eight products shows seven and a "Next page" button in the eighth place | Beef steaks has 14 products in the hub [Live]; replaces the Next and Back suggestion |
| 21 Dec 2026 | Run-screen drawings now use a real batch (BEE-26-0003-01, Old Hall Farm) and its real pack counts per product | Read from the live hub, read-only |
| 21 Dec 2026 | The Print switch's second setting is called "Manual", not "Tap product" | Ben: "instead of tap product can we call it manual" |
| 21 Dec 2026 | Product buttons sit in A to Z order unless Sort is changed | Ben: "A to z is good" |
| 21 Dec 2026 | On Start a run, sub-batches are grouped under their batch: tap a batch to see its sub-batches, then tap one. A batch with one sub-batch is chosen in one tap [Suggested]. Sub-batches with no batch above them sit in one group at the foot of the list, "Not under a batch" [Suggested, waiting for yes] | Ben: "can we also group subbatches by batches". Hub has 5 batches with one sub-batch each and 72 sub-batches with no batch [Live] |
| 21 Dec 2026 | The run screen names the sub-batch being labelled and the batch it belongs to ("Sub-batch of BEE-26-0003") [Suggested] | Follows from grouping sub-batches under batches |
| 21 Dec 2026 | The count on each product button is for the sub-batch being labelled, not the whole batch | Ben answered "A" to the three choices; read as the first choice (sub-batch, as drawn). To be corrected if he meant otherwise |
| 21 Dec 2026 | Products are sorted into a few broad groups, one tab each, and the group is set once per product in the hub | Ben chose 1 of: broad groups set in the hub, tabs by primal (20 for beef), or no tabs |
| 21 Dec 2026 | A first pass of the groups for all 206 product names is in SCALE-GROUPS.md, for Ben to correct. Nothing in it is agreed [Suggested] | Offered with choice 1; names read from the live hub |
| 21 Dec 2026 | A class with eight or fewer products shows no tabs [Suggested, waiting for yes] | All its buttons fit on one page: Venison 8, Burgers 6, Wild game 6, Turkey 4, Pies 2, Goose 1 |
