# Open questions: promoter commission tool

Questions waiting for an answer. When one is answered it moves to DECISIONS.md.

## Page 1, Promoters

1. Answered 14 Dec: signed off for now. See DECISIONS.md.
2. When a promoter is paused or ended, may the Hub remove their code from the Shopify discount, or is that done by hand? Today's rule only lets the Hub add codes.
3. Is "Paused" right as suggested: new customers not credited, later boxes from existing customers still earn, can be started again?
4. Should a door-to-door rep also get a link and a QR code, or only keep their D2D codes?
5. When a promoter is ended for breaking the terms, is commission already owed still paid?

## From the brief and plan, still open

6. Who does the two jobs: the runner (adds promoters, checks the month) and the approver (approves payment)?
7. A real influencer and a real door-to-door promoter to use as examples.
8. How many promoters there are today.
9. Before stage 2: which bank; and the accountant's answers on how door-to-door reps are paid, the VAT self-billing agreement, and the Xero account code for commission.
10. Where the code for the QR doorway (go.butcherben.co.uk) is kept.

## From the clickable prototype (made 14 Dec)

Pages 2 to 18 were drawn without guidance questions, so each point below is Claude's suggestion until Ben agrees or changes it.

11. Does the prototype behave the way Ben wants, taken as a whole? (asked 14 Dec)
12. Sales page: an order that looks like the promoter's own goes to a "To check" tab, and the runner chooses "Credit this sale" or "No commission". Right?
13. Sales page: orders that earned nothing are kept in a "Not credited" tab with the reason (already a customer, promoter paused, and so on). Wanted?
14. Moving a customer to another promoter: the runner chooses between "boxes from today on" and "every box not yet paid", and gives a reason. Right choices?
15. Payment run: the runner submits and only the approver can approve. A line under £10 shows as carried over. A refund on commission already paid shows as a deduction. Right?
16. Promoter side: customers show as "Customer 1", "Customer 2" so a promoter can follow the same person's later boxes without seeing who they are. Acceptable?
17. Promoter side: the sign-in link works once and lasts 15 minutes. Right length?
18. Promoter side: a promoter can change their own contact details straight away, but a change to bank details waits for the approver, who approves it on the promoter's record.
19. Applications: approving gives the standard rate and the standard 20% discount. Any change is made afterwards on the record.
20. Settings: two named people, one who runs the month and one who approves. Is one of each enough, or should there be a stand-in?
21. Box names and prices in the prototype (Core 6 at £109, Family 8 at £139, Bulk 10 at £169) are made-up samples. The real ones are needed before build.
22. The promoter terms shown are a five-line summary written for the prototype. The real terms still need writing and checking.
23. The earning estimate on My sales. Suggested working: take each customer who is on a regular box and still inside their 12 months, 5% of their box price, at how often their box goes out. "Each month" is that added up. "Next 12 months" stops counting each customer when their 12 months end, so it is less than twelve times the monthly figure. Both are rounded to the pound. To do this for real the Hub must read each customer's box, price and how often it goes out from Recharge (reading only, which the Hub's rules allow). Is that the figure Ben means?
24. Should the office also see these estimates (on each promoter's record, and one total for what commission is likely to cost each month)?
25. Bank details on the office side (raised by Ben 14 Dec: "what about bank details"). Suggested, and now in the prototype: the Hub never asks the office to type bank details. The promoter's record shows "In Xero, account ending 1234" or "Not in Xero yet". A payment run warns when someone due a payment has none; their bill is still made in Xero but cannot be paid until the details are added there. Is that right, or should a promoter with no bank details be held out of the run and carried over?
