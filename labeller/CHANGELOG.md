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
