# Labeller: what has been built

Newest first. Each entry says what was built, how it was checked and what differs from the signed-off drawings.

## 21 Dec 2026: change to slice 1 after Ben's answer

1. **A hand-made batch offers only its own product.** [Ben] PorkChipolatas now shows one button, Pork Chipolata Sausages 400g, and bacon cannot be found from it. The link is a first pass by name, 43 of 52 batches matched (`BATCH-PRODUCTS.md`) [Assumed]. A hand-made batch with no match shows its whole class and its batch bar says "No product link yet, so all are shown".
2. **Fault fixed: long product names spilled out of their buttons** (for example "Smoked York Gammon Joint 920g", "Calabrian Style Fennel and Chilli Sausages 440g"). A long name now steps down in size until it fits. Found while checking the change above; it was in the first version of slice 1.
3. The batch bar says "Hand-made batch" above a hand-made batch's code.

Checked: 43 logic checks pass (4 new, for which products a batch offers). Driven in a browser again: every product button of every batch in production fits; a linked batch, an unlinked batch and a kill batch each offer the right products; no errors.

## 21 Dec 2026: prototype slice 1

**What it is.** A working copy of the station screen in a browser, private to Ben: https://claude.ai/artifact/8bPJeoq84qFs59WpMtMg7y
Choose a batch in production, label packs with a pretend scale, end the run. Screens 1a, 2, 3 and 5.
Files are in `labeller/prototype/`.

**What it does not do.** It does not write to the hub, print, or talk to the real scale. Not built yet: starting by species or product, older batches, "No batch", boxes and pallets, find a label, sign in, picking the size by weight, bulk trim.

**Data.** A copy of the hub read on 21 Dec 2026 (`data.json`: 197 active packs, 77 open sub-batches, 25 of them in production). Rebuild it with `tools/make-data.py`.

**How it is put together.**
1. `rules.js`: the weighing and printing rules, with no screen code. Checked by `tools/test-rules.js` (19 checks).
2. `machine.js`: what happens on each tap, pack and label. Checked by `tools/test-machine.js` (20 checks).
3. `app.js`, `app.css`, `index.html`: the screen, using the Butcher Ben Internal UI components (`ds/`).

**How it was checked.**
1. 39 logic checks pass (`node tools/test-rules.js`, `node tools/test-machine.js`), including every active pack in the hub copy.
2. Driven in a browser: start screen (all 5 pages), a batch with a sub-batch, pork, beef (paging), burgers (no tabs), sausages, a turkey batch with no products; Automatic and Manual; good, light, under minimum and over maximum packs; a label left in the printer; search by on-screen keys and by keyboard; sort; end run; reload mid-run; four window sizes. No errors in the browser.
3. The page as created was opened in the real viewer: it loads with no errors.

**Differences from the signed-off drawings, and why.**
1. Top bar says "Pretend printer" and "Prototype: nothing is sent to the hub" in place of the printer and "Online. Last sent" pills. Saying it is online would be untrue. [Suggested]
2. A grey "Pretend scale and printer" strip sits under the station screen. It is not part of the labeller. [Agreed in the intent note]
3. Controls outside this slice are greyed out: Species, Product, Older batches, No batch, batch search and sort, Boxes, Finish and print, Pallet, Find a label.
4. Two states that were not drawn. A light pack that is allowed prints with an amber card ("Under the stated weight, and the average holds"). A pack over the maximum shows amber with a "Print this label" button. Both follow the brief's rules. [Suggested look]
5. A third pack put on while one label is in the printer and one is waiting shows "Not weighed" in words, not a weight. [Suggested]
6. A row for a sub-batch with no batch above it has no arrow, and is chosen in one tap. 23 of the 25 batches in production are like this (HUB-DATA, needs Ben's eye 16).
7. The old catch-all batches NOBATCH, BEE-NOBATCH and POR-NOBATCH are left off the list. The agreed "No batch" button replaces them. [Suggested]
8. Each pack size is its own button (Beef Rump Steak 200g). Picking the size by weight is a later slice.
9. A batch offers the products of its own class. A hand-made batch (PorkChipolatas) offers every sausage, because the hub has no link from a hand-made batch to its product. [Assumed]
10. The last page of a product group says "First page" on its paging button. [Suggested]
11. A product whose hub weights do not add up shows "Weights need correcting" on its button and is refused. [Suggested]
12. "Change batch" asks "End this run?" first, the same as "End run". [Suggested]

**Assumed figures, to be replaced by real ones.**
1. Packaging is 10 g for every pack (the hub holds no packaging weights). [Assumed]
2. The scale reads in 5 g steps and cannot weigh under 100 g. [Assumed, until the rating plate is seen]
3. Label numbers look like S1-000001. [Suggested]
4. The signed-in name is made up (Sam Hartley). Sign in is a later page.

## 21 Dec 2026: Frozen/Fresh control and the roll check (change to slice 1's labelling screen)

Asked for by Ben ("we also need a toggle for different label formats (ie sizes in the printer) and also for fresh vs frozen product"). Four questions answered, intent note approved the same day.

**What was built.**
1. Every run starts on **Frozen**. The batch strip shows "Labelling as FROZEN" with a Change button.
2. Change opens a box, "Label this run as Fresh?". The main button is "Keep Frozen"; the other is "Switch to Fresh". Going back to Frozen asks in the same way.
3. On Fresh the control turns solid amber. Products with a chilled pack come first and can be tapped; the rest are greyed out and say "No fresh pack". Each fresh label counts against the chilled pack and its own SKU.
4. If no product in the batch has a chilled pack, Change is greyed out.
5. The weight card shows FROZEN or FRESH and the date the label will carry: "Best before" or "Use by".
6. The top bar shows the roll the printer says is loaded. A product that needs another roll says so on its button. Weighing it prints nothing: "No label. Load the format 10 roll." After the roll is changed nothing prints by itself; the pack is put on again or its product tapped again.
7. The pretend printer has a "Roll loaded" picker (format 8, 9, 10). The label list shows sold as, date on the label, SKU and format.

**How it was checked.**
1. 67 logic checks pass (33 rules, 34 run logic), 28 of them new.
2. Driven in a browser with no errors: beef with the wrong roll, changing the roll, a frozen label; the confirm box both ways; Fresh on beef, chicken, sausages and turkey; a pork batch with no fresh pack; reload keeps the setting and the roll; the next run starts on Frozen.
3. Layout checked on nine batches, every product group and page, Frozen and Fresh, each roll and each kind of pack, up to a 10 kg turkey: nothing overlaps, overflows or is cut off, and the batch strip keeps its height.
4. The slice 1 browser checks were run again and still pass. The page as updated was opened in the real viewer: it loads with no errors.

**Differences from the intent note, and why.**
1. A pack with no shelf life in the hub is refused, fresh or frozen. The note did not cover it. The label's date cannot be worked out without it. [Agreed by Ben, 21 Dec 2026]
2. Going back from Fresh to Frozen also takes a confirm. The note only described the switch to Fresh. [Suggested]
3. The Christmas birds' chilled packs are switched on in the prototype's copy as agreed, but they have no shelf life in the hub, so they are refused. Fresh can be tried in full on the three made-up fresh packs.
4. On Fresh, the products that can be labelled are listed first and the first product group that has one opens. [Suggested]
5. The batch details (farm, breed, kill date) wrap onto a second line where the strip is full, and the hint beside Automatic/Manual is narrower. Without this the new control cut them off. [Suggested]
6. The weight card's date line reads from the day of labelling plus the hub's shelf life: 550 days gives 23 Jun 2028 for a pack labelled 21 Dec 2026.

**Pretend, to be replaced by real things.** [Assumed, agreed in the intent note]
1. The roll is set by hand on the pretend printer; the real printer is to detect it.
2. Rolls were named "format 8", "format 9", "format 10" after the hub's numbers. Changed later the same day: see the next entry.
3. A pack with no format in the hub is treated as format 8.
4. Beef Ribeye Steak 190g, Beef Mince 400g and Pork Chipolata Sausages 400g have a made-up fresh pack with a 7-day shelf life.

## 21 Dec 2026: the roll check follows the label size, not the format number

Ben answered that the hub's formats 8, 9 and 10 are three designs all on the same size of label. The entry above treated each format number as its own roll, which stopped beef for a roll change that is not needed.

**What changed.**
1. A product prints whenever the roll loaded is the right size. Formats 8, 9 and 10 all print on the main roll, so mince (format 9), steaks and diced beef (format 10) and everything else (format 8) print one after the other.
2. The top bar reads "Roll: main size". The wrong-roll stop reads "No label. Load the main roll." and the product button reads "Needs the main roll".
3. The pretend printer's roll picker is now "Main size" or "A different size". "A different size" is a stand-in, there to show the stop. [Assumed]
4. The label list's last column is headed "Label design" and still shows the format number.
5. A browser that still holds the earlier version's saved state opens on the main roll.

**How it was checked.**
1. 71 logic checks pass (35 rules, 36 run logic), 4 more than before. The roll checks were rewritten for sizes: all three formats share the main roll, every pack in the hub copy prints on it, a roll of another size prints nothing, a roll the station does not know is ignored, and mince then diced beef print with no roll change.
2. Driven in a browser with no errors: mince then diced beef on the main roll; a different size loaded, the stop shown, the main roll loaded again, nothing printed until the pack went back on; Fresh still prints "Use by".
3. The layout check over nine batches was run again on both rolls: nothing overlaps, overflows or is cut off. The slice 1 browser checks still pass. The updated page was opened in the real viewer: it loads with no errors.

**Answered afterwards.** Every pack label is the main size, so the check is a safety net only. No change to the prototype was needed. [Ben]

**Still not known.**
1. The label sizes in mm, and whether the station can read the loaded roll's length back from the printer. [Check with WOMAG]

## 21 Dec 2026: slice 2, the other ways to start a run

Intent note approved by Ben the same day. Screens 1a to 1e.

**What was built.**
1. **Older batches:** the 49 open batches not in production, newest first, in pages. Starting one moves it to "In production".
2. **Species:** pick a species, then one of its batches. Batches in production show first, older ones one tap away.
3. **Product:** pick a product (most used first, or A to Z), then a batch it can come from. The run opens with that product chosen.
4. **No batch:** pick what is being labelled and the station makes the code from the class and the date (POR-211226). The same code is used all day.
5. **Search** on batches and on products, with the large letter keys and a row of numbers. **Sort** by last labelled or newest.
6. Packs containing beef are greyed out on a "No batch" run ("Beef needs a batch"). A product with no open batch says so and offers "No batch", unless it contains beef.

**How it was checked.**
1. 100 logic checks pass (35 rules, 49 run logic, 16 lists), 29 of them new.
2. Driven in a browser with no errors: every way of starting, search by number, farm and product, starting an older batch, Venison Mince and Venison Burgers printed with "No batch", Beef Burgers and Beef Rendang refused, reload in the middle of a "No batch" run, and state saved by the earlier version.
3. Layout checked on every page of every list, each species, all 18 product pages and all 12 "No batch" groups: nothing overlaps, overflows or is cut off. The labelling screen's checks were run again and still pass. The page opens in the real viewer with no errors.

**Differences from the intent note and drawings, and why.**
1. 13 packs containing beef are left out of "No batch", not 12: Chilli Con Carne was added. [Assumed]
2. Search on batches covers both lists at once and marks each result "In production" or "Older", so staff need not know which list a batch is on. [Suggested]
3. The search keys have a row of numbers, because batch numbers need them. [Suggested]
4. The batches beside a species or product are in two lists, "In production" and "Older", with a count on each. The drawing had one list and an "Older batches" button. [Suggested]
5. A "No batch" code is listed only on its own day, so yesterday's code cannot be used by mistake. A code that was never printed is dropped. [Suggested]
6. The heading "No batch chosen yet" now reads "Choose a batch", because it could be mistaken for the "No batch" button. [Suggested]

**Not covered.**
1. A "No batch" run left open past midnight keeps the code of the day it was started.
2. Marking a batch "in production" by hand: the hub has no such tick yet.
3. The origin wording a "No batch" label must carry for pork, lamb and poultry. [Rule; Check]
