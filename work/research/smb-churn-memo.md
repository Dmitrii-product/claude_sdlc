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

### Shift coverage: build order, effort and ARR
Effort is what each step adds on top of the steps before it.

| Order | Variant | What this step adds | Effort | Accounts | ARR (split) | ARR covered so far |
|---|---|---|---|---|---|---|
| 1 | Shift swaps (two workers trade shifts) | The foundation every variant needs, plus the two-way trade | **L** | 4 | $13,350 | $13,350 |
| 2 | Give-away (to one named coworker) | Nothing new: the one-way version of a swap | **S** | 1 | $4,272 | $17,622 |
| 3 | Shift marketplace (post a shift; any eligible coworker claims it) | A board of offered shifts, alerts to everyone eligible, first claim wins | **M** | 3 | $19,758 | $37,380 |
| 4 | Open shifts (claim unassigned shifts) | Managers post unassigned shifts to the same board | **S** | 2 | $4,806 | $42,186 |
| — | Just "coverage" | Not ranked until we ask the 2 accounts which variant they meant | — | 2 | $8,010 | |

- **Step 1 builds the shared foundation.** Marco estimates the variants "share 70% of the plumbing (eligibility, approval, notifications)" (Slack line 81). It also depends on the Android push fix (WX-210, 11 points) and the overnight-overlap bug fix (WX-215).
- **Effort is my relative estimate, not engineering's.** No variant has an engineering estimate yet (WX-221 and WX-222 are unestimated). The sizes come from counting the new components each step needs (workbook, section C). Check them with Priya.
- **Why swaps first:** the most churned accounts (4) and the most current demand (6 tickets from 4 accounts).
- **Trade-off:** the marketplace has the most churned ARR, and all 3 of its accounts went to CrewCal, but it ships third. Making it step 2 would cover $33,108 after two steps instead of $17,622.
- **Manager approval applies to every variant.** 2 churned accounts and 3 current tickets ask for it (SUP-4453, SUP-4465, SUP-4482).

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
- **Make shift coverage the squad's Q1 focus, built in this order:** swaps, give-away, marketplace, open shifts. Get engineering estimates before committing dates. Record who initiated each change from day one; that unlocks the shared audit log with Platform.
- **Firm up the evidence before committing:**
  - Run exit calls with 3–5 of the 10 accounts. Blue Fin Poke said it would come back, so it's a win-back candidate.
  - Pull Jan–Sep tickets for all 22 accounts.
