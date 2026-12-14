# Page 1 of 18: Promoters

Status: sketch agreed by Ben, 14 December 2026 ("1"). Mock-up made 14 December 2026 and signed off for now by Ben the same day ("yes for now"), with four points still open (see QUESTIONS.md). The page is now also part of the clickable prototype (see PROTOTYPE.md). No build.

Template: T1 List with side panel, drawn as a Table. [Rule 0, 12; agreed with the plan]

Tags: [Ben] Ben said so. [Rule] the design system. [Suggested] Claude's idea, not agreed.

## Jobs

Adding a promoter by hand (stage 1):

- No commission start date on the form. Commission starts the day the promoter is added. [Ben, 14 Dec]
- Must enter: kind of promoter, name (a person or a business), email. [Suggested]
- Can enter: phone, and address (used for the own-order check). [Suggested]
- Filled in and can be changed: code and link name, suggested from the name; rates, taken from the standard rate for that kind. [Suggested]
- Can add: any older code to recognise as theirs, such as RADIOHP15. [Suggested]
- Door-to-door: the runner picks the rep from Doorstep's list; name, email and phone come from there. [Suggested]
- On saving: the promoter gets a reference (P001), and their link, code and QR are made. [Suggested]

## Screens

What the list shows: [Ben, 14 Dec]

- Above the list, four figures: Active promoters, New customers this month, Commission this month, Owed and not yet paid.
- One row per promoter: name and reference, kind, status, code, new customers this month, boxes this month, commission this month, amount owed.
- Saved views: Active, No sales yet, Paused, Ended.
- A date choice, set to This month, which changes the "this month" columns and figures to any period.
- Clicking a row opens a side panel with the promoter's details and their link, code and QR, with a button through to their full record.

## Rates

- Standard rate for all three kinds of promoter to begin with: £20 on the first box, 5% of each later box. [Ben, 14 Dec]
- A different deal can still be agreed on any one promoter's record. A change to the standard rate in Settings only affects promoters added afterwards. [Suggested]
- Worked example: a Medium box (£139) every four weeks for a year is 1 first box and 12 later boxes, £1,807 of sales. Commission is £20 + 12 × £6.95 = £103.40, or 5.7% of those sales.

## The customer's discount

- A promoter's code gives 20% off the first box as standard. It can vary by promoter. [Ben, 14 Dec]
- This replaces the earlier rule of one discount for every code with no exceptions.

- A varied discount is chosen from a short list of discount levels. Each level is a Shopify discount set up once by hand (20% as the standard; others such as 15% or 25% added when needed). The runner picks a level when adding a promoter, and the Hub adds the promoter's code to that level's discount. [Ben, 14 Dec]
- Codes partners already have (RADIOHP15, ABCFAIR20 and others) stay as they are and are recognised as that promoter's older code. [Ben, 14 Dec: offered the chance to replace them and did not]

## Intent note, agreed by Ben 14 Dec ("1")

1. What it is: the list of everyone who promotes Butcher Ben for commission, where the office adds a promoter and sees what each has brought in and is owed.

2. The layout, top to bottom:

```
Promoters                                              [ Add promoter ]
The people and businesses who bring us customers.

[ Active promoters ] [ New customers ] [ Commission ] [ Owed, not yet paid ]

[ Active ] [ No sales yet ] [ Paused ] [ Ended ]              saved views
[ Search ] [ Kind ] [ This month ]                             filter row

Promoter | Kind | Status | Code | New customers | Boxes | Commission | Owed
Radio HP  P001 | Partner | Active | RADIOHP | 3 | 5 | £46.95 | £46.95   ...
...                                             +-- side panel ----------+
                                                | Radio HP  P001  Active |
                                                | Details                |
                                                | Link, code and QR      |
                                                | This month             |
                                                | [ Open full record ]   |
                                                +------------------------+
```

The Add promoter form opens in the same side panel: Kind; Name; Email; Phone; Address; Code and link name (suggested from the name); Customer's discount (20% standard, or another level); First box rate and Later box rate (filled from the standard); Older codes to recognise. Door-to-door: pick the rep from Doorstep, and name, email and phone are filled in.

3. What it does:
   1. Add promoter opens the form in the side panel. Save gives the promoter a reference and shows their link, code and QR.
   2. Clicking a row opens the side panel with that promoter's details, link, code and QR, and this period's figures.
   3. The saved view tabs switch between Active, No sales yet, Paused and Ended, each with its count.
   4. Search, Kind and the date choice narrow the list; the date choice also changes the four figures.
   5. The menu on a row: Copy link, Pause, End. Pause and End ask first and need a reason, because they stop the code earning.
   6. Open full record goes to the Promoter record (page 4, not designed yet).

4. Why it is built this way:
   - T1 List with side panel, as a Table: promoters are looked up, compared and acted on. [Rule 0, 12]
   - Four figures above the list: they answer what the runner is asked most. [Ben] [Rule 11]
   - Adding in a side panel, not a separate page: a short form, and the list stays in view. [Rule 12, entering data] [Suggested]
   - Pause and End ask first with a reason: they affect what someone is paid. [Rule 12, checking before a risky action] [Suggested]
   - One green main button, Add promoter. [Rule 2]

5. What it leaves out and what else it touches:
   - Left out: the Applications view (stage 3), ticking many rows to change them together, exporting the list. [Suggested]
   - Touches: Settings (standard rates and discount levels, page 2), the links, codes and QR tool (tool 3), Doorstep's list of reps, the Promoter record (page 4).
   - New words to agree for the words list: Promoter; kinds Influencer, Partner, Door-to-door; statuses Active, Paused, Ended; First box, Later box. [Suggested]
   - Sign-off: Ben signs off the mock-up. [Suggested]

## Mock-up, made 14 Dec, not yet signed off

Where: https://claude.ai/artifact/NDGoUNyBqYkjegX48ZxNTg (Design canvas "Promoter commission tool: mock-ups", version 1797265415-ed4b). Drawn with the real Butcher Ben Internal UI components.

Six screens, each with a note beside it saying what it shows and what each button does:

1. 1a The list.
2. 1b A promoter opened from the list (side panel).
3. 1c Add promoter (influencer or partner).
4. 1d Add promoter: door-to-door.
5. 1e End a promoter (the question the Hub asks first).
6. 1f The first day, with no promoters yet.

Sample data: every name and figure is made up. Radio HP and ABC Fair are real partners with real older codes (RADIOHP15, ABCFAIR20), but their figures are made up too.

Checked: each of the six screens was drawn in the artifact viewer at 1440 wide and looked at. All eight columns fit with no sideways scrolling, and no errors were reported. Not checked: any real data, because nothing is connected.

Different from the agreed sketch:

- Status is the last column, not the third. [Rule: status sits in its own column, last]
- A first tab, All promoters, is added before Active, and the list opens on it. [Rule: the first saved view is "All <things>"]
- The date button reads "Month to date", not "This month". [Rule: the design system's own wording]
- The row menu also has Open, and a paused promoter shows Start again in place of Pause. [Suggested]

Assumed or suggested in the mock-up, for Ben to confirm:

- A door-to-door promoter gets no new code or link. They keep the single-use D2D codes they hold in Doorstep. [Assumed]
- Paused means: new customers are not credited, later boxes from customers already brought in still earn, and it can be reversed with Start again. [Suggested]
- Ending offers two choices: leaving (keeps earning until each customer's 12 months are up) or broke the terms (all commission stops today). [Ben, from the brief] The mock-up does not say whether commission already owed is still paid when someone is ended for breaking the terms. [Open]
- The Hub cannot remove a code from Shopify under the rule agreed on 14 Dec, so a paused or ended promoter's code still gives the discount until it is removed by hand. [Open]
