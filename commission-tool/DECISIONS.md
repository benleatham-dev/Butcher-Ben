# Decisions: promoter commission tool

| Date | Decision | Reason |
|---|---|---|
| 14 Dec 2026 | Records for this tool kept in `commission-tool/`, separate from the landing page brief at the top of the repository | Two different pieces of work; the landing page records are finished and should not be mixed in |
| 14 Dec 2026 | Build our own tool on Cloudflare rather than use a ready-made affiliate app, and include a login for promoters | Ben: "1. we should build a login". Reuses the existing links, tags and databases; no monthly fee or cut of sales |
| 14 Dec 2026 | The tool is judged to work when the figures match a hand check and the Xero bills for two months running, promoters stop asking what they are owed, and the monthly run takes under an hour | Ben: "1 and 2" |
| 14 Dec 2026 | First version covers influencers, partners and events, and door-to-door promoters. Customer refer-a-friend stays separate | Ben: "1,2,3" |
| 14 Dec 2026 | Two office roles kept apart: one prepares the monthly run, a different person approves the payments | Ben: "1". With many promoters, the person preparing the run should not release the money |
| 14 Dec 2026 | Promoters sign in on their phone with an emailed link, no password. Office side sits inside admin-hub | Ben: "1". No passwords to reset or have stolen with 100 or more outside logins |
| 14 Dec 2026 | A sale is linked to a promoter by their personal link or QR, or their personal code. Either counts; the code wins if they differ | Ben: "1". Links are often lost between devices and browsers; a typed code is deliberate |
| 14 Dec 2026 | Promoters enter their own bank details; the tool passes them to Xero and keeps only the last four digits; changes need the payment approver's yes | Ben: "1". No typing of sort codes at 100 or more promoters, and the tool's database never holds full bank details |
| 14 Dec 2026 | A promoter's link or QR earns credit for 30 days after the click; the most recent promoter's link wins | Ben: "1". A box is a considered purchase; 30 days is what promoters expect |
| 14 Dec 2026 | The tool's database is the master record of which promoter a customer belongs to; the Shopify customer tag is a copy the tool keeps in step. Set at the first order, moved only by the office with a reason | Ben: "1". A tag alone can be wiped by one mistaken edit |
| 14 Dec 2026 | First box and later boxes each have their own rate, fixed amount or percentage, set per promoter with a standard rate for each kind of promoter | Ben: "1". Deals will differ between a radio station and a small creator |
| 14 Dec 2026 | Later-box commission runs for 12 months from the customer's first box, then stops; the length is a setting per promoter | Ben: "1". Changed from "every ongoing box": an open-ended promise is a cost that cannot be switched off |
| 14 Dec 2026 | Promoters earn only on customers who have never ordered before | Ben: "1". Commission is for bringing someone new, not for reaching existing customers |
| 14 Dec 2026 | Commission on boxes only; a one-off first order still links the new customer to the promoter; the 12 months count from the first box | Ben: "1". The programme exists to grow the subscription |
| 14 Dec 2026 | A percentage rate is taken of what the customer paid for the box and extras, after discounts, without delivery | Ben: "1". No commission on money not received |
| 14 Dec 2026 | Commission counted when a box is paid for and paid the following month; refunds reduce it, and a late refund is deducted from the next payment | Ben: "1". Promoters are not kept waiting, and no commission is paid on money given back |
| 14 Dec 2026 | Every promoter's code gives the same first-box discount, with no exceptions; the tool makes the code when the promoter is approved | Ben: "2", chosen over a standard discount that could be changed per promoter |
| 14 Dec 2026 | Four smaller rules accepted: no commission on own or household orders (flagged for the office); under £10 carries over; promoters see sales without customer details; a promoter who leaves keeps earning on existing customers to the end of each one's 12 months unless ended for breaking the terms | Ben: "1" |
| 14 Dec 2026 | Monthly payment: tool works out what is owed on the 1st, the runner submits, the approver approves in the tool, the tool creates one Xero bill per promoter, the approver pays them as a batch, and the tool marks them paid when Xero does | Ben: "1". Approval happens where the sales behind each figure can be seen |
| 14 Dec 2026 | Four promoter emails sent by the tool from promoters@butcherben.co.uk, kept out of Klaviyo | Ben: "1", no other address named. Promoters are suppliers, not customers on a marketing list |
| 14 Dec 2026 | Built in three stages: tracking, then paying, then the promoter side (application form and login) | Ben: "1". A sale not recorded when it happens cannot be credited later; the outside-facing part needs the most care |
| 14 Dec 2026 | Timing: all three stages as soon as possible, in order. Stage 1 live before any promoter is promised commission | Ben: "1. But all asap really" |
| 14 Dec 2026 | Brief approved, including all seven suggestions. Rates, the code discount, role names, existing partner codes and the real examples stay open until the first page is designed; the bank and the accountant's answers until stage 2 | Ben: "1" |
| 14 Dec 2026 | Plan written from the approved brief and the Admin Hub's code and rules; shown to Ben, not yet agreed | Brief approved; five decisions listed in the plan need Ben's answer before building |
