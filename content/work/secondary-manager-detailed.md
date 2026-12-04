---
title: "Designing and building Secondary Manager, cutting alert-to-fix from 5 clicks to 2 (detailed draft)"
headline: "Designing a modern web desk for mortgage secondary marketing"
# Comparison draft. Same project as secondary-manager.md, with detail from the redesign notes,
# design direction and workflow guide. Pick one before publishing, then delete the other.
path: /work/secondary-manager-detailed
subtitle: "I designed and built Secondary Manager, a web app that moves secondary marketing desks off legacy software and onto one calm, readable workspace."
tags: [Product Strategy, Data Visualization, Front-end Development]
role: "UX Engineer (confirm)"
company: "Blue Loans (confirm)"
timeline: "(confirm)"
year: 2024
order: 14
draft: true
tldr: "Secondary desks run on dense, dated tools that make experts dig for the one number they need. I redesigned all 15 pages as a *working desk*: each one leads with the answer to a single question, in a sentence before any chart. I built it in React, which surfaced bugs that had been silently losing data."
---

## Background & Problem

An originator lends money, then sells the loan. Between the rate lock and the sale, rates move and the loan can lose value. The secondary desk lives in that gap, and every morning it needs to know how exposed the pipeline is and what needs action today.

Legacy desk software holds the data but makes people dig for it. Users of Encompass, the market's leading platform, rate it 3.6 of 5 for ease of use on [Capterra](https://www.capterra.com/p/37038/Encompass360/reviews/), citing slowness, an "outdated User Interface" and lost unsaved work.

The original Secondary Manager had the same traps:

- **No hierarchy:** Home was nine separate cards of equal weight. Hedging showed three red lines at the same size.
- **Clipped figures:** a price of 101.30 appeared as 01.30, and loan amount and margin sat off-screen on Locks.
- **Color with two meanings:** red marked both "short" and "error", and loans and trades were green and red lines.
- **Risky uploads:** eleven upload buttons across four cards, each sending its file the moment it was picked.
- **Blocking waits:** slow loads froze the screen behind a full-screen dialog.

![The original Home page: nine cards of equal weight](/images/secmgr-home-before.webp "Before: nine cards at the same weight, so the position competes with minor figures.")

## Results

```stats
15 | pages rebuilt in one shared system
11 → 1 | upload buttons merged into one checked drop zone
3 | silent data bugs found by building in code
5x | faster to answer "where do we stand?" (confirm)
```

The redesign runs end to end on demo data with a single command. It has not been tested with users yet (confirm), so the time figure is a target until it is measured.

## Mapping the desk's work

I started by reading the product: the interface, server routes and help text. The landing page named the audience, "Secondary Marketing Managers". Loan officers appeared only as a column and a filter, so the design serves the desk, not the branch.

The 15 pages fell into five stages of a loan's life on the desk. The stages loop: weak pull-through or a missing price adjuster changes how the next loans are priced and hedged.

| Stage | What happens | Pages |
| --- | --- | --- |
| Bring in data | Loans, prices and commitments are loaded | File Upload |
| Price and lock | A borrower's rate is locked, and the risk begins | Pricing, Locks, Pull Thru |
| Hedge | Forward trades offset the locked pipeline | Home, Hedging, Rate Shock, Trade Blotter |
| Deliver and sell | Funded loans are matched to investor commitments | Slotting, Investor Fees |
| Review results | Expected is compared with actual, and gaps explained | Gain On Sale, Unrealized Gains, LLPA, Portfolio, Reports |

### What the workflow told me

- **The position is the shared fact.** So the same ruler appears on Home, Hedging and Rate Shock, and short always looks the same.
- **Every number gets questioned.** So totals open to the loans behind them in a side panel, without leaving the page.
- **Expected against actual is the recurring check.** So Gain On Sale, Pull Thru, Unrealized Gains and LLPA each lead with that comparison.
- **Some actions commit money.** So they keep written labels, and still confirm where the original did.

Navigation is grouped by stage (Originate, Hedge, Sell, Review, Data) in place of one flat list.

## Product Strategy

Secondary Manager doesn't try to beat its rivals on breadth. Encompass covers the whole loan life cycle; Optimal Blue and MCT go deep on hedging and trading. The gap is a desk that is plain to read and safe to operate.

| | Encompass | Optimal Blue / MCT | Secondary Manager |
| --- | --- | --- | --- |
| Focus | Whole loan life cycle | Hedging, trading, pricing | The desk's daily workflow |
| Hedge position | Not in its trade docs | Deep analytics, AI explanations | A sentence and a ruler on Home |
| Experience | Slow, dated UI | Broad feature sets | One answer per page, checked uploads |
| Where they win | System of record | Analytics depth, services | Clarity and speed to read |

**The bet:** sit beside an LOS, not replace it, which is why LOS export is a core flow (confirm).

## Direction: a working desk

The interface should feel like a well-kept ledger: square, dense, quiet and quick to scan. Structure comes from rules and alignment. Gradients, floating cards and heavy shadows are gone.

```dodont
+ State the answer in a sentence before any chart
+ Give each color one fixed meaning
+ Move only when something changed
- Make experts read nine equal cards to find it
- Use red for both "short" and "error"
- Animate for decoration over a long day
```

### Color: keep the blue, give it meaning

The logo navy became the only navy; the old header used a different one. Blue and amber were already in the old charts. Now they mean the same thing everywhere: blue is loans and long, amber is trades and short. Red and green are kept for good and bad, because being short isn't an error. The sign is always printed, so color is never the only cue.

```decision
Decision: Blue / amber, not green / red
Benefit: Readable for color-blind users
Cost: Breaks trading-floor habit
```

### Type: close to a printed statement

Libre Franklin replaced the fallback Helvetica. It is sturdy and slightly old-fashioned, and its numerals align in columns. One family, sentence case, no all-caps buttons. The headline figure is 50px; table figures are 14px with tabular numerals.

### Motion: only when something changed

Five moments move, and nothing else. A refresh moves the position marker to its new value over 420ms. Filters resize bars in place. Panels slide in over 200ms. All of it respects reduced motion.

Between pages, I compared three options. No animation was fast, but similar pages could swap unnoticed. A 350ms slide implied an order between pages that doesn't exist, and tires over a long day.

```decision
Decision: Fade and rise 4px over 180ms
Benefit: Confirms the change without a wait
Cost: Waits for data, so slow pages fade late
```

## One question per page

Each page was rebuilt around the one question it answers, and leads with that answer.

| Page | The question | What leads now |
| --- | --- | --- |
| Home | Where do we stand, what changed, what needs attention? | The position as a sentence and a ruler |
| Hedging | Am I covered, and where not? | One overview of every hedge group on a shared scale |
| Locks | What is about to expire? | Expiring locks, moved from the bottom to the top |
| Pricing | What is the price now? | The current price, which had to be read off a chart |
| Slotting | Which loans fill this commitment? | A fill bar against the amount available |
| Trade Blotter | What still needs confirming? | Unconfirmed trades, with a count and total |
| Gain On Sale | Did we earn what we expected? | Actual, and how far from expected |
| Reports | Where is the file I need? | The latest date, already chosen |

### Home: the position as a sentence

Home leads with **"$2.4m short. Moved $4.1m since Nov 25, crossing from long to short."** A ruler places today and the previous run on one scale. Every row under *Needs attention* links to the page that resolves it, and a commitment opens already selected in Slotting.

![The redesigned Home page](/images/secmgr-home-after.webp "After: the same data, ordered by the three questions. The position sentence is the first thing read.")

```decision
Decision: Write the answer as a sentence
Benefit: Read in one glance
Cost: Copy maintained alongside data
```

### Hedging: overview first, then detail

Each hedge group gets a ruler on one shared scale, so the largest gap stands out before any table. Net cells are tinted blue for long and amber for short. Trade ideas, trade entry and group details open in a side panel.

![The redesigned Hedging page](/images/secmgr-hedging.webp "Every hedge group on one scale. The biggest exposure is visible before reading a number.")

## Making risky actions safe

### File upload: drop, review, then send

One drop zone matches files to sources by name. Wrong types, empty files and unmatched sources are caught before sending. The pipeline file always goes last, and is held back if another file fails, because it regenerates every report.

![Upload review step](/images/secmgr-upload-review.webp "Files are matched to a source by name and can be changed before anything is sent.")

```decision
Decision: Review before sending
Benefit: No bad file reaches reports
Cost: One extra click
```

### Slotting & export: say it, show it, confirm it

Slotting became three numbered steps: choose a commitment, choose loans, export. A fill bar turns red with the overage in words. Choosing another commitment clears the selection, so loans can't be carried to the wrong one.

![Slotting as three numbered steps](/images/secmgr-slotting-steps.webp "The sequence is visible. Send actions wait until a loan is chosen.")

The original export asked "Are you sure?" without saying what would be sent. Now the review lists the loans, commitment and total.

![Export review](/images/secmgr-export-review.webp "Review names exactly what will go to the LOS before anything is sent.")

```decision
Decision: No Cancel while sending
Benefit: Honest about a final request
Cost: Users must wait it out
```

## Building it

I built the design directly in React instead of handing off files. A small shared kit carries the direction, so every page inherits it:

- **Position ruler:** any signed position. Amber diamond is short, blue circle is long.
- **Ledger table:** right-aligned numbers, headers that stay in view and sort on click.
- **Side panel:** details and forms. Confirmations stay centered, because they should interrupt.
- **Charts:** one axis, 2px lines, labels at the line end, readable by keyboard.

A mock server with generated loans and trades let the app run on realistic data and blocks any request to production.

### Bugs only real code finds

- **Lost trade dates:** the form saved an edited trade date under a name the server doesn't read. Settlement month had the same fault.
- **Uploads to production:** the original sent files to the live server even from a developer's machine.
- **Every report was called report.xlsx.** Files are now named by report and date.

### Where the build changed the plan

| Proposed | Built | Why |
| --- | --- | --- |
| Filter Locks by investor and program | Investor only | Expiring-lock data has no program field |
| "Refresh analytics" on Home | "Reload" | Refreshing also regenerates reports |
| No stacked pop-ups | One remains | Slotted commitments still opens loan detail |

## Next Steps & Reflection

For an expert tool, the design is mostly visual and should read at a glance. Plain-sentence answers and clear hierarchy did more than any chart.

The biggest gap is evidence. The question each page is built around is my reading of the product, and the next step is to test it with the desk (confirm).

```dodont
labels: What worked | What I'd change
+ Building the direction on Home first
+ Designing in code, which caught real bugs
+ Listing cuts and limits openly
- Restore the column filter and resize menus experts rely on
- Fix three tables that still scroll at 1024px
- Add Command-K to jump to any page or loan
- Add a density switch and a changed-value tick
```
