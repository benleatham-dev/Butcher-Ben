# Plan: promoter commission tool

Status: agreed by Ben, 14 December 2026, with the five decisions in section 7.

Standing instruction from Ben, 14 Dec: no changes to working code or live systems (the Hub, the shop theme, the QR doorway, Shopify, Cloudflare, Xero) until he says to build. Records and mock-ups carry on.

Built from the approved brief (`BRIEF.md`) and from reading the Admin Hub's code and rules.

Tags: [Ben] from the brief. [Hub] an existing Admin Hub rule or part. [Rule] the design system (section named). [Suggested] Claude's idea, not agreed.

## Where it lives

- A new section of the Admin Hub called Promoters, at `admin.butcherben.co.uk/#/promoters`, beside Doorstep. [Ben: office side inside admin-hub]
- Staff sign in as they do now. The section has Read and Edit levels like Doorstep, plus a separate "approve payments" permission so the two office roles stay apart. [Hub] [Ben]
- The promoter side (stage 3) is served by the same Hub, on its own address outside staff sign-in, the way the reps' iPad page reaches the Hub today. [Hub] [Suggested]
- Records live in the Hub's main database. Customers are held as Shopify customer numbers only, with no names or emails, as Doorstep does. [Hub]

## What the Hub already has, and what that changes

1. Doorstep already tracks door-to-door: 7 reps, single-use D2D codes at 20% off, 562 visits, and orders matched to reps. A door-to-door promoter is an existing rep, and their first sales are read from Doorstep's orders, not from a new link or code. [Hub] [Suggested]
2. Orders are read from Shopify every 10 minutes. The same schedule is used here, so a sale shows within about 10 minutes, not instantly. [Hub]
3. Later boxes are picked up as Shopify orders that Recharge has tagged `Subscription Recurring Order`. Recharge's own customer and charge records are not read, which keeps to the Hub's rule. [Hub]
4. Codes: each discount level (20% as standard, others when needed) is one Shopify discount set up once by hand, holding the personal codes of every promoter on that level, the way one discount holds every D2D code. The Hub only adds codes to discounts that already exist. [Hub] [Ben, changed 14 Dec with page 1]
5. The Hub has no email sending and no Xero connection yet. Both are new and belong to stage 2. [Hub]

## 1. Pages and tools, in build order

### Stage 1: tracking

| No. | Page or tool | What it is for | Template and layout | Who, device |
|---|---|---|---|---|
| 1 | Page: Promoters | The list of promoters. Add one, pause or end one, see each one's new customers and commission | T1 List with side panel, Table. Records looked up, compared and acted on in bulk [Rule 0] | Runner, computer |
| 2 | Page: Settings | Standard rates for each kind of promoter, the discount levels, months of later-box commission, the £10 minimum, days a link lasts | T11 Form or settings page [Rule 12] | Runner, computer |
| 3 | Tool: links, codes and QR | Gives each promoter a link (`go.butcherben.co.uk/p/name`), a personal code on the shared discount, and a QR to download. The site remembers the link for 30 days | Shopify, the QR doorway, the theme | Used by pages 1 and 4 |
| 4 | Page: Promoter record | One promoter in detail: details, rates, link, code and QR, their customers, their sales, their payments, history | T9 Record page. One thing in detail [Rule 0] | Runner, computer |
| 5 | Tool: order reader and crediting | Every 10 minutes: reads new and changed orders, decides which promoter (if any) gets the credit, links new customers, works out commission, handles refunds | Shopify, Doorstep's orders | Feeds pages 1, 4 and 6 |
| 6 | Page: Sales | Every credited box with its commission. Where flagged orders are checked and a customer is moved to another promoter | T1 List with side panel, Table [Rule 0] | Runner, computer |
| 7 | Tool: customer tag keeper | Writes `promoter:name` on the Shopify customer and puts it back if removed | Shopify | Runs with tool 5 |
| 8 | Tool: history count | For the rare promoter promised commission before they were added: a one-off count of earlier sales, from a date the office gives, using the promoter's old code | Shopify | Run only when asked |

### Stage 2: paying

| No. | Page or tool | What it is for | Template and layout | Who, device |
|---|---|---|---|---|
| 9 | Tool: Xero connection | Makes each promoter a Xero contact, creates bills, reads back when a bill is paid | Xero | Used by page 10 |
| 10 | Page: Payment runs | One run per month. Check, submit, approve, send to Xero, see it paid | A short list (T1 Table), opening a T9 Record page with a stage tracker: Draft, Submitted, Approved, Sent to Xero, Paid. One record a month, followed through its stages [Rule 0, 12] | Runner and approver, computer |
| 11 | Tool: statements | The statement of sales attached to each bill and sent to each promoter | Used by tools 9 and 12 | |
| 12 | Tool: emails | Sends from `promoters@butcherben.co.uk`: approved, monthly statement, and later the sign-in link | Cloudflare email | |

### Stage 3: the promoter side

Phone screens for people outside the business. No office template fits, so each gets a custom page note and rough options before design. [Rule: custom pages]

| No. | Page or tool | What it is for |
|---|---|---|
| 13 | Tool: sign-in by emailed link | No password. A link that works once and soon expires |
| 14 | Page: My sales | What I've earned this month, what's owed, each sale with no customer details |
| 15 | Page: My link, code and QR | Copy, share and download |
| 16 | Page: My payments | Each month's statement and whether it's paid |
| 17 | Page: My details | Contact details and bank details. Bank details pass to Xero; changes wait for the approver |
| 18 | Page: Apply to be a promoter | The form, the terms to agree, and the Applications view on page 1 for the office |

## 2. The main journeys

1. New promoter (stage 1): runner adds the promoter → the tool gives a reference (P001), link, code and QR → runner sends them on.
2. A first sale: customer scans or clicks, or types the code → orders → within 10 minutes the Hub reads the order → checks they are a new customer → links them to the promoter and tags them in Shopify → works out commission → shows on Sales and on the promoter.
3. A later box: Recharge raises the order → the Hub reads it → customer is already linked and inside their 12 months → commission added.
4. A refund: the Hub sees the order change → reduces or cancels the commission → if already paid, a deduction waits for the next run.
5. Month end (stage 2): run made on the 1st → runner checks and submits → approver approves → bills to Xero → paid as a batch → marked paid.
6. A promoter checks their money (stage 3): emailed link → My sales.

## 3. The data

- Promoter: reference, kind, name, email, phone, address, status, date added, rates, months, link name, the Doorstep rep they are (door-to-door only), Xero contact, last four digits of bank account.
- Promoter code: a code and the promoter it belongs to. A promoter can have more than one, so an older code such as RADIOHP15 can be recognised without changing it.
- Customer link: Shopify customer number → promoter, how they were linked (link, code, Doorstep, office), when, first box date, the date earning stops.
- Sale: one per order. Order number, customer link, first box or later box or one-off, amount paid, rate used, commission, status, any flag.
- Payment run and run lines (stage 2): the month, its stage, and one line per promoter with the Xero bill.
- Settings: standard rates per kind, discount levels (each with its Shopify discount), months, minimum, link days.

Promoter → codes. Promoter → customer links → sales. Sales → run lines → payment run.

## 4. Saved views and key figures

- Promoters. Figures: Active promoters, New customers this month, Commission this month, Owed and unpaid. Views: Active, No sales yet, Paused, Ended (and Applications in stage 3).
- Sales. Figures: Boxes this month, Commission this month, Needs checking. Views: This month, Needs checking, Refunded, Not credited (a promoter's code used by an existing customer).
- Payment runs. Figures: This run's total, Promoters paid, Carried over.

## 5. Not included

Commission on one-off orders, bonus tiers, payments without a person approving, refer-a-friend, and a charts dashboard (the figures above the lists cover the first version). [Ben] [Suggested]

## 6. Build order

One at a time, in the numbered order above. Each is mocked up, signed off, built and checked before the next starts. Page 1 comes first because it creates the promoters everything else hangs from.

## 7. Risks and open questions

Decisions made by Ben, 14 Dec:

1. Decided 14 Dec [Ben]: the Hub's Shopify rule is widened. The Hub writes to Shopify only to add D2D codes, add promoter codes to one shared discount, and set the promoter tag on customers. Nothing else. To be recorded on the Hub's Help page and in `CLAUDE.md` when the first of these is built.
2. Decided 14 Dec [Ben]: door-to-door keeps its D2D codes at 20% off as the one exception. Influencers and partners share the single discount. This changes "no exceptions" in the brief to "one exception". Overtaken the same day: the standard became 20% and can vary by level, so door-to-door now matches the standard.
3. Decided 14 Dec [Ben]: Ben adds the "change customers" permission to the Hub's Shopify app when tool 7 is reached, with step-by-step instructions from Claude at the time. Not needed for pages and tools 1 to 6.
4. Decided 14 Dec [Ben]: the own-order check compares email and delivery address only, at the moment the order is read. The Hub keeps only the flag, not the customer's details. Payment cards cannot be compared (Shopify does not allow it). Each promoter's own address is held in the Hub for this.
5. Decided 14 Dec [Ben]: stage 1 goes to the live Hub one page at a time, each built on a separate branch and published only after Ben signs it off. Stages 2 and 3 are tried on the test Hub (`admin.butcherben.dev`) first, stage 2 with Xero's demo company. The test Hub may need setting up; to be checked at the start of stage 2.

Things to know:

6. Three codebases change: the Hub, the shop theme (to remember the promoter link) and the QR doorway. The doorway's code has not been found yet.
7. Later boxes depend on Recharge's `Subscription Recurring Order` tag staying switched on.
8. Radio HP, the real example: 12 orders worth £1,488.31, all one-off Christmas orders. Under "boxes only" they have earned nothing yet. Ten of the 12 were caught by the code only, not the link.
9. Answers still needed from the brief: role names, rates, the code discount, existing partner codes, real examples.
