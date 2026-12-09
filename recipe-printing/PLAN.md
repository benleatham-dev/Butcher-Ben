# Plan: recipe sheets, Christmas version

Built from the brief Ben approved on 9 Dec 2026. Status: approved by Ben on 9 Dec 2026, with the research step in section 7 added.

Tags: [Ben] Ben said so. [Rule] the Butcher Ben Internal UI design system says so. [Suggested] builder's idea, not yet agreed.

## 1. Pages

1. **Recipe review**, template T10 Record review. [Rule: T10 is for going through records one by one to check them]
   1. Left: recipes, newest first, with saved views "Waiting" (Draft), "Approved" and "Binned". Opens on "Waiting". [Suggested]
   2. Right: the card exactly as it prints, the product it belongs to, who or what wrote it and when.
   3. Actions top right: Approve (green), Edit, Bin. Edit opens the recipe's words beside the card and redraws it as you type; it will not save a card that does not fit. [Ben: approve on a review page] [Suggested: how Edit works]
   4. Statuses: Draft (neutral) and Approved (green), as in the design system's words list, plus Binned (grey). A binned recipe is kept, never printed, and shown to the writer so it does not write the same dish again. [Rule: words-and-statuses] [Suggested: Binned]
   5. A "Write recipes" button: choose products and how many recipes each. [Suggested]

That is the only page in the Christmas version. A recipe library page (each cut, how many recipes, which are running low) and a print log page wait until after Christmas; the morning email covers both until then. [Suggested]

## 2. Tools

1. **Recipe store in Shopify.** A metaobject type "Recipe" with the card fields (title, line under the title, the four boxes, ingredients, steps, serve with, tip), its product, status, who wrote it and who approved it. Each cut's product has a metafield listing its recipes. Each customer has a metafield recording which recipes they were sent, on which order and date. [Ben: stored on the product] [Suggested: field list]
2. **Recipe writer.** The worker sends the recipe prompt, the product and the titles of that product's existing recipes (so it writes a different dish) to Claude. Which model is settled by a side-by-side test on real products, judged by Ben for quality against the measured cost (see section 7). It checks the reply against the card rules and the fit check. If it fails, it sends the problems back and tries again, twice at most. A recipe that passes is saved as Draft. [Ben: cheap, AI in the worker] [Suggested: two retries]
3. **Card drawn once, at approval.** When a recipe is approved, the worker draws its card as a one-page PDF and keeps it. At print time it puts two finished cards together into one double-sided sheet. Drawing nothing at scan time keeps printing quick and does not depend on Cloudflare's browser while packing. [Suggested]
4. **Recipe picker.** For an order: take the cuts in it (not the packs), keep those with an approved recipe the customer has not had, pick the two they have had fewest recipes for, tie to the pricier cut, and for each take the approved recipe they have not had. Gap rules as in the brief. [Ben]
5. **Print on first scan.** iPacky's first-scan webhook arrives; the worker replies at once, picks two recipes, joins the two cards, sends the sheet to the one printer through PrintNode, and records the recipes against the customer. A second scan of the same order prints nothing. [Ben]
6. **Morning email.** On days when drafts are waiting, or a print failed, or a customer got a repeat: one email with the counts and a link to the review page. [Ben: daily email] [Suggested: failures and repeats in the same email]

## 3. Main journeys

1. **First library.** I count the cuts in Christmas week orders → Write recipes for those cuts, three each → drafts appear on the review page → Ben approves or bins each one → each approved card is drawn and kept.
2. **Packing.** Packer scans the first item → sheet prints at the one printer within seconds → packer puts it in the box → the customer's record shows the two recipes.
3. **After Christmas, a cut runs out.** The picker finds a customer has had every recipe for a cut → prints the one they had longest ago → asks the writer for a new draft → it appears in the morning email → Ben approves it.

## 4. Build order, smallest useful slice first

1. Recipe store in Shopify, with the six sample cards saved as Approved. Needs the Shopify token.
2. Recipe writer and the review page. Write the first library; Ben approves it. Needs the Anthropic key.
3. Picker and print on first scan, tried on real orders with prints going to the test printer only. Needs the iPacky webhook secret.
4. Morning email. Needs the email address.
5. Go live, about 19 December.

Each slice stops for Ben's sign-off before the next. The review page gets a mock-up before it is built.

## 5. Left out of the Christmas version

1. Writing a new recipe automatically when a cut runs out (after Christmas). [Ben]
2. One printer per station. [Ben]
3. Recipes for cuts not in Christmas week orders. [Ben]
4. Recipe library page and print log page. [Suggested]
5. The evening job that prepares sheets the night before. Not needed now that cards are drawn at approval and only joined at scan time. [Suggested: this changes the brief's section 5, point 3]

## 6. Risks and open questions

1. Time: 10 days, and slices 1 to 3 each wait on a key from Ben.
2. The printer must be by the packing benches with its computer on. Not yet confirmed.
3. Orders without a customer account (guest checkout) have no history to check; they get any two approved recipes.
4. A weaker model means more recipes binned and more of Ben's time. The side-by-side test in section 7 settles the balance.
5. Cooking times still depend on facts not yet given: steak thickness, thighs and pork belly slices per pack.
6. How the morning email is sent: Cloudflare can email addresses on Butcher Ben's own domain without another service. To check once the address is known.

## 7. Quality against cost

Ben: "I really do want the recipes to be good... we do want them to be affordable... a combination of really good prompts, filters and also just a good model." Each recipe is written once and printed for many customers.

1. **Free filters in code, before Ben sees anything:** the card rules, the fit check, whole-pack quantities, no banned sales words, no dish already on that product (or binned). A recipe that fails goes back to the writer with the reasons. [Suggested]
2. **A second read:** Sonnet 5.5 checks the timings against our pack weights and the food safety rules, and flags anything doubtful on the review page for Ben. About 1p a recipe. [Suggested]
3. **The writer is Sonnet 5.5 at least, possibly Opus 5.5.** Haiku is ruled out as the writer: bland recipes would hurt the brand. [Ben, 9 Dec 2026] Sonnet or Opus is settled by a side-by-side test: the same six products written by both, shown to Ben without saying which is which, with the measured cost of each. [Suggested]
4. **Every recipe starts from proven recipes.** Before writing, the writer searches the web for well-tested recipes for that cut and dish from reputable published sources, and works from what they agree on: ratios, cooking times and temperatures, classic pairings. It then writes its own recipe in Ben's words for our pack sizes. It never copies another writer's wording or a distinctive recipe. The links it used are saved on the recipe and shown on the review page, so Ben can check where the timings came from; they are not printed on the card. [Ben: "based upon some well trodden formulas... look at other examples... on published platforms and take inspiration"] [Suggested: how]
5. **Preferred sources** are a short list Ben can change, for example BBC Good Food, Delia Online, the Guardian's "How to cook the perfect..." series, Serious Eats, Great British Chefs (for more interesting flavour combinations). Other sites are allowed but weighed less. [Ben, 9 Dec 2026: list agreed]
6. **Cost with research:** each web search costs 1 cent, and the pages read add to the input. With about five searches a recipe, the estimate rises to about 10p a recipe on Sonnet 5.5 and 15p on Opus 5.5, or roughly £9 to £14 for a 90-recipe library. To be measured in the side-by-side test. [Checked: Anthropic pricing page, web search $10 per 1,000 searches]
7. **The first library is written through the Batch API**, which costs half and can take up to a day, as it is not urgent. [Suggested]

## 8. When a recipe may be written

Ben: generate recipes "only when we absolutely need them rather than just generating them willy nilly", and "recipes cannot be generated for the same product unless the previous one has been approved". [Ben, 9 Dec 2026]

1. **The only automatic trigger:** a packed order could not be given two recipes the customer has not had, so the sheet had to use a repeat. A new draft is asked for only for the cut that caused the repeat. Nothing else writes a recipe on its own: no schedule, no topping up, no writing ahead. [Ben] [Suggested: "only when a repeat was printed"]
2. **One waiting draft per cut.** If a cut already has a draft waiting for Ben, nothing more is written for it until that draft is approved or binned. [Ben]
3. **Writing by hand** (the first library, or a cut Ben wants more for) is started by a person on the review page. It may write up to 3 drafts for a cut at the same time, to be approved together. Automatic drafts keep to rule 2. [Ben, 9 Dec 2026: "up to 3 at the same time is probably acceptable"]
4. **Hard stops in the worker, as well as Anthropic's limit:** [Suggested]
   1. at most 3 attempts per draft, then it gives up and says why;
   2. at most 10 drafts a day across the whole store;
   3. the worker adds up what each draft cost and stops writing for the month at a set amount, below Anthropic's monthly limit, so the worker stops before Anthropic has to.
5. **Every draft records why it was written** (which order and customer caused it, or who asked), what it cost, and the month's total. The morning email shows the month's spend against the limit. [Suggested]
6. **Anthropic monthly spend limit: £200.** [Ben, 9 Dec 2026] The worker's own monthly stop sits below it at £150, so the worker stops before Anthropic has to. [Suggested]
