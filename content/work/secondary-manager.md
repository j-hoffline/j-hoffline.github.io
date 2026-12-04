---
title: "Building Secondary Manager, putting every alert one click from its fix"
headline: "Designing a modern web desk for mortgage secondary marketing"
path: /work/secondary-manager
subtitle: "I designed and built Secondary Manager, a web app that moves secondary marketing desks off dense, dated screens and onto one comprehensive, readable workspace."
tags: [Product Strategy, Data Visualization, Front-end Development]
role: "UX Engineer"
company: "Blue Loans"
timeline: "August 2022 - September 2024"
year: 2024
order: 12
card: /images/secmgr-home.webp
---

## Background & Problem

Secondary marketing desks need to answer one question: What needs action today?

The desk's existing tools buried that answer, used red for both "short" and "error", and lacked quality-of-life features for data entry.

How could we prioritize important information and build confidence in decision-making?

## Results

```stats
1 | click from an alert to the page that fixes it
15 | pages built on one shared component kit
Acquired | the company and product by our main competitor
```

## One question per page

I started by mapping the platform's 15 pages to the desk's work. They fell into five stages of a loan's life: bring in data, price and lock, hedge, sell, and review results. I grouped the navigation by those stages instead of one flat list.

Three learnings about the user's work shaped the design:

- The position is central, and is shown across the Home, Hedging and Rate Shock pages
- Tables are often just the starting point. Clear and intuitive linking provides context when the user needs it inside of a side panel, instead of opening in a new page
- Review and documentation are critical for tracking and making financial decisions, both of which are built into the platform's functionality

## A desk that's plain to read

Encompass, a Blue Loans competitor, covers the whole loan life cycle, and Optimal Blue and MCT go deep on hedging analytics. Their users rate Encompass 3.6 of 5 for ease of use on [Capterra](https://www.capterra.com/p/37038/Encompass360/reviews/), citing slowness and an "outdated User Interface".

Secondary Manager sits beside those systems instead of replacing them. It competes on being clear and safe to operate, which is why export to the loan origination system (LOS) is a core flow.

```dodont
+ State the answer plainly, in a sentence before any chart
+ Give each color one fixed meaning
+ Check every file before anything is sent
- Give every figure the same weight, burying important info
- Use red for both "short" and "error," making info unclear at a glance
- Send a file the moment it's picked, letting a wrong file reach the reports
```

## Designing each page around one answer

### Home

![The Home page](/images/secmgr-home.webp "“$2.4m short” leads, with a ruler and a Needs attention list that links each alert to its fix")

Home answers three questions in order: where do we stand, what changed and what needs attention. The sentence "Moved $4.1m since Nov 25, crossing from long to short" tells the story a number alone can't.

```decision
Decision: Write the answer as a sentence
Benefit: Read in one glance
Cost: Copy maintained alongside data
```

### Hedging

![The Hedging page](/images/secmgr-hedging.webp "Every hedge group sits on one shared scale, so the biggest exposure stands out before any table")

Blue means loans and long; amber means trades and short. Red and green are kept for good and bad, because being short isn't an error. The sign is always printed, so color is never the only cue.

```decision
Decision: Blue / amber, not green / red
Benefit: Readable for color-blind users
Cost: Breaks trading-floor habit
```

### File upload

![File upload review step](/images/secmgr-upload-review.webp "Files are matched to a source by name, and can be changed or removed before anything is sent")

One drop zone takes every upload. Wrong types, empty files and unmatched sources are caught first. The pipeline file always goes last, because it regenerates every report.

```decision
Decision: Review before sending
Benefit: No bad file reaches reports
Cost: One extra click
```

### Slotting

![Slotting as three numbered steps](/images/secmgr-slotting-steps.webp "Three numbered steps, with a fill bar showing how much of the commitment is used")
![Export review](/images/secmgr-export-review.webp "The review names the loans, commitment and total before anything goes to the LOS")

A plain "Are you sure?" doesn't say what will be sent. The review lists exactly what will change.

```decision
Decision: No Cancel while sending
Benefit: Honest about a final request
Cost: Users must wait it out
```

## Building it in code

I built and iterated on the design directly in code. A small design system and code components make it so every page inherits the same table, ruler, charts and side panel.

I also built the Node API that handles data calls from the React front end and connects to the Azure and SQL back end. 
