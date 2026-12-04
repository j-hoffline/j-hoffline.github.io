---
title: "Leading the Commons Police pilot launch, catching usability issues before go-live"
headline: "Launching a new platform with the same values of transparency and accountability"
path: /commons/police
# The old Squarespace URL, still linked from the resume and LinkedIn: it forwards here.
redirectFrom: [/commons-work-1]
subtitle: "Years in the making, the Commons Police dashboard makes police data publicly accessible."
tags: [Research, Data Visualization, Mobile]
year: 2024
order: 10
card: /images/police-card-browser.webp
coverAlt: "The West Sacramento Police Commons home page in a browser"
---

## Background & Problem

I led the handoff of the project, supported developers during development, and conducted usability testing on the platform ahead of the go-live date, so the team could fix major usability issues in time.

Where did the new product's user experience work well and where could it be improved?

## Usability Findings: Structured organization and the first Commons map

### Seven dimensions organize the data

Police Data groups 25 measures into seven dimensions, such as Use of Force and Accountability. People browse by topic first, then pick a measure, instead of scanning one long list.

```ia
Police Data | 7 dimensions, 25 measures
# Trust, Legitimacy, and Community Engagement
- Officer-initiated stops
# Crime Reduction and Calls for Service
- Calls for service received (map)
- Response time from dispatch
- Response time from call
- Crimes reported (map)
- Crimes cleared
# Use of Force
- Events involving force
- Use of force incidents
- Sustained incidents with discipline
- Complaints alleging force
# Accountability
- Complaints reviewed
- Complaints sustained
- Sustained complaints with discipline
- Commendations
# Officer Wellness
- Overtime hours
- Average overtime shift
- Officers working overtime
- Officers who left
- Line-of-duty deaths
# Fiscal Responsibility
- Budget & spending
- Staffing
- Misconduct settlements
# Recruitment and Training
- Budgeted recruits
- Academy entrants
- Academy failures and dropouts
caption: Each dimension answers one kind of question about the department. Only measures with location data link to the map.
```

Tested users appreciated the structured navigation system, and task time showed that the bucketed organization allowed users to quickly find the data they were looking for.

![Police Commons map view on a laptop](/images/police-map.webp "The first map in Commons, with several chosen location data filters")

Tested users said the new map helped them see their community in a new way. However, they also said that it was hard to find.

### Secondary links lead people to the map

Using the feedback from usability testing, I designed secondary links that would provide users quicker access to the new data view. Measures with map data now show a "See Data on a Map" link on their card and in the explore view.

![A measure card with a See Data on a Map link](/images/police-map-link-card.webp "On a dimension page, the link sits under the trend line, one step from the map")

![The explore view with a See Data on a Map link](/images/police-map-link-explore.webp "In the explore view, the link sits beside the data range and group-by controls")

### Police data, now on mobile 

![Budget and spending on mobile](/images/police-mobile-1.webp "Budget figures stay large and readable on a phone")
![The map on mobile](/images/police-mobile-2.webp "The map view, sized for mobile")
![Race and ethnicity breakdown on mobile](/images/police-mobile-3.webp "Race and ethnicity breakdown as a donut chart")
