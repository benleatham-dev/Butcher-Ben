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
