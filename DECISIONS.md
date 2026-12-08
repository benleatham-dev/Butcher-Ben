# Decisions

| Date | Decision | Reason |
|---|---|---|
| 6 Dec 2026 | Success measured by share of visitors reaching the box size step, not cost per first order | Social traffic to the builder was 122 sessions with 0 orders in 30 days, too few to compare on orders |
| 6 Dec 2026 | Free meat step stays first; landing page sends everyone to builder step 1 | Ben: keep the current builder flow |
| 6 Dec 2026 | Brief approved, including all [Suggested] points | Ben said yes |
| 6 Dec 2026 | Landing page content taken from the home page and How it works page | Ben: "use content from our homepage" |
| 6 Dec 2026 | Built on branch `claude/meta-landing-page` in Butcher-Ben/ButcherBen-Theme (commit cdd215d), not merged, not live | Ben asked to build; publishing is Ben's decision |
| 7 Dec 2026 | Two audiences (supermarket upgraders, butcher value); hooks tested in ads, one landing page per audience; families as overlay; £50+/day | Ben; traffic too thin to test many pages |
| 7 Dec 2026 | Pages built: /pages/better-value-meat (butcher shoppers) and /pages/know-your-farm (supermarket upgraders), theme branch claude/meta-landing-page; ads left to Ben | Ben: "don't worry about the ads" |
| 7 Dec 2026 | Both pages reviewed and reworked (theme commit 65038bc): basket kept in the header, steps stacked on phones, price-per-kg bars replace the comparison table, cuts gallery from the builder's live list, three Trustpilot quotes, letter from Ben on the supermarket page, meat photo at the top of the butcher page | Ben: "double check all of these and see if they can be improved visually and made more engaging, interesting or clear" |
| 7 Dec 2026 | Open for Ben: reviews and Ben's letter go beyond the brief's "Trustpilot small"; "over 150 cuts" is on the pages but the builder's live list has 40 products; competitor prices are dated 19 Aug 2026; feature rows of the comparison table (British, meal plans, personalised order) are no longer shown | Raised by Claude during the review, not yet decided |
| 8 Dec 2026 | "Get started" button shown in the landing pages' header, which stays on screen while scrolling; the phone bar at the bottom switched off so there aren't two fixed buttons (theme commit on claude/meta-landing-page) | Ben: "Just needs a get started button in the sticky header" |
| 8 Dec 2026 | Phones: reviews in one row to swipe, the three steps centred, "Get started" slides up from the bottom of the screen (header button stays on wider screens) | Ben: "the phone version is a bit long, can reviews be on a slider and can the 3 steps be centre aligned. can the get started be a popup from the bottom on mobile" |
| 8 Dec 2026 | Both landing pages are live. Theme: branch claude/meta-landing-page merged with main and pushed to main, which is the live theme (commits 52aa783 and c6a7370). Store: two pages created, /pages/know-your-farm and /pages/better-value-meat, published, hidden from search engines, not linked from the site's menus | Ben: "please push to live" |
| 8 Dec 2026 | Fixed on the day: the butcher page went live with a grey "no image" picture at the top. Shopify's image resizer does not handle bundled WebP photos, so the theme's photo helper now serves them directly (commit c6a7370). Checked afterwards with full-length screenshots of both live pages, desktop and phone | Found by Claude in the live check |
| 8 Dec 2026 | "Regular meat box" added as a small line above the headline at the top of both landing pages, live (theme commit 587e5c0) | Ben: "what's missing is the phrase regular meat box in the hero on both" |
