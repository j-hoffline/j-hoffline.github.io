---
title: "Auditing and improving the Commons mobile site, now half of all traffic"
headline: "Mobilizing access to criminal justice data"
subtitle: "Mobile visitors were leaving the Commons dashboard within a minute. I audited the mobile site and redesigned it around established mobile patterns."
path: /commons/mobile
# The old Squarespace URL, still linked from the resume and LinkedIn: it forwards here.
redirectFrom: [/commons-work-1-2]
tags: [Mobile, Information Architecture, Research]
year: 2023
order: 13
card: /images/mobile-nav-closed.webp
coverAlt: "Illustration of a desktop layout beside a phone layout"
---

## Background & Problem

On the Commons dashboard, mobile visitors spent under a minute on the site on average, and 56% left without visiting another page. The site hadn't been designed mobile-first, and it showed. 

How could we provide a mobile experience that invited users to explore?

## Results

```stats
50% | of all traffic now comes from mobile
Longer | engaged sessions on mobile
25% | mobile bounce rate after the redesign, down from 56%
```

After the changes shipped, we ran usability research to measure their impact. People found the site easy to read, navigate and engage with.

## Internal usability audit

After seeing that our site analytics showed a 56% bounce rate for mobile uesrs, I audited the mobile site to build an inventory of usability issues. Then I worked with my team to pick the most pressing ones for the MVP.

Many fixes meant applying established mobile patterns:

- A collapsible navigation menu for the core page links
- Responsive layouts for text and image content
- A clear hierarchy of page controls on small screens

## Rebuilding the experience for mobile

I brought a mobile-first mindset to designing the Commons experience, which meant establishing the systems with my team that would enable creating the experience users expect. 

### Navigation folds into a menu

![Commons home page on desktop](/images/mobile-nav-desktop.webp "Desktop: every section sits in a bar across the top")

![Commons home page on a phone](/images/mobile-nav-closed.webp "On a phone, the same links fold behind one menu button")
![Mobile menu open](/images/mobile-nav-open.webp "The menu opens full screen, with the current page highlighted")

### Tabs become a dropdown

![Case Flow chart with tabs on desktop](/images/mobile-caseflow-desktop.webp "Desktop: three tabs switch how cases received are broken down")

![Case Flow dropdown open on a phone](/images/mobile-caseflow-dropdown.webp "On a phone, the three tabs become one dropdown that fits the screen")
![Race Representation selected on a phone](/images/mobile-caseflow-race.webp "Picking an option swaps the chart in place, below the same total")

### Long charts scroll sideways

![Policy goal chart on desktop](/images/mobile-goal-desktop.webp "Desktop: the full eight years of the policy goal fit on one screen")

![Policy goal on a phone](/images/mobile-goal-chart.webp "On a phone, the goal and its latest figure come first")
![Scrolling the policy goal chart on a phone](/videos/mobile-goal-chart-scroll.mp4 "The chart keeps a readable scale and scrolls sideways, with a prompt to drag")

### Side-by-side comparisons stack

![County Information on desktop](/images/mobile-county-desktop.webp "Desktop: Yolo County and California sit side by side")

![Race and ethnicity on a phone](/images/mobile-county-race.webp "On a phone, the county comes first and California stacks below it")
![Poverty indicators on a phone](/images/mobile-county-poverty.webp "Each figure keeps its label, so the stacked charts still read on their own")
