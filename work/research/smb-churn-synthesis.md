# SMB churn, Q3 2026: why accounts left

- **Question:** Why are SMB accounts churning?
- **Workbook:** [`smb-churn-q3-2026.xlsx`](smb-churn-q3-2026.xlsx). Its tabs are Summary, Churn by category, Evidence check, Price check, Ticket corroboration, Data issues, and Method & sources.
- **Scope:** all 22 accounts in `inbox/research/churn-reasons-q3-2026.csv`, cancelled between 2026-07-03 and 2026-09-30. They have 1–12 locations each, below the 25+ Business tier, so all 22 count as SMB. Together they represent **$81,576 ARR lost**.
- **Method:** each account is assigned to one of your five categories, based on the main reason given in its CS note. Further reasons are recorded as "secondary". The original picklist value stays in its own column. Each assignment is then checked against the sources you named.

## Results by category

| Category | Accounts | % accts | ARR lost | % ARR |
|---|---|---|---|---|
| Not satisfied with product | 10 | 45% | $63,012 | 77% |
| — lack of features | 5 | | $29,904 | |
| — competitor has better software | 5 | | $33,108 | |
| — bugs | 0 | | $0 | |
| Price | 5 | 23% | $9,480 | 12% |
| Can't influence (closed ×3, acquired ×1) | 4 | 18% | $6,744 | 8% |
| Service | **0** | 0% | $0 | 0% |
| Other (poor adoption / onboarding) | 3 | 14% | $2,340 | 3% |
| **Total** | **22** | | **$81,576** | |

The math: ARR lost is the `arr_lost_usd` column summed by category. All 22 ARR values equal locations × list price × 12, where list price is Starter $39 or Pro $89 (CLAUDE.md line 15).

## Key findings

**1. Most churned ARR (77%) comes from missing shift-change features: workers can't swap, give away or pick up shifts in the product.**
- **What the CS notes name:** 10 accounts ($63,012) each name a swap, give-away, open-shift, marketplace or coverage capability. These are all Pro accounts with 3–12 locations.
- **Lack of features (5 accounts):**
  - Blue Fin Poke: "Wanted shift swaps with approval. Said they'd come back if we build it." (line 5)
  - Golden Crust Pizza: "Wanted workers to give away shifts with manager approval." (line 13)
  - Daily Grind Cafe: "Swaps + open shifts." (line 16)
  - Lime & Salt: "Coverage: 'still texting everyone'." (line 8)
  - Fresh Market Co: "Coverage + audit history of changes (Portland predictive scheduling)." (line 20)
- **Current customers ask for the same thing.** 16 support tickets from 7 current accounts request it, for example SUP-4453: "Can a worker offer their shift to others and I just approve? We lose hours every weekend texting." This shows the need exists. It does **not** prove why these specific accounts left (see the Evidence check section).
- **Confidence: medium.** The pattern is consistent, but there is one source per account (CS notes), and per-client ticket checks were impossible.

**2. Half of the product churn ($33,108, 5 accounts) went to one competitor, CrewCal, for its shift-swapping feature.**
- **Metro Mart Express:** "their 'shift marketplace' means managers stop texting for coverage" (line 3)
- **Sprout Salads:** "Shift marketplace demo won it" (line 10)
- **Iron Temple Gym:** "Cited open shifts + swaps" (line 6)
- **Pure Barre Westside:** "Instructors trade classes" (line 18)
- **Spin City Cycling:** "Shift marketplace + cheaper" (line 23)
- **What the cross-check showed:**
  - Sprout Salads is confirmed by Sales. Tom's Slack message (line 33) lists it among deals lost to CrewCal's "Shift Marketplace", and `crewcal.md` line 26 says "Price was secondary."
  - **There is a date conflict for Metro Mart (cancelled Jul 8) and Iron Temple (cancelled Jul 21).** `crewcal.md` line 10 says the marketplace "launched Aug 2026". Either the launch date is wrong, or these notes were written with hindsight.

**3. Price is a smaller reason, and the evidence for it is weak.**
- **Size:** 5 accounts, $9,480 (12% of churned ARR).
- **Only 1 of the 5 names a competitor:** Peak Climbing went to TeamTable ("Cheaper, bundled with payroll."). The loss itself is confirmed by `teamtable.md` line 7, but "cheaper" can't be checked: TeamTable doesn't sell scheduling on its own (line 4), so there's no price to compare.
- **For the 2 single-location Starter accounts, CrewCal would cost more, not less.** Its minimum is $49/mo (`crewcal.md` line 7), above our $39 Starter price. Corner Scoop went back to a spreadsheet; Taco Libre named no competitor.
- **Burger Barn's reason is its own budget, not our price** ("Budget cuts.").
- **Northside Liquor's note has no price detail at all** ("Downgraded then cancelled.").
- **Competitor cheaper as a second reason:** Iron Temple ("~15% lower") and Spin City ("cheaper"). This direction is plausible. For a Pro account, CrewCal at $3.50 per active employee is cheaper unless the account has more than 152 (6 locations) or 127 (5 locations) active employees. The size of the gap can't be checked without real headcounts (see the Price check tab).

**4. There is no evidence of churn caused by poor service.**
- No CS note mentions service quality or something Sales promised.
- Ticket history for the churned accounts can't be checked (see Evidence check).
- 0 of the 44 current tickets complain about service.
- Two things are worth watching, but neither is linked to churn:
  - 4 tickets are follow-ups on unresolved issues (SUP-4469, 4471, 4480, 4487). The export has no status or response-time fields, so I can't tell whether service was slow.
  - Our pricing page promises Business-tier SSO and audit features that aren't built (CLAUDE.md line 16). That is a possible overpromise risk. **Nothing in the data links any churn to it.**

**5. Single-location and Starter churn is mostly outside product's control.**
- All 8 Starter accounts ($4,680, 6% of churned ARR) left because they closed (3), on price (2), or over adoption (3).
- **None of them cited product features.** Aisha's view is the same ("Single-location churn is mostly price/closure", Slack line 44), though she isn't an independent source, because her team wrote the CS notes.

**6. Bugs are not a primary churn driver in this data.**
- **Only mention:** Lime & Salt, as a secondary reason: "Also Android notifications."
- **The bug is real today:** 5 current tickets, and Android push delivery is "down to 91% (was 97% in August)" (Slack line 54).
- **But it got worse after this account left.** Lime & Salt cancelled Aug 4, and weekly metrics show 97.2% delivery in the week of Aug 24. Its role in this churn is unproven.

## Evidence check: what I could and couldn't verify

| Check you asked for | Result |
|---|---|
| Lack of features → that client's support tickets | **Not possible for any client.** The ticket export covers 2026-10-01 to 11-13, after the last cancellation, and **0 of 22** churned accounts appear in it. I checked only whether current customers raise the same needs (they do, see finding 1). |
| Price → competitor research | Peak Climbing: loss confirmed, "cheaper" unverifiable. Corner Scoop and Taco Libre: CrewCal would cost **more**. Iron Temple and Spin City: CrewCal cheaper is plausible, size unknown. Burger Barn and Northside Liquor: no competitor named. |
| Service → support tickets | No account is in this category. No service complaints in tickets; churned accounts can't be checked. |
| Competitor better software → competitor research | 1 confirmed (Sprout Salads), 2 partly supported, 2 date conflicts. |

The verdict tally across all 22 accounts is:
- 1 confirmed by a second source
- 3 partly supported
- 3 data conflicts
- 11 not verifiable
- 4 needing no check

Most reasons rest on a single CS note.

## Data issues found

1. **Ticket export and churn period don't overlap.** Because of this, no churned account can be checked against tickets.
2. **No churned account was interviewed,** and the NPS data has no account IDs, so neither can be linked to these accounts.
3. **CrewCal's marketplace launch date** conflicts with two July churn notes.
4. **Northside Liquor:** the note says "Downgraded", but ARR is booked at the Pro price ($2,136). At Starter it would be $936, so ARR lost may be overstated by $1,200.
5. **The picklist values "Switched to competitor" and "Missing feature" hide the actual reason.** 2 of the 5 "Price" picklist entries have no price detail in the note.
6. **CrewCal pricing was captured in Nov 2026,** after the churn period. The "% cheaper" figures disagree with each other: CS note ~15%, `crewcal.md` 15–25%, and a company-average-headcount estimate of ~45%.

## Recommendations

1. **Treat shift give-away and swaps with manager approval for multi-location Pro accounts as the main churn lever** (findings 1 and 2). It is the only reason with volume ($63K, 77% of churned ARR) and a matching current-customer signal. Blue Fin Poke said it would come back if we build it, so it is a win-back candidate.
2. **Don't respond on price yet** (finding 3). First, get real headcounts or competitor quotes for Iron Temple and Spin City. The current price evidence wouldn't hold up in a pricing review.
3. **Fix the evidence pipeline before the Q4 review:**
   - Pull Jan–Sep 2026 tickets for these 22 accounts.
   - Add structured churn fields: feature requested, competitor, competitor price quoted.
   - Run 3–5 exit interviews with product-churn accounts.
4. **Ask PMM (Owen) for CrewCal's release history** to resolve the date conflict (data issue 3).

## Open questions and judgment calls for you

These are your calls; I left them in the categories the CS notes point to.

- **Peak Climbing: Price or Product?** The CS note says "cheaper" first; Sales says "bundled with payroll".
- **Burger Barn: Price or Can't influence?** The reason given is the customer's own budget cuts.
- **Poor adoption (3 accounts): Other or Service?** There is no service complaint on record.
- **SMB definition:** I treated every account under 25 locations as SMB. If you use a narrower cut, the Summary tab updates when you filter the Churn tab.
