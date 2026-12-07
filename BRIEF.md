# Brief: Meta ads subscription landing page

Status: approved by Ben, 6 December 2026. Suggestions marked [Suggested] in sections 1 to 7 were accepted with the brief.

Tags: [Ben] Ben said so. [Site] taken from butcherben.co.uk or Shopify. [Suggested] Claude's idea, not agreed. [Assumed] gap filled to keep going.

## 1. Purpose

- Ads for the Butcher Ben Box subscription on Meta currently send people to `/pages/build-your-box`. Too many leave at step 1 or 2 of the builder. [Ben]
- The new page should explain the box to cold traffic before asking them to make choices, then hand them into the builder. [Suggested]
- How we'll know it works: split Meta subscription ad traffic 50/50 between the new page and the builder. Main measure: the share of visitors who reach the box size step. First subscription orders are tracked too and used to confirm the winner once there are enough of them. [Ben]
  - Changed from "cost per first order" because social traffic to the builder was 122 sessions with 0 orders in the last 30 days, too few to compare on orders. [Ben, 6 Dec]
  - Needs: two ad sets (or Meta's A/B test tool) differing only in destination URL; UTM tags on both; an event fired when the size step is reached. [Suggested]
- The ads lead on value against butchers (price per portion, beating premium butchers). The page's top section must repeat that promise. [Ben]
  - A comparative price claim needs evidence we can show and stand behind (ASA/CAP code: comparisons must be verifiable and like for like). [Suggested]

- Ben has an existing price comparison against butchers/competitors. To be shared and checked before it goes on the page. [Ben]

## 2. Audience and devices

- Main audience: busy families (households of 3+), wanting convenience and a well-stocked freezer. [Ben]
- All four box sizes shown equally, with no single box recommended. [Ben]
  - The value comparison will need per-portion figures for each size, or a "from" figure for the best-value size. Decide once the comparison is shared. [Suggested]
- Social traffic, last 30 days: mobile 81%, tablet 10%, desktop 9%. Design for phones first. [Site: Shopify analytics]
- Social landing pages, last 30 days: whole cockerel 289, Christmas turkey 157, homepage 149, build-your-box 122 (0 orders, 44% bounce). [Site: Shopify analytics]

- No Christmas content or links on the page. It has one job: start a box. [Ben]

## 3. Journey into the builder

- "Build my box" sends people to the builder at step 1, the free meat choice, exactly as the current builder works. The free meat step stays first. [Ben]
- The landing page shows all four box sizes and prices for information only. Every button goes to the free meat step, and the size is chosen in the builder. No builder changes. [Ben]

## 4. How it's built

- A new page template in the current Shopify theme, using the theme's fonts, colours and basket, on a new page (address to be agreed, e.g. `/pages/family-meat-box`). [Ben]
- Stripped-back header: logo only, no menu and no Christmas links. Footer kept for delivery, contact and legal links. [Ben]
- Meta pixel, Recharge and Shopify analytics work as on the rest of the site. [Suggested]
- The new template only affects the new page, which stays hidden from the menu and search until Ben approves it. Nothing on the existing site changes. [Suggested]

## 5. Content

- Top section repeats the ads' promise: value against butchers, backed by the price comparison. [Ben]
- Main trust proof: the farm (Telfit Farm photos, native breeds, every cut traced to a named farm) plus the satisfaction guarantee shown prominently. Trustpilot 4.6 shown, but small. [Ben]
- Guarantee terms: any cut a customer isn't happy with is refunded or replaced in their next box, with no box returns needed. [Ben]
- Under every "Build my box" button: "No commitment. Skip, pause or cancel any time before cut-off." Plus an FAQ explaining how cancelling works. [Ben]
  - Customers can skip, pause and cancel online themselves, in their account. [Ben]

## 6. Scope and timing

- Live for ad traffic before Christmas, as soon as it's approved. [Ben]
  - Christmas shopping will distort the A/B test, so read early results with care, and keep the test running into January before deciding. [Suggested]
- First version: one landing page, one template, no builder changes. [Ben]
- Not in the first version: separate versions for different ad angles, any change to the builder, Christmas content. [Suggested]

## 7. Testing and sign-off

- Ben approves the mock-up, then the built page on its hidden address, on his own phone, before any ad traffic goes to it. [Suggested]
- Checks before going live: every button reaches the free meat step; Meta pixel fires on page view and button tap; UTM tags carry through to orders; works on iPhone and Android in Safari, Chrome and the Facebook/Instagram in-app browser. [Suggested]

## The offer as it stands [Site]

- Butcher Ben Box, regular order every 2 to 8 weeks, via Recharge.
- Sizes: Small £99 (4 choices), Medium £139, Large £175, Extra Large £205 (10 choices).
- 150+ cuts, every choice equal value, change selection each box.
- Free meat for life in every box: beef mince, chicken thighs or Cumberland sausages.
- Free standard delivery, frozen in insulated wool packaging, no need to be in.
- Skip, pause or cancel any time before cut-off. 100% satisfaction guarantee.
- Regenerative farms, native breeds, every cut traceable to a named farm (Telfit Farm, Yorkshire Dales).
- Trustpilot 4.6 from 23 reviews.

## Open points (needed before the mock-up is final)

1. The price comparison: Ben to share it so it can be checked as like for like, dated and fair on delivery costs.
2. Copy or screenshots of the 2 or 3 best subscription ads, or re-sign in to the Meta Ads connector, so the top section matches them.
3. Page address, e.g. `/pages/family-meat-box`.
4. Site banner says first boxes arrive Thursday 10 December: confirm the delivery date the page should promise for new orders placed in December.

## Change 1 (7 Dec 2026): two audiences, pain points tested in the ads

- Two ad sets: A. supermarket shoppers moving up; B. butcher shoppers wanting better value. [Ben]
- Pain points are tested as 3 hooks per ad set, in the ads; each ad set sends to its own landing page. [Ben]
- Busy families are an overlay on both, not a third group. [Ben]
- Budget: £50+ a day in total. [Ben]
- Supermarket page leads on provenance and quality, not price: the only supermarket comparison is Waitrose Organic, and mainstream premium ranges are likely cheaper per kg. [Suggested]
- Butcher page leads on price per kg, backed by the comparison table. [Suggested]

## Change 2 (7 Dec 2026): pare back the box builder, one screen at a time

- The builder shows too much information; pare it back screen by screen, starting at Review. [Ben]
- This reverses "no builder changes" in section 6. The 50/50 landing page test uses the builder as its baseline, so builder changes should not go live part-way through that test without deciding the order on purpose. [Suggested]
- Screen 1 of 5, Review (mock-up: `mockups/builder-review-before-after.png`), not yet signed off: [Suggested]
  - Size and frequency become one "Change size or how often" link back to step 2.
  - The sold-out and rather-not-have questions collapse to one line with "Change"; defaults unchanged (similar items, happy with anything). [Suggested]
  - "Change" opens a panel that slides up from the bottom with both questions and a Done button (mock-up: `mockups/builder-review-sold-out-panel.png`). [Ben, 7 Dec]
  - In the panel, "I'm happy with anything" is no longer its own card: leaving all the meats off means the same. [Suggested]
  - Freezer space comes off Review until the drawer figures are confirmed.
  - Cuts listed once; "Order summary" becomes "What you pay".
  - Subscription notice stays in full above the button; "You'll pick your delivery date next" goes under the button.
  - Edit my box and Gift a box are not touched.
  - Panel question: "If one of your cuts sells out. You can pick the swap yourself. If you'd rather not, what should we do?" The three options keep their names, because the automation reads them. [Ben, 7 Dec]
  - Not in this work: letting this choice decide the whole of every box ("Surprise me" = Ben picks the box). It needs its own brief because it changes the automation. [Ben, 7 Dec]
- Review and the basket become one page, "Check and pay", for new box customers (mock-up: `mockups/builder-check-and-pay.png`), not yet signed off: [Ben, 7 Dec]
  - The first delivery date is chosen on this page and is the only required choice; the button goes straight to checkout. [Ben]
  - The soonest four dates are shown as buttons, with "See more dates" for the calendar. [Suggested]
  - Freezer space is one line under the cuts. [Ben] It still uses the unconfirmed figures (25 litre drawer, 12 kg per drawer). [Assumed]
  - Delivery instructions are a link that opens a text box. [Suggested]
  - The basket page stays for Christmas orders, gift boxes and gift cards. [Suggested]
- "Check and pay" is the basket page itself, not a builder step; the builder drops to four steps and the header basket icon opens the same page. [Ben, 7 Dec]
- The questions sit on a slider (mock-up: `mockups/builder-review-slider.png`), not yet signed off: [Ben, 7 Dec]
  - Three cards: first delivery date, if a cut sells out, anything you'd rather not have. Picking a date moves on by itself; Back and Next under each card. [Ben]
  - This replaces the slide-up panel agreed earlier the same day. [Ben]
  - When the last card is done, the cards fold into a three-line summary with "Change" on each line, and a Checkout bar sticks to the bottom of the screen. [Ben]
  - The bar shows today's price and "then every N weeks £X, until you cancel" beside the button, so the subscription terms are always next to it. [Suggested]
  - Only the date has no default; questions 2 and 3 start on "Similar items" and "happy with anything". [Suggested]
  - The question box is the same height on all three cards, so Back and Next never move. [Ben, 7 Dec]
  - The freezer line reads "Fills around X freezer drawer(s)", for example "Fills around 1½ freezer drawers"; the litres figure is dropped from the line. [Ben, 7 Dec; dropping litres is Suggested]
  - Cut rows are compact: two to a row, small photo, no farm line; the free meat keeps a full-width row. [Ben, 7 Dec]
  - Sold-out question reworded: "We keep your box the same wherever possible. If a cut does sell out, we'll fill the gap and email you what's gone in, so you can change it before you're charged." [Ben's intent, wording Suggested]
  - Its options are shown as "Ask me first", "Something similar", "Surprise me". The values saved on the box stay "Keep my box the same", "Similar items", "Surprise me", because the automation and the account page read them. [Suggested]
  - Not changed: the automation. It already fills a sold-out gap when the customer does not pick (falls back to something similar within 4 days of the charge) and sends the swap email. A box is not held for approval. [Site: worker.js, klaviyo-flows.html]
  - Change, later on 7 Dec: the "ask me first / keep my box the same" option is removed for new boxes. Two options remain: "Something similar" (default) and "Surprise me". [Ben]
  - The card says: "We keep your box the same wherever possible. Before every delivery we'll email you what's in your box, so you can check it and change anything. If a cut has sold out, what should we put in?" [Ben's intent, wording Suggested]
  - To check before build: that the upcoming-box email (sent by Recharge 3 days before the charge) lists the cuts in the box. If it does not, the wording or the email must change. [Assumed]
  - Existing boxes saved as "Keep my box the same" keep working; the automation is not changed. Whether the account page still offers that option is undecided. [Suggested]
- The page is called "Review", not "Check and pay": payment happens at checkout, which comes after it. Read "Check and pay" above as "Review". [Ben, 7 Dec]
- Question 2 is now "What should we do for your next box?" with three options: Keep the same items (as much as possible), Send something similar, Surprise me. This replaces the two-option version above. Question box is 484 px on all three cards. To check: today the automation only acts on these choices when a cut sells out. [Ben, 7 Dec]
- Question 2 heading is "What should we suggest for your next box?" (was "do"). [Ben, 7 Dec]

### Review screen: signed off as a mock-up (7 Dec 2026)
Ben signed off the Review (basket) mock-up, `mockups/builder-review-slider.png`, subject to two open points:
- Freezer figures (25 litre drawer, about 12 kg) still to be confirmed by Ben. [Assumed]
- Account page: whether it shows the same three next-box options with the same wording. [To check]

Build work this screen depends on (not built, not live):
1. A suggested box each cycle. For "Send something similar" and "Surprise me", a new set of cuts has to be chosen for every box, by Ben or by an automatic rule. Today the box repeats and only sold-out cuts are swapped. [Ben agreed, 7 Dec]
2. An email before every delivery that lists the cuts in the suggested box and lets the customer change them before the charge. [Ben agreed, 7 Dec]

### Review screen: desktop layout (7 Dec 2026, proposal, not yet agreed)
Ben: the phone design is good but it does not work on desktop. Proposed desktop layout, `mockups/builder-review-desktop.png`: [Suggested]
- The question box moves to the top of the left column, so the first question is on the first screen. Box contents sit below it, three cuts to a row.
- Price and Checkout sit in the right column and stay in view while scrolling. Checkout is directly under the price, with the subscription wording below it.
- The three next-box options sit side by side. Question box is 352 px on all three questions.
- No bar across the bottom on desktop; the right column does that job.
- All three questions use one option button: white box with a dark outline, bold label, optional small line underneath, and a dark fill when chosen. This replaces the date buttons, the radio cards and the small chips. Phone: dates and meats two to a row, next-box options one to a row; question box 435 px. Desktop: dates four to a row, the other two three to a row; question box 318 px. [Ben, 7 Dec]
- Option style changed to match the site's own box-size cards: paper background, thin soft outline, serif label, small round tick on the right. Chosen = cream background, dark outline, filled tick. No solid black fill. Phone question box 460 px, desktop 318 px. [Ben, 7 Dec]

### Review screen: built on a branch (7 Dec 2026)
- Built in the theme repo on branch `ben/review-as-basket` (pushed, not merged, not on any preview theme yet, not live). Picture of the built screen: `mockups/built-review.png`.
- Checkout on Review goes straight to Shopify checkout; the basket page stays for Christmas, gifts and direct visits. [Ben]
- Morning delivery is offered as a "Delivery time" choice in the summary once a weekday date is picked. [Assumed, Ben did not answer]
- The account's edit screen is unchanged. [Assumed, Ben did not answer]
- Saved answers and property names are unchanged, as the theme repo's new builder rules (7 Dec) require; only the words the customer reads changed.
- Before live: preview theme, a real test subscription, Ben's OK, then squash-merge.

### Step 2, "Choose your plan": agreed and built (7 Dec 2026)

Built on theme branch `ben/review-as-basket` (pull request #45, draft). Not live. As built, the Next button is 636 px down on desktop, after 14 px of extra space was added above the heading at Ben's request; a small laptop shows about 650 px, so 14 px is left. "Pause, change or cancel anytime" has no full stop. "(up to N portions)" stays on the size cards. "Edit my box" in the account keeps the older layout. Pictures of the build: `mockups/built-plan-desktop.png`, `mockups/built-plan-phone.png`.
Mock-up: `mockups/builder-plan-before-after.png`. Phone today is 1,471 px and 133 words; proposed is about 1,000 px and 96 words. [Suggested]
- Box size cards keep the same content (name, price, choices, portions, badges) but are shorter.
- "How often" becomes one row of four: 2 / 4 / 6 / 8 weeks.
- "When does it arrive?" paragraph becomes one line: first boxes date, "you'll choose your delivery date at the end", pause/change/cancel anytime. The old text says the date is picked "in your basket", which is no longer true.
- Phone: the "Next, choose your cuts" button stays fixed at the bottom.
- Desktop: everything fits on one screen.
- Plan step: the "First boxes arrive…" line is dropped. "Pause, change or cancel anytime." is the main line under "How often", in larger type, with "You'll choose your delivery date at the end." as the small line beneath. Phone proposed: about 1,000 px, 90 words. [Ben, 7 Dec]
- Plan step: Medium (£139, "Popular") is the size already chosen for a new customer, in place of Large (£175). A customer who has already picked a size keeps their own choice. Changed on the theme build branch through the "Default size SKU" setting, so it goes live with that branch, not before. [Ben, 7 Dec]
- Plan step: under the size cards, a button reading "What is a choice?" replaces the small underlined "How do choices work?" link. It is styled as an information button: a dark round "i" symbol on the left, the words in ordinary letters (not capitals), inside a soft rounded outline, so it reads as help and does not compete with the Next button. [Ben, 7 Dec] The pop-up it opens is headed "What is a choice?" to match; its wording is otherwise unchanged. [Suggested]
- Plan step: no green tick above the "Great choice! You'll be getting free … for life." line; the line itself stays, in green. The gap under the heading goes from 28 px to 16 px. Phone page is about 955 px tall (was 990). [Ben, 7 Dec]
- Plan step, measured with the real site header (151 px on desktop, 113 px on phones): the Next button is 857 px down on desktop today and 1,504 px down on a phone. Proposed: 610 px on desktop, 1,043 px on a phone. Desktop spacing is tightened (smaller heading, slimmer size cards, smaller information button) so the button shows without scrolling on a small laptop, which has about 650 px of screen. There is no spare room on desktop to add anything. [Rule: keep Next within 620 px on desktop]
- Plan step, desktop: "Pause, change or cancel anytime." and the small line under it are right-aligned, so their right edge lines up with the Next button below them. On phones they stay left-aligned above the full-width button. [Ben, 7 Dec]
- Plan step: "You'll choose your delivery date at the end." sits straight after the "How often? Every…" heading, in small grey type, above the frequency options. "Pause, change or cancel anytime." is on its own, just above the Next button. With this, Next is 585 px down on desktop and 1,043 px down on a phone. [Ben, 7 Dec]
- Plan step, desktop alignment (measured): "Pause, change or cancel anytime." sits on the same line as "How often? Every…", same type size, right edge on the right edge of the Next button and the size cards. The Next button and the four "How often" options share one bottom line (630 px down, inside the 650 px a small laptop shows). The four options span exactly the width of the Small and Large cards above them (they were 3 px short). [Ben, 7 Dec]
- Step bar across all five steps: label letter spacing .14em (was .2em) and size .7rem (was .72rem), matching the site menu's standard setting. On screens 1280 to 1439 px wide the menu itself tightens to .1em so it fits; the step bar stays at .14em there. [Ben, 7 Dec]
- Standing rule for every screen: check alignment by measurement before showing it. Items in a row share a top or bottom line; items in a column share a left or right edge. [Ben, 7 Dec]
- Plan step, phones only: when the page opens, "Next, choose your cuts" is not pinned; it sits at the bottom of the page, below "How often?". Once the customer has scrolled down far enough to see it, it pins to the bottom of the screen and stays pinned if they scroll back up (for example to change size). On desktop it is never pinned; the whole step fits on one screen there. [Ben, 7 Dec]

### Step 1, "Free meat for life": signed off and built (7 Dec 2026, Ben: "yes"), on draft pull request 45, not live

Picture: `mockups/builder-freemeat-before-after.png`. Measured with the real site header.

- Today on a phone the email box is 1,700 px down (two screens of scrolling) and the step has 106 words. On desktop the email box is 815 px down, off a small laptop's screen. [Rule]
- Proposed phone: each cut is one row (small photo, name, one line, round tick). Three cuts, email, button and the "no thanks" link fit on one screen. 69 words. [Suggested]
- Proposed desktop: three cards in a row with shorter photos; email box and button end 638 px down. The email box spans the first two cards and the button sits under the third. [Suggested]
- Tapping a card selects it; the separate "Select this free meat" button inside each card goes. The round tick matches the size cards on the plan step. [Suggested]
- Wording: sub-line "Pick one cut. We'll add it to every box, free, for life."; each card's heading reads "Free beef mince", "Free chicken thighs", "Free sausages"; cards are picked by tapping, shown by a round tick; the green button under the email box reads "Get my free meat" [Ben, 7 Dec]; [Suggested] The skip link keeps today's wording, "No thanks, I don't want emails or free meat", and must stay: it is the customer's way to refuse marketing emails. [Ben, 7 Dec: legal requirement]
- Found while measuring: on phones today the email box is squashed to about 23 px tall. Fixed in the proposal (52 px). [Rule]
- Open: whether the email address stays on this first step.
- Free meat sub-line: "Pick one cut. We'll add it to every box, free, for life. **You can change your choice anytime.**" The last sentence is a key offer and must stay. [Ben, 7 Dec]
- Phones, all five steps (proposal, `mockups/builder-phone-back-beside-heading.png`): Back becomes a round arrow button, 44 px, at the left of the heading's own line; the heading is centred beside it at 28 px (was 32 px). This saves about 46 px on every step. Short headings take one line; "Choose 8 for your Large box", "Anything extra for this box?" and Review's heading take two. [Ben asked; details Suggested]


### Step 3, "Fill your box": signed off and built (7 Dec 2026, Ben: "yes"), on draft pull request 45, not live
- Goal [Ben, 7 Dec]: more cuts on screen. Smaller cut cards; the gap between the photo and "Cooking & storage" closed; the sausage links beside the "Large box 0 / 8" count and a good bit smaller; tighter letter spacing on the "Large box" label.
- Mock-up (no farm link on the cards, as on the live site [Ben, 7 Dec]): cards 323px to 245px tall on a phone and 367px to 264px on desktop, with a small gap (6px more) kept between the pack line and "Cooking & storage" so they read as separate [Ben, 7 Dec]; five cards per row on desktop (was four); sausages on the count's own line on phones (the separate sausage row is gone).
- The "Your box is full, upgrade?" pop-up is switched off [Ben, 7 Dec: "too pushy"].
- Not changed: how cuts are added, the limit per cut, sold-out handling, the "Cooking & storage" pop-up, what is saved to the order. [Rule]
- Phones [Ben, 7 Dec]: no button in the top bar; the button is fixed to the bottom of the screen, greyed out ("3 to go") until the box is full, then Continue. First row of cuts starts at 473px on a phone. Desktop keeps Continue top right.
- Top of the step [Ben, 7 Dec: "yes"]: "Change size" replaced by a small "Change box" button at the right of the count row [Ben, 7 Dec]; explanation cut to "Change your picks with every box."; less space above and below the count bar. First row of cuts starts at 521px on a phone (640px today) and 460px on a small laptop (511px today).

### Step 4, Add-ons: built (7 Dec 2026), on draft pull request 45, not live
- [Ben, 7 Dec] "Just make the button sticky on the phone." Under 900px the continue button is fixed to the bottom of the screen, full width; the floating basket button sits above it.
- Nothing else changed. Not taken up: continue button in view on desktop (it sits at 743px on a 650px laptop screen with one add-on), smaller cards, new button wording. [Suggested, not agreed]
