# Decisions

| Date | Decision | Reason |
|---|---|---|
| 6 Dec 2026 | Success measured by share of visitors reaching the box size step, not cost per first order | Social traffic to the builder was 122 sessions with 0 orders in 30 days, too few to compare on orders |
| 6 Dec 2026 | Free meat step stays first; landing page sends everyone to builder step 1 | Ben: keep the current builder flow |
| 6 Dec 2026 | Brief approved, including all [Suggested] points | Ben said yes |
| 6 Dec 2026 | Landing page content taken from the home page and How it works page | Ben: "use content from our homepage" |
| 6 Dec 2026 | Built on branch `claude/meta-landing-page` in Butcher-Ben/ButcherBen-Theme (commit cdd215d), not merged, not live | Ben asked to build; publishing is Ben's decision |
| 7 Dec 2026 | Two audiences (supermarket upgraders, butcher value); hooks tested in ads, one landing page per audience; families as overlay; £50+/day | Ben; traffic too thin to test many pages |
| 7 Dec 2026 | Pare back the box builder one screen at a time, starting at Review; intent note for Review approved, mock-up made | Ben: the builder's information is overwhelming |
| 7 Dec 2026 | Review: the two sold-out questions open in a panel that slides up from the bottom | Ben chose this over a swipe carousel, where the second question is easily missed |
| 7 Dec 2026 | Sold-out question reworded but still only about sold-out cuts; a "choose my whole box for me" option is a separate, later piece of work | Ben chose option 1; the automation only swaps sold-out cuts today |
| 7 Dec 2026 | Combine Review and the basket into one "Check and pay" page for new box customers; freezer space kept as one line | Ben: the basket adds little beyond the delivery date, and the page overwhelms people |
| 7 Dec 2026 | Check and pay is the basket page; its three questions go on a slider that moves on after the date is picked, with a sticky Checkout bar once done. Replaces the slide-up panel | Ben asked for it, to cut the decisions shown at once |
| 7 Dec 2026 | Compact cut rows; sold-out question says the box stays the same where possible and gaps are filled and emailed; option shown as "Ask me first" | Ben: the old wording was wrong; customers should know we fill the gap and tell them |
| 7 Dec 2026 | Remove the "keep my box the same / ask me" sold-out option for new boxes; say instead that the box is emailed before every delivery | Ben: simpler, and the email already gives customers the chance to change it |
| 7 Dec 2026 | The combined basket page is named "Review" | Ben: nothing is paid on this page; checkout comes next |
| 7 Dec 2026 | Question 2 reads "What should we do for your next box?" with three options: keep the same items as much as possible, send something similar, surprise me | Ben's wording; brings back the "keep the same" option |
| 7 Dec 2026 | Question 2 heading: "What should we suggest for your next box?" | Ben: we suggest a box and the customer confirms it by email |
| 7 Dec 2026 | Review (basket) mock-up signed off, subject to freezer figures and account page wording | Ben said yes |
| 7 Dec 2026 | Two pieces of build work go with Review: a suggested box each cycle, and a pre-delivery email that lists the cuts and lets the customer change them | The new question promises a suggested box; today the system only swaps sold-out cuts |
| 7 Dec 2026 | Review needs its own desktop layout; proposal drawn, awaiting Ben | Ben: good on phone, not on desktop |
| 7 Dec 2026 | All three Review questions use the same option button style | Ben: the questions looked different from each other and that looked strange |
| 7 Dec 2026 | Question options use the site's existing card style (light outline, serif label, round tick) instead of heavy black buttons | Ben: the buttons were heavy and did not match the branding |
| 7 Dec 2026 | Review built as the basket on theme branch `ben/review-as-basket`; Checkout goes straight to Shopify checkout | Ben: build it and remove the previous review process |
| 7 Dec 2026 | The old basket hands a box-only basket over to Review, so subscriptions have five steps then checkout | Ben: Review is the basket for subscriptions; fewer steps, we are losing people |
| 7 Dec 2026 | Desktop shows six delivery dates (two rows of three); phones keep four | Ben: lots of spare space on desktop |
| 7 Dec 2026 | Review has an "About delivery prices" link (in the date question and under the price) that opens the basket's delivery fees pop-up | Ben asked for it |
| 7 Dec 2026 | Plan step drops "First boxes arrive…" and leads with "Pause, change or cancel anytime" | Ben: the reassurance matters much more than the launch date |
| 7 Dec 2026 | Medium is the box size already chosen when a customer reaches "Choose your plan" (was Large) | Ben asked for it; Medium is the one badged "Popular" |
| 7 Dec 2026 | Plan step: the small "How do choices work?" link becomes a button reading "What is a choice?"; the pop-up it opens takes the same heading | Ben asked for it; the old link was easy to miss |
| 7 Dec 2026 | Plan step: on phones the "Next, choose your cuts" button is pinned to the bottom of the screen wherever the customer scrolls; on desktop it stays in its place | Ben: pin it to the bottom, only on mobile. On desktop the whole step fits on one screen |
| 7 Dec 2026 | Plan step, phones: the Next button is not pinned when the page opens. It pins to the bottom of the screen only once the customer has scrolled down to it, and then stays pinned if they scroll back up | Ben: only pin it if they have actually scrolled to the bottom. Replaces "always pinned on phones" from earlier the same day |
| 7 Dec 2026 | Plan step: "What is a choice?" is styled as an information button: a round "i" symbol, the words in ordinary letters, in a soft rounded outline | Ben: it needs to be clearer that this is information, not another action button |
| 7 Dec 2026 | Plan step: the green tick above "Great choice! You'll be getting free … for life." is removed, and the space between the heading, that line and the size cards is tightened slightly | Ben asked for it |
| 7 Dec 2026 | Plan step mock-ups now include the real site header and footer; desktop spacing tightened so the Next button sits 610 px down (857 px today) | Earlier pictures left the header out, which made desktop look roomier than it is. With the header, the first proposal put the button 668 px down, cut off on a small laptop |
| 7 Dec 2026 | Plan step, desktop: "Pause, change or cancel anytime." and the line under it are right-aligned so they line up with the Next button | Ben: where the text sat looked wrong |
| 7 Dec 2026 | Plan step: "You'll choose your delivery date at the end." moves to sit under the "How often? Every…" options; "Pause, change or cancel anytime." stands alone above the Next button | Ben asked for it. This also settles that the delivery-date line stays |
| 7 Dec 2026 | Plan step: "You'll choose your delivery date at the end." sits straight after the "How often? Every…" heading, above the options (not under them) | Ben corrected the placement: "no, after the…" |
| 7 Dec 2026 | Plan step, desktop: the bottom of the Next button lines up with the bottom of the "How often" options; "Pause, change or cancel anytime." sits just above the button | Ben asked for the buttons to line up along the bottom |
| 7 Dec 2026 | Plan step, desktop: "Pause, change or cancel anytime." sits on the same line as the "How often? Every…" heading (right-hand side); the Next button stays lined up with the bottom of the options | Ben: the previous placement did not look right; alignment matters on these screens |
| 7 Dec 2026 | Alignment is checked by measurement on every screen before it is shown: shared left and right edges, shared top and bottom lines | Ben: "It's important to think a lot about alignment on these things" |
| 7 Dec 2026 | Step bar labels ("Select your freebie" etc.): letter spacing tightened from .2em to .14em and size from .72rem to .7rem, the same as the site menu | Ben: bring it in line with the other menu text. Applies to all five steps |
| 7 Dec 2026 | Step bar letter spacing also follows the menu's tighter setting (.1em) on screens under 1440 px wide | Ben said yes to matching it |
| 7 Dec 2026 | "Pause, change or cancel anytime" has no full stop | Ben asked for it |
| 7 Dec 2026 | Plan step (screen 2) signed off and built on theme branch `ben/review-as-basket`, in the same pull request as Review (#45). "(up to N portions)" stays on the size cards, unchanged | Ben: "yes. now build it." He did not ask to change the portions wording |
| 7 Dec 2026 | Plan step, desktop: 14 px more space between the step bar and the "Choose your plan" heading; Next now sits 636 px down | Ben: needs a bit more space there |
| 7 Dec 2026 | The 14 px of space under the step bar applies to all five builder steps on desktop | Ben: better, do this on every page |
| 7 Dec 2026 | The green "Added to your box: …" notice on the free meat step is removed | Ben: it is useless |
| 7 Dec 2026 | Every builder step opens with its heading the same size and the same distance under the step bar. Removed to achieve it: the small labels above the headings on Fill, Add ons and Review, and the butcher drawing above "Free meat for life" | Ben: the header text is not aligned from page to page |
| 7 Dec 2026 | Free meat step (screen 3 of the work, step 1 of the builder): proposal drawn, awaiting Ben | Ben chose it as the next screen |
| 7 Dec 2026 | Free meat step: the "No thanks, I don't want emails or free meat" link stays, with its wording unchanged | Ben: we legally need a way to say no to emails |
| 7 Dec 2026 | Phones, every step: the heading sits on the same line as the Back button, which becomes a round arrow button (proposal drawn, awaiting Ben) | Ben: put the header by the Back button on mobile to make more space |
| 7 Dec 2026 | Free meat step keeps "You can change your choice anytime", now in bold | Ben: it is a key offer. I had cut it |
| 7 Dec 2026 | Free meat step: the button reads "Get my free meat" (trying it in place of "Claim my offer") | Ben asked to try the word "get" |
| 7 Dec 2026 | Free meat step: the button names the chosen cut ("Get beef mince", "Get chicken thighs", "Get sausages"). Replaces "Get my free meat" | Ben: he meant "get" as in "get beef mince" |
| 7 Dec 2026 | Free meat step: the "Get free ..." wording goes on each cut's own button ("Get free beef mince", "Get free chicken thighs", "Get free sausages"), not on the green button, which goes back to "Claim my offer". Replaces the two rows above | Ben: he meant the product selector |
| 7 Dec 2026 | Free meat step: the "Get free ..." wording is the heading on each cut's card ("Get free beef mince", "Get free chicken thighs", "Get free sausages"). Round ticks stay, no button on each card, green button stays "Claim my offer". Replaces the three rows above | Ben: he meant the card heading |
| 7 Dec 2026 | Free meat step, final wording: card headings read "Free beef mince", "Free chicken thighs", "Free sausages" (no "Get"); the green button reads "Get my free meat". Replaces the four rows above | Ben |
| 7 Dec 2026 | Free meat step signed off and built on the theme branch (draft pull request 45, not live), with the heading beside a round Back arrow on phones for all five new-customer steps | Ben: "yes" to the final mock-up |
| 7 Dec 2026 | Fill your box: smaller cut cards, no gap above "Cooking & storage", sausage links beside the count and smaller, tighter "Large box" label (mock-up drawn, awaiting Ben) | Ben: get more options on screen |
| 7 Dec 2026 | Fill your box cards: a slightly bigger gap (6px more) between the pack line and "Cooking & storage" | Ben: so the two do not look combined |
| 7 Dec 2026 | Fill your box: drop "Change size" and cut the explanation to one line (in the mock-up, awaiting sign-off) | Ben: "yes" to both |
| 7 Dec 2026 | Fill your box signed off and built on the theme branch (draft pull request 45, not live). "Edit my box" not changed | Ben: "yes" to the mock-up |
| 7 Dec 2026 | Add-ons: the continue button is fixed to the bottom of the screen on phones. Nothing else on the step changes. Built on draft pull request 45, not live | Ben: "just make the button sticky on the phone" |
| 7 Dec 2026 | Fill your box on phones: Continue slides up from the bottom of the screen when the box is full; the "3 to go" button row at the top is gone on phones. Desktop unchanged. Built on draft pull request 45, not live | Ben: "make the continue pop up from the bottom on the fill your box page" |
| 7 Dec 2026 | Fill your box on phones: the button stays at the bottom of the screen the whole time, greyed out ("3 to go") until the box is full, then Continue. Replaces the slide-up version in the row above | Ben: "can it be there but greyed out" |
| 7 Dec 2026 | Fill your box: the "Your box is full, upgrade to a bigger box?" pop-up is switched off. Built on draft pull request 45, not live | Ben: "too pushy" |
| 7 Dec 2026 | Fill your box count row: tighter "Medium box" label, sausage links smaller again, and a small "Change box" button to the right (goes back to the size step). Chosen in place of a quiet "room for more?" upgrade line, which was not built | Ben |
| 7 Dec 2026 | Site header on phones: bigger logo. On the builder pages it goes from about 25px to about 37px tall (the hidden "Get started" button no longer takes its space). On pages that show "Get started" the button still limits it, so no change there yet. Built on draft pull request 45, not live | Ben: "can the butcher ben logo be a bit bigger on mobile" |
| 7 Dec 2026 | Site header: no "Get started" button on the Christmas collection page and Christmas product pages while the Christmas shop is open. Other pages keep it; customers with a box keep "My box"; it returns when the shop closes. Built on draft pull request 45, not live | Ben: "can we get rid of the get started button in the header when the christmas collection is open", then chose "Christmas pages only" |
| 7 Dec 2026 | Checkout button on the box basket made faster: Recharge box checks start when Review shows, and the basket is no longer read three times. Nothing sent to Recharge or Shopify changes. Built on draft pull request 45, not live; needs a real test subscription | Ben: "there is a major lag to get to checkout... can we stop it" |
