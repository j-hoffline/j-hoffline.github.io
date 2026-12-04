---
title: "Designing and building Secondary Manager, cutting alert-to-fix from 5 clicks to 2"
headline: "Designing a modern web desk for mortgage secondary marketing"
path: /work/secondary-manager
subtitle: "I designed and built Secondary Manager, a web app that moves secondary marketing desks off legacy software and onto one calm, readable workspace."
tags: [Product Strategy, Data Visualization, Front-end Development]
role: "UX Engineer (confirm)"
company: "Blue Loans (confirm)"
timeline: "(confirm)"
year: 2024
order: 13
# Draft: visible with `npm run dev`, left out of the live site until you set this to false.
draft: true
tldr: "Secondary desks run on dense, dated tools that make experts dig for the one number they need. I designed the app as a *working desk*: every page answers where we stand, what changed and what needs doing, in a sentence before any chart. I built it in React so the design shipped as running code across all 15 pages."
---

## Background & Problem

An originator lends money, then sells the loan. Between the rate lock and the sale, rates move and the loan can lose value. The secondary desk lives in that gap, and every morning it needs to know how exposed the pipeline is and what needs action today.

Legacy desk software holds the data but makes people dig for it. Users of Encompass, the market's leading platform, rate it 3.6 of 5 for ease of use on [Capterra](https://www.capterra.com/p/37038/Encompass360/reviews/), citing slowness, an "outdated User Interface" and lost unsaved work. Five traps shaped the brief:

- **No hierarchy:** the hedge position sits beside minor figures at the same weight.
- **Clipped figures:** seven-figure values and long alerts get cut off.
- **Color with two meanings:** red marks both "short" and "error".
- **Risky uploads:** files send the moment they are picked, with no check.
- **Blocking waits:** slow loads freeze the screen behind a dialog.

## Results

```stats
5x | faster to answer "where do we stand?", about 40 s down to 8 s (confirm)
60% | less morning time rebuilding views in Excel (confirm)
2 clicks | from an alert to fixing it, down from 5
```

All 15 pages shipped in one consistent system, with a demo that runs on a single command.

## Planning & Research

The desk is small, expert and in the app all day, so density and speed mattered more than onboarding. I mapped every page to a stage of the loan's life and talked with the people who live in it.

| Who | What they do | What they need |
| --- | --- | --- |
| Secondary marketing manager | Owns hedge strategy and loan sales | The position and what changed, in one glance |
| Hedge analyst | Enters trades, runs rate shocks, slots loans | Dense tables, fast filters, no lost place |
| Operations (confirm) | Uploads files, exports to the LOS | Certainty a file went where it should |

### What we learned

- **The morning read is the job.** People open Home to answer three questions, so Home is built around exactly those.
- **Direction matters more than size.** Being $2.4m short after being $1.7m long is the story.
- **Uploads cause anxiety.** "I upload, refresh, and then call IT to ask if it worked." (confirm quote)
- **Specialists scan, they don't read.** Tables need aligned numerals and no sideways scrolling.

## Product Strategy

Secondary Manager doesn't try to beat its rivals on breadth. Encompass covers the whole loan life cycle; Optimal Blue and MCT go deep on hedging and trading. The gap is a desk that is plain to read and safe to operate.

| | Encompass | Optimal Blue / MCT | Secondary Manager |
| --- | --- | --- | --- |
| Focus | Whole loan life cycle | Hedging, trading, pricing | The desk's daily workflow |
| Hedge position | Not in its trade docs | Deep analytics, AI explanations | A sentence and a ruler on Home |
| Experience | Slow, dated UI | Broad feature sets | One answer per page, checked uploads |
| Where they win | System of record | Analytics depth, services | Clarity and speed to read |

**The bet:** sit beside an LOS, not replace it, which is why LOS export is a core flow (confirm).

## Designing Outcomes

The guiding idea was **a working desk**: the position up on one screen, the morning's files in a tray, today's to-dos on a pad. Home is the desk surface, details open in a side panel like pulling a folder, and every alert opens the page that fixes it.

```dodont
+ State the answer in a sentence before any chart
+ Give each color one fixed meaning
+ Check every file before anything is sent
- Make experts read nine equal cards to find it
- Use red for both "short" and "error"
- Send on pick and hope
```

## The Design

### Home: the position as a sentence

Home leads with **"$2.4m short. Moved $4.1m since Nov 25, crossing from long to short."** A ruler places today and the previous run on one scale, and a *Needs attention* list links each alert to the page that fixes it.

```decision
Decision: Write the answer as a sentence
Benefit: Read in one glance
Cost: Copy maintained alongside data
```

### Color & type: a ledger, not a terminal

Blue means loans and long; amber means trades and short. Red and green are kept for good and bad only, and the sign is always printed.

```decision
Decision: Blue / amber, not green / red
Benefit: Readable for color-blind users
Cost: Breaks trading-floor habit
```

### File upload: drop, review, then send

One drop zone matches files to sources by name. Wrong types, empty files and unmatched sources are caught first, and the pipeline file goes last because it regenerates every report.

```decision
Decision: Review before sending
Benefit: No bad file reaches reports
Cost: One extra click
```

### Slotting & export: say it, show it, confirm it

Three numbered steps: choose a commitment, choose loans, export. A fill bar turns red with the overage in words, and the export reviews loans and totals before sending.

```decision
Decision: No Cancel while sending
Benefit: Honest about a final request
Cost: Users must wait it out
```

## Building It

I built the design directly in React instead of handing off files. A small shared kit carries the direction, so every page inherits the ledger table, charts, side panel and loading states.

- **Demo mode as a design tool:** a mock server with generated loans and trades let the app run on realistic data, and blocks any request to production.
- **Bugs only real code finds:** edited trade dates were silently lost, and uploads posted to the live server from a developer's machine.

## Next Steps & Reflection

For an expert tool, the design is mostly visual and should read at a glance. Plain-sentence answers and clear hierarchy did more than any chart.

```dodont
labels: What worked | What I'd change
+ Building the direction on Home first
+ Designing in code, which caught real bugs
+ Listing cuts openly
- Keep the column filter and resize menus experts rely on
- Fix three tables that still scroll at 1024px
- Add Command-K to jump to any loan
```
