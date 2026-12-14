# Brief: promoter commission tool

Status: approved by Ben, 14 December 2026, including all seven suggestions listed near the end. The answers still needed are accepted as open, each with the point by which it is needed.

Tags: [Ben] Ben said so. [Site] read from Shopify, Recharge, Cloudflare or Xero. [Suggested] Claude's idea, not agreed. [Assumed] gap filled to keep going.

## 1. Purpose

- Track the sales each influencer or promoter brings in through their own link or QR code. [Ben]
- Pay commission on the first box, and then on every later box the same customer buys, because Butcher Ben is a subscription business. [Ben]
- Mark the customer as belonging to that promoter for good, so later boxes are credited without the customer using the link again. [Ben]
- Hold the figures somewhere like Cloudflare, read from Shopify through a custom app. [Ben]
- Once a month someone processes what is owed, ideally through the bank or Xero. [Ben]
- Built as our own tool on Cloudflare, not a ready-made affiliate app. [Ben, 14 Dec]
- Promoters get their own login to see their sales and what they are owed. [Ben, 14 Dec]
  - This makes it a tool with two sides: the office side for Butcher Ben staff, and a promoter side open to people outside the business. The promoter side must only ever show a promoter their own figures, and never customer names, emails or addresses. [Suggested]
- How Ben will know it works: [Ben, 14 Dec]
  1. For two months running, a hand check of each promoter's orders in Shopify matches the tool's total, the Xero bill matches to the penny, and the promoter sees the same figure in their login.
  2. Promoters stop asking what they are owed, and the monthly payment run takes under an hour.

## 2. People

- Three kinds of promoter in the first version: influencers and content creators; partners and events (a radio station, a fair, a farm shop); door-to-door promoters. [Ben, 14 Dec]
- Existing customers recommending a friend stay outside this tool, on the £25 refer-a-friend offer. [Suggested, accepted by Ben not choosing it]
- Door-to-door promoters: the tool tracks their sales and commission the same way as the others. How they are paid (supplier bill or payroll) is set per promoter, and waits on the accountant. [Suggested]
- Numbers: could be a lot in the medium term. [Ben, 14 Dec] Today's number not given; taken as a handful. [Assumed]
  - Built for 100 or more promoters from the start: promoters apply through a form and Butcher Ben approves them, their link, code and QR are made automatically, and the monthly run handles everyone in one go. [Suggested]
- Two office roles, kept apart. One person runs it day to day: approves new promoters, answers their questions, prepares the monthly run. A different person approves the payments. [Ben, 14 Dec]
  - Names for each role: not yet given.
- Promoters use their phone and sign in with a link sent to their email, with no password. [Ben, 14 Dec]
- Office staff use a computer, inside admin-hub, with the sign-in they already have. [Ben, 14 Dec]

## 3. How it is done today

- No commission has been firmly promised yet, but it may be promised to some promoters, possibly before the tool is live. [Ben, 14 Dec; Claude's reading of "we may promise commission", to be confirmed]
  - Changed 14 Dec with page 1 [Ben]: a promoter has no start date. Commission starts the day they are added, and nothing before counts. For the rare promoter who was promised commission earlier, the office can ask for a one-off count of earlier sales, giving a date and the promoter's old code.
  - Past sales can only be credited where the order carries that promoter's own code or link. Anyone promised commission early needs their own code or link from that day. [Suggested]
- Confirmed by Ben, 14 Dec: when a partner or promoter comes on board, someone makes a discount code for them by hand in Shopify. The code gives the customer money off their first box. Nobody is paid commission, nothing records what a promoter has brought in beyond the code's use count, and there is no list of promoters. [Ben]

What the store shows: [Site]

- Discount codes that look like they belong to promoters or partners already exist: RADIOHP15 (12 uses), SCRATCH15 (15), ABCFAIR20 (2), LOUISBOX (1), XEINADIN15 (1), MYFOODY15 (0). All are set to apply to the first box only.
- No affiliate app is installed as far as can be seen, and nothing records commission owed.

## 4. Data

What already exists and can be reused: [Site]

- `go.butcherben.co.uk`: QR and short link doorway (Cloudflare worker `bb-qr-leaflets`). It redirects to the site, adds tracking tags and sets a 7 day cookie.
- `bb-track.js` in the theme saves those tags onto the basket and the order.
- Orders are tagged with source (`src:qr`, `src:social`, `src:referral`, `src:doorstep` and others) and campaign (`cmp:polaroid`, `cmp:radio-hp-co-uk` and others).
- Customers are tagged with how they were first won (`acq:qr`, `acq:social`, `acq:referral` and others).
- Recharge tags orders `Subscription First Order` and `Subscription Recurring Order`, and each order carries the Recharge charge and subscription numbers.
- Cloudflare already runs `admin-hub` with its own databases, and `bb-recharge-automations`.
- Xero organisation: Eat Telfit.

How a sale is linked to a promoter: [Ben, 14 Dec]

- Each promoter has a personal link or QR, and a personal code. Either one counts.
- If an order has a link from one promoter and a code from another, the code wins, because the customer typed it on purpose.

What is held about each promoter: [Ben, 14 Dec]

- Name, email, phone, address (for the own-order check), kind of promoter, the date they were added, commission rate, their link, code and QR, and whether they are active, paused or ended.
- Bank details: the promoter enters them in their login. The tool passes them straight to Xero and keeps only the last four digits. Any later change waits for the payment approver to say yes before it is used.

How long a link lasts: [Ben, 14 Dec]

- 30 days from the click or scan. If the person clicked more than one promoter's link in that time, the most recent one gets the credit. Today's QR links last 7 days, so the doorway changes for promoter links.

Where the customer's link to a promoter is kept: [Ben, 14 Dec]

- The tool's database holds the master record. Shopify shows a copy as a tag on the customer, such as `promoter:radiohp`.
- The link is set at the customer's first order and stays with that promoter.
- If the tag is removed or changed in Shopify, the tool puts it back and notes that it happened.
- Only the office can move a customer to a different promoter, with a reason recorded.

Real examples to test the design against: [Ben, 14 Dec]

- Partner: Radio HP, code RADIOHP15, 12 orders so far.
- Influencer and door-to-door promoter: Ben to name. Until he does, LOUISBOX stands in as the influencer and the "Welcome – Door-to-door 20%" code as the door-to-door promoter. [Assumed]
- Their real orders are pulled from Shopify and the commission worked through by hand before anything is built.

## 5. Rules

How commission is worked out: [Ben, 14 Dec]

- The first box and later boxes each have their own rate, which can be a fixed amount or a percentage.
- Rates are set per promoter. Each kind of promoter has a standard rate, which a new promoter gets unless it is changed.
- The standard rate, for all three kinds of promoter to begin with: £20 on the first box and 5% of each later box. [Ben, 14 Dec, with page 1]
- Later-box commission runs for 12 months from that customer's first box, then stops. The length is a setting per promoter, so a different term can be agreed with a particular partner. [Ben, 14 Dec]

- Only people who have never ordered from Butcher Ben before can be linked to a promoter. If an existing customer uses a promoter's link or code, the promoter earns nothing and the customer is not linked. [Ben, 14 Dec]

- Commission is earned on boxes only. A one-off order through a promoter's link or code still links that new customer to the promoter, so the promoter earns if the customer starts a box later. The 12 months count from the first box, not the one-off order. [Ben, 14 Dec]

- A percentage rate is taken of what the customer actually paid for the box and anything added to it, after discounts, leaving out any delivery charge. [Ben, 14 Dec]

- When commission is payable, and refunds: [Ben, 14 Dec]
  - Commission is counted when a box is paid for, and paid out in the following month's run.
  - A box that is cancelled or fully refunded earns nothing.
  - A part refund reduces a percentage commission in proportion. A fixed amount is not touched.
  - A cut replaced in the next box changes nothing, because no money went back.
  - A refund that comes after the commission was paid shows as a deduction on the promoter's next month, with the order it relates to.
  - A failed card payment creates no order, so it earns nothing until the payment goes through.

- The promoter's code: [Ben, 14 Dec]
  - Changed 14 Dec with page 1 [Ben]: a promoter's code gives 20% off the first box as standard, and the discount can vary by promoter. This replaces "the same discount for every code, no exceptions". Door-to-door's D2D codes are also 20%, so they now match the standard.
  - The tool makes the code in Shopify when the promoter is approved. Promoters cannot change it.
  - A varied discount is chosen from a short list of discount levels, each a Shopify discount set up once by hand. The Hub adds the promoter's code to that level's discount. [Ben, 14 Dec]
  - Codes partners already have (RADIOHP15, ABCFAIR20 and others) stay as they are and are recognised as that promoter's older code. [Ben, 14 Dec]

- Own orders: a promoter earns nothing on their own order or one from their own household. Where the customer's email or delivery address matches the promoter's, the tool flags it for the office to check and does not reject it on its own. The check is made when the order is read and only the flag is kept. Cards cannot be compared: Shopify does not allow it. [Ben, 14 Dec; changed with the plan]
- Small amounts: if a promoter is owed less than £10 in a month, it carries over to the next month. [Ben, 14 Dec]
- What a promoter sees for each sale: the date, first box or later box, the box value, their commission and whether it has been paid. No customer names, emails or addresses. [Ben, 14 Dec]
- When a promoter leaves: their link and code stop working for new customers. They keep earning on customers already brought in until each one's 12 months runs out. If they are ended for breaking the terms, earning stops that day. [Ben, 14 Dec]

## 9. Connections

- Shopify: read orders and customers, write the promoter tag on the customer. [Ben]
- Recharge: later boxes are raised by Recharge, not through the promoter's link. [Site]
- Xero and the monthly payment: [Ben, 14 Dec]
  1. On the 1st of each month the tool works out what every promoter is owed for the month before.
  2. The person who runs the tool checks the list, deals with any flagged orders and submits it.
  3. The approver reviews it in the tool and approves it.
  4. The tool creates one bill per promoter in Xero, with a statement of their sales attached.
  5. The approver pays those bills from Xero as one batch, through the bank.
  6. When Xero shows a bill as paid, the tool marks that commission as paid and the promoter sees it in their login.
- Promoters do not send invoices; the tool produces their statement. A VAT-registered promoter needs a short written agreement for this. For the accountant. [Suggested]
- Which bank suppliers are paid from: not yet given. It decides how step 5 works.
- Emails to promoters, sent by the tool itself from `promoters@butcherben.co.uk`, not through Klaviyo: application received; approved, with their link, code and QR; sign-in link; monthly statement. [Ben, 14 Dec]

## 10. Scope

Three stages, in this order: [Ben, 14 Dec]

1. Tracking. The promoter list, each promoter's link, code and QR, picking up orders from Shopify, linking customers to promoters, working out commission, and an office screen showing sales and commission per promoter. Promoters are added by the office at this stage.
2. Paying. The monthly run, the approval step, the Xero bills and the promoter statements. Bank details go into Xero by hand while promoter numbers are small.
3. The promoter side. The application form, the promoter login, and promoters entering their own bank details.

Left out of all three stages: commission on one-off orders, bonus tiers for top promoters, payments sent to the bank without a person approving them, customer refer-a-friend. [Ben, 14 Dec]

Timing: all of it as soon as possible. Stage 1 goes live as soon as it is signed off, and before any promoter is promised commission. Stage 2 is ready before the first month end after that. Stage 3 follows. [Ben, 14 Dec]

## 11. Testing

The test of success is in section 1. Who tests and with what data is asked page by page.

## Suggestions accepted by Ben with the brief, 14 Dec

Marked [Suggested] or [Assumed] where they appear above; all now agreed.

1. The promoter side only ever shows a promoter their own figures. (Section 1)
2. "We may promise commission" read as: nothing is firmly promised yet. Each promoter has a commission start date, and sales before the tool went live can be counted where the order carries that promoter's own code or link. (Section 3) Changed 14 Dec with page 1: no start date; earlier sales are counted only by a one-off count the office asks for.
3. Built for 100 or more promoters from the start: an application form, automatic link, code and QR, and one monthly run for everyone. Today's number taken as a handful. (Section 2)
4. Door-to-door promoters are tracked like the others, with how they are paid (supplier bill or payroll) set per promoter. (Section 2)
5. Promoters agree to written terms when they join. The terms say paid promotion must be labelled as an ad (ASA and CMA rules). Butcher Ben supplies the wording; the tool records who agreed and when.
6. The tool connects to Shopify through a new custom app made in the store's own admin, with only the permissions it needs: read orders, read and tag customers, create discount codes.
7. Xero holds the bills and the batch payment; a person approves the payment at the bank. Xero Payroll is not used for self-employed promoters.

## Answers still needed

Before the first page is designed:

1. Names: who runs the tool day to day, and who approves payments.
2. Answered 14 Dec: £20 on the first box, 5% of each later box, for all three kinds.
3. Answered 14 Dec: 20% off the first box as standard; it can vary by promoter.
4. Answered 14 Dec: existing partner codes stay as they are.
5. A real influencer and a real door-to-door promoter for the worked examples, or confirm LOUISBOX and the door-to-door code.

Before stage 2 (paying):

6. Which bank suppliers are paid from.
7. From the accountant: how door-to-door promoters are paid; the agreement for VAT-registered promoters; which Xero account the commission bills go to.
