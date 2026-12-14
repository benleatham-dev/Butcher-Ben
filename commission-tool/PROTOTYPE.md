# Clickable prototype of the whole front end

Made 14 December 2026, after Ben asked for everything in one artifact so the front end can be worked through in one place.

Link: https://claude.ai/artifact/NDGoUNyBqYkjegX48ZxNTg

It is a mock-up. Nothing in it is connected to Shopify, Recharge or Xero, nothing is saved, and no working code or live system was touched. Every name and figure is a sample, with today taken as 14 December 2026.

Only Page 1 (Promoters) went through guidance questions. Everything else follows the brief and the plan where they say something, and is Claude's suggestion where they do not. The points to confirm are in QUESTIONS.md, numbers 11 to 22.

## What is in it

A "Viewing as" switch at the top changes between the four people who use the tool.

Office: runner and Office: approver (inside the Admin Hub):

| Plan no. | Page | What you can do in the prototype |
|---|---|---|
| 1 | Promoters | Add a promoter, open one beside the list, pause, start again, end, filter, search, change the dates. An Applications tab holds people who applied |
| 4 | Promoter record | Tabs for Overview, Customers, Sales, Payments and History. Pause, End and "Count earlier sales" are under More actions |
| 6 | Sales | Every order with its commission. Tabs for To check, Owed, Paid, Refunded and Not credited. Open a sale to see why that promoter got it, decide a flagged order, or move the customer to another promoter |
| 10 | Payment runs | October (paid) and November (draft). Open November, click a line for the statement, then take it through Submitted, Approved, Sent to Xero and Paid. Only the approver can approve |
| 2 | Settings | Standard rates for each kind of promoter, the discount levels, the rules (12 months, £10, 30 days, day 1) and who does what |

A promoter:

| Plan no. | Page | What you can do in the prototype |
|---|---|---|
| 13 | Sign in | Ask for a link by email, then "open" it |
| 14 | My sales | Earned, owed, new customers, and each box with no customer names |
| 15 | My link, code and QR | Copy the link and the code, download the QR code, and read how commission works |
| 16 | My payments | Each month's statement and whether it has been paid |
| 17 | My details | Contact details and bank details. A bank change waits for the approver |

Someone applying:

| Plan no. | Page | What you can do in the prototype |
|---|---|---|
| 18 | Apply | Fill in the form, read the terms, agree and send. The application then appears in the office's Applications tab |

The tools that work behind the scenes (3, 5, 7, 8, 9, 11, 12) have no page of their own. Their results show in the pages above, for example the statement (11) and the stages of a payment run (9).

## Sample cases built in, to test the rules

- A one-off first order: the customer is linked to the promoter but no commission is paid.
- A refund before the payment run: the commission is cancelled.
- A refund after the commission was paid (Sam Carter): £20 is taken off his November payment.
- An order that looks like the promoter's own: waits in To check.
- An existing customer who used a code: not credited.
- A new customer who used a paused promoter's code: not credited.
- Four promoters owed under £10 in November: carried over.

## What was checked, 14 December

Checked in the artifact viewer run inside this session, from the same files that were published. Not checked: the saved page opened in Ben's own browser.

1. Every screen was drawn and looked at, 1440 wide. No errors.
2. The November run adds up by hand: £146.50 earned, plus £0 carried in, less £20.00 deductions, less £26.30 carried over, gives £100.20 to pay.
3. Eight journeys were clicked through from start to finish, 102 steps, all passing with no errors:
   1. Add a promoter and see them listed as P010.
   2. Open a promoter, open the full record, pause with a reason, see it in History.
   3. Take the November run from Draft to Paid, switching to the approver to approve.
   4. Credit a flagged sale from the To check tab.
   5. Move a customer to another promoter.
   6. Apply as a new promoter, then approve the application in the office.
   7. Sign in as a promoter, open a statement, change bank details, then approve the change as the approver.
   8. Change and save a setting.

## Faults found and fixed while checking

- The "Move customer" box opened behind the sale panel and could not be used. It now closes the panel first, and Cancel brings the panel back.
- The confirmation message covered the buttons at the foot of an open panel. It now shows at the bottom left.
- On a payment run, stages completed in the prototype showed no date. They now show today's date.
- The Applications tab said "2 of 10 promoters". It now says "2 applications waiting".
- The promoter's link wrapped in the middle of a word on My link, code and QR. The card is now wider.

## Changes after Ben's first look, 14 December

1. My sales now shows two estimates in place of "New customers" and "Customers still earning": "Each month, about" and "Next 12 months, about", with a line under them saying they are estimates and what moves them. For the sample promoter (6 customers) they come to £44 and £479, checked by hand.
2. Bank details now show on the office side: a line in the promoter's details, a warning on a payment run when someone due a payment has none (Fell Runner Fuel in the sample), and a note on the Add promoter form saying where bank details come from.
3. All eight journeys were clicked through again afterwards, with no errors.
4. Later the same day, at Ben's request: the two estimates on My sales became "Monthly spend, about" (what the promoter's customers spend with us each month, £873 for the sample promoter) and "Your monthly share, about" (their 5%, £44). The 12-month figure was removed. Both sample figures checked by hand; all eight journeys clicked through again with no errors before the final wording change, and the screen looked at after it.
