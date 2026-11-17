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
| 1 | Shift marketplace (worker posts a shift, coworkers claim it) | 3 | $19,758 | **Yes** |
| 2 | Shift swaps between workers | 4 | $13,350 | **Yes** |
| 3 | "Coverage" (the note doesn't say which feature) | 2 | $8,010 | **Yes** |
| 4 | Audit history of schedule changes | 1 | $6,408 | **Shared**: Platform stores it; we record and export the events |
| 5 | Open shifts | 2 | $4,806 | **Yes** |
| 6 | Shift give-away with manager approval | 1 | $4,272 | **Yes** |
| 7= | Android notifications (bug) | 1 | $1,602 | **Yes** |
| 7= | Payroll bundled with scheduling | 1 | $1,602 | **No** (Integrations / company-level) |

Gaps 1, 2, 3, 5 and 6 are one need: shift coverage. Together they cover all 10 accounts and **84% of product-driven ARR**. **87% of product-driven ARR is fully ours to build**, 11% is shared with Platform, and 3% belongs to another team.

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
- **Make shift coverage the squad's Q1 focus.** Start with give-away and swaps with manager approval, then build the marketplace and open shifts on the same foundation. Record who initiated each change from day one; that unlocks the shared audit log with Platform.
- **Firm up the evidence before committing:**
  - Run exit calls with 3–5 of the 10 accounts. Blue Fin Poke said it would come back, so it's a win-back candidate.
  - Pull Jan–Sep tickets for all 22 accounts.
