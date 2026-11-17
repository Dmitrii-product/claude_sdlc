# Memo: Why we lost SMB customers in Q3, and what's ours to fix

**To:** Daniel Okafor (VP Product) · **From:** PM, Workforce Experience · **Date:** 2026-11-17
**Data:** [`smb-churn-q3-2026.xlsx`](smb-churn-q3-2026.xlsx), tabs *Product gaps ranked* and *Product gaps by account*

## Bottom line
22 SMB accounts churned in Q3, taking **$81.6K ARR**. **77% of that ARR ($63.0K, 10 accounts) left over one product gap: when a worker can't make a shift, there's no way to get it covered inside ShiftNest.** Every one of those 10 accounts names this gap, and it is my squad's scope. Price, closures and poor adoption explain the rest. Nothing in the data points to service as a cause.

## Churn breakdown
| Reason | Accounts | ARR lost | Share |
|---|---|---|---|
| Product gaps | 10 (all Pro, 3–12 locations) | $63,012 | 77% |
| Price | 5 (1 names a competitor) | $9,480 | 12% |
| Can't influence (closed, acquired) | 4 | $6,744 | 8% |
| Poor adoption | 3 (all Starter) | $2,340 | 3% |
| Service | 0 | — | — |

## Product gaps ranked by influence
Influence = each account's ARR split evenly across the reasons in its churn note.

| # | Gap | Accounts | ARR (split) | Our squad? |
|---|---|---|---|---|
| 1 | **Shift coverage:** any in-app way to get a shift covered when a worker can't make it | 10 | $50,196 (84%) | **Yes** |
| 2 | Audit history of schedule changes | 1 | $6,408 (11%) | **Shared**: Platform stores it; we record and export the events |
| 3= | Android notifications (bug) | 1 | $1,602 (3%) | **Yes** |
| 3= | Payroll bundled with scheduling | 1 | $1,602 (3%) | **No** (Integrations / company-level) |

Percentages are shares of product-driven ARR ($59,808). The 10 coverage accounts lost $63,012 in total. **87% of product-driven ARR is fully ours to build**, 11% is shared with Platform, and 3% belongs to another team.

### Shift coverage, broken down by priority
Priority is based on the same ARR split as the table above. Two accounts (Iron Temple, Daily Grind) named two variants each.

| Priority | Variant | What it means | Accounts | ARR (split) | Share of coverage |
|---|---|---|---|---|---|
| 1 | Shift marketplace | A worker posts a shift they can't work; any eligible coworker claims it | 3 | $19,758 | 39% |
| 2 | Shift swaps | Two workers trade shifts | 4 | $13,350 | 27% |
| 3 | Open shifts | Unassigned shifts that eligible workers can claim | 2 | $4,806 | 10% |
| 4 | Give-away | A worker hands a shift to one named coworker | 1 | $4,272 | 9% |
| — | Just "coverage" | Variant not named. Not ranked until we ask the 2 accounts | 2 | $8,010 | 16% |
| | **Total** | | **10 distinct** | **$50,196** | |

- **Manager approval applies to every variant.** 2 churned accounts asked for it, and so do 3 current tickets (SUP-4453, SUP-4465, SUP-4482).
- **Priorities 1 and 2 depend on how each churn note was worded.** Current customers ask for swaps most (6 tickets from 4 accounts); no ticket uses the word "marketplace".
- **It's one build.** Marco estimates the variants "share 70% of the plumbing (eligibility, approval, notifications)" (Slack line 81).

## Evidence
- **Churn notes name the gap directly.** For example: "Wanted shift swaps with approval. Said they'd come back if we build it." (Blue Fin Poke, churn file line 5)
- **5 of the 10 went to CrewCal for this feature.** Sprout Salads is independently confirmed by Sales (Slack line 33; `crewcal.md` line 26: "Price was secondary.").
- **Current customers ask for the same thing.** 16 support tickets from 7 accounts. A manager with 4 locations said: "Let them swap. Honestly. They're adults. But I need to approve it" (interview 01, line 20).
- **It's a multi-location problem.** All 8 Starter churns are non-product. A single-location owner said: "I don't need an app for that." (interview 04, line 9)

## Reservations
1. **Each account has one source:** a CS-written note. Only Sprout Salads is confirmed by a second source.
2. **No churned account could be checked against support tickets.** The ticket export starts Oct 1, after all 22 cancellations.
3. **Two July cancellations don't fit the competitor timeline.** Metro Mart and Iron Temple cite CrewCal's marketplace, but our competitor notes say it launched in August.
4. **The even split of ARR is an assumption.** Two "coverage" notes ($16K ARR) don't say which feature the customer wanted. Price was a second reason for 3 accounts.
5. **Small sample:** 22 accounts in one quarter.

## Recommendation
- **Make shift coverage the squad's Q1 focus.** Start with what priorities 1 and 2 share ($33K): a worker offers a shift to anyone eligible, or trades it with a coworker, and the manager approves. Add open shifts on the same foundation next. Record who initiated each change from day one; that unlocks the shared audit log with Platform.
- **Firm up the evidence before committing:**
  - Run exit calls with 3–5 of the 10 accounts. Blue Fin Poke said it would come back, so it's a win-back candidate.
  - Pull Jan–Sep tickets for all 22 accounts.
