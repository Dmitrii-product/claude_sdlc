# Intent: Hand off a shift

- **Originator:** PM, Workforce Experience · **Product owner:** PM, Workforce Experience · **Date:** 2026-11-17 · **Status:** draft
- **Builds on:** [`work/research/smb-churn-memo.md`](../research/smb-churn-memo.md) · **Next:** `work/specs/hand-off-a-shift-spec.md` (Design stage: product side) and `openspec/changes/add-shift-handoff/` (Design stage: system behavior)
- **Name in the product:** "Give away a shift". `policy-ux-writing` says to use workers' words and avoid "marketplace", "transfer" and "reassignment". "Hand off" is the internal name only.

## Problem
When a worker can't make a shift, the hand-off happens outside ShiftNest, by text to the manager or in a group chat the manager isn't in. This causes four problems:
- **Lost evenings:** the manager spends their evenings finding someone to cover.
- **A wrong schedule:** the schedule in ShiftNest stops matching who actually works.
- **Unfair blame:** the original worker is still on the hook if the replacement doesn't show.
- **No proof:** nobody can later show who asked for the change.

This is the main product reason multi-location customers leave, and it's the feature our main competitor wins deals with.

## Evidence
| Signal | Source | Strength |
|---|---|---|
| 10 of 22 Q3 churned accounts ($63,012, 77% of churned ARR) name a shift-coverage gap. 4 of them ask for exactly this hand-off, as "give-away" or "marketplace" ($24,030, ARR split as in the memo). | `churn-reasons-q3-2026.csv` lines 3, 10, 13, 23; `smb-churn-memo.md` | Medium: one CS-written note per account |
| "Wanted workers to give away shifts with manager approval." | Churn line 13 (Golden Crust Pizza) | Medium |
| "Ops manager said their 'shift marketplace' means managers stop texting for coverage." | Churn line 3 (Metro Mart Express → CrewCal) | Medium. Cancelled before CrewCal's stated launch (`crewcal.md` line 10) |
| Sprout Salads' renewal was lost when CrewCal's "Shift Marketplace" came up in the demo | Slack line 33; `crewcal.md` line 26 | Strong: Sales confirms it independently |
| "Can a worker offer their shift to others and I just approve? We lose hours every weekend texting." | SUP-4453 (Tandoor Express) | Current customer |
| Give-away / "drop shift" requests from 3 current accounts | SUP-4420, SUP-4489 (Bao Down), SUP-4453 (Tandoor Express), SUP-4499 (Casa Verde) | Current customers |
| "Let them swap. Honestly. They're adults. But I need to approve it, or at least see it, and it should stop them going into overtime. And if nobody takes it, tell me with enough time." | Interview 01, line 20 (GM, 4 locations) | Interview |
| "yeah if it was easy. like I post it, someone takes it, Maria says ok" | Interview 06, line 9 (line cook) | Interview |
| "the problem is when you swap and then the other person doesn't show, it's still on you. My name is still on the schedule." | Interview 03, line 9 (shift lead); same complaint in NPS N-1010 | Interview + survey |
| 10 distinct NPS comments about swaps or coverage. 9 come from accounts with 10+ locations; 9 are detractors (score ≤ 6). | `nps-q3-2026.csv`: N-1002, 1004, 1008, 1010, 1011, 1016, 1021, 1026, 1029, 1034. N-1025 is left out because it duplicates N-1004. | Survey |
| Counter-signal: "No. My team is nine people. If someone can't come, they call me, I call someone. Two minutes. I don't need an app for that." | Interview 04, line 9 (owner, 1 location) | Interview |

## How competitors do it
| | CrewCal "Shift Marketplace" | TeamTable | What it means for us |
|---|---|---|---|
| Flow | "Workers post shifts they can't work to a marketplace; eligible coworkers can claim them" (`crewcal.md` line 12) | A "request to trade" between two named workers (`teamtable.md` line 5) | Post-and-claim is what wins deals against us. A two-way trade isn't needed to compete. |
| Approval | Auto-approve when same role and no overtime, or require approval (line 13); approval on mobile and web (line 22) | Manager approves on web only (line 5) | Approval on web **and** mobile from day one (policy N3) |
| Who is eligible | "role match + overtime. No qualification/certification checks." (line 20) | Not documented | **Edge for us:** we already store roles and qualifications (line 32). Interview 05 line 13: "Pharmacists can't swap with cashiers, obviously, and people try." |
| Record of the change | Claims "Every change is logged", but the trial shows only an activity feed with no export (line 16); no "initiated by" flag (line 23) | Not documented | **Edge for us:** record who initiated each change (policies C1, C2). Interview 02 line 21: "If your app is the place where swaps happen, your app becomes my compliance record." |
| Reach | Pickup across locations (line 14) | Strong in 1–3 location businesses (`teamtable.md` line 6) | Cross-location later |
| Notifications | Push + SMS; SMS costs extra, $0.02 per message (lines 15, 21) | Not documented | Push, in-app and web. No paid SMS. |
| Default | On by default (line 19) | Not documented | Open question for us (see below) |

## Desired outcome
Hand-offs happen inside ShiftNest, so the schedule stays right without the manager's evenings.

- **Leading indicators (measurable in a beta):**
  - Share of after-publish shift changes made through a hand-off. Baseline: 0, because it isn't possible today.
  - Schedule edits made after publishing, per location per week, should go down. Baseline: about 5.2 (`weekly-metrics.csv`, weeks of Oct 19 – Nov 9: 5.16–5.25).
  - Time to fill a shift. Becomes measurable for the first time (`company/metrics.md`).
  - Share of offered shifts that are taken and approved before the shift starts.
- **Guardrails:**
  - No-show rate should not get worse. Baseline: about 3.1% (same weeks: 2.97–3.23%).
  - Zero approved hand-offs that put a worker over their weekly hour limit (policy C4).
- **Lagging indicators:**
  - Monthly logo churn, 2.6% → 2.0% (Q1 OKR). A beta can't prove this.
  - Worker weekly-active rate, about 41%, excluding the week of Oct 12 (analytics outage, Slack line 71).
- **Targets:** set in the spec once engineering has estimated the work. There's no basis for numbers yet.

## Who it's for (and not for)
- **Primary:** managers and hourly workers at multi-location Pro accounts. All 10 product-related churns were Pro accounts with 3–12 locations.
- **Secondary:** operations and compliance leads who need a record of who changed what (interview 02).
- **Must not burden:** single-location owners with small teams (interview 04). None of the 8 Starter churns was about the product.

## Constraints and known risks
- **Policies** (`.claude/skills/policy-*`):
  - **C1, C2:** record every hand-off, marking it as employee-initiated.
  - **C3:** the coworker accepts explicitly; no silent reassignment.
  - **C4:** the approver sees any overtime before approving; nothing is ever auto-approved into overtime.
  - **C7:** there's no "minor" flag in the data model, so this needs flagging to Nadia.
  - **P1:** coworkers see only first name, last initial and role; no phone numbers or hours.
  - **P2:** a reason is never required.
  - **N1:** notify only the people affected.
  - **N3:** a pending approval must reach the manager on a channel they actually use (web and mobile) before it expires.
  - **N4:** batch non-urgent alerts.
- **Dependencies:**
  - **Android push migration (WX-210):** Android delivery is down to 91% (Slack line 54).
  - **Overnight-overlap bug (WX-215):** checking who is eligible relies on the overlap check (SUP-4445, 4455, 4471, 4480).
  - **Platform's shared audit table** for the change record (Slack line 20).
- **Capacity:** Ana Lima is the only mobile engineer (`team.md` line 12). There's no engineering estimate yet (backlog WX-221: "?").
- **Riskiest assumption: managers approve in time, and coworkers take offered shifts instead of using the group chat.** If approvals sit, offers expire and the original worker still has to go in.
- **Evidence risk:** two July churn notes cite CrewCal's marketplace before its stated August launch.

## Options considered
1. **Hand off a shift (chosen).** The worker offers a shift to eligible coworkers, the first to accept takes it, and the manager approves.
   - Covers give-away and the core of what CrewCal sells: $24,030 by name. That rises to as much as $45,390 if the "swap" and "coverage" notes also meant a hand-off.
   - Matches how current users describe the need (interviews 01 and 06, SUP-4453).
   - Builds the shared foundation for every later step.
2. **Two-way swaps first.** Not now. It's the hardest piece, because both shifts have to move together, and no churn note or ticket clearly needs a true trade.
3. **Manager-posted open shifts first.** Next step, on the same foundation. It carries less churned ARR ($4,806) but supports the worker-engagement OKR.
4. **A full CrewCal-style marketplace** (a board to browse, auto-approve rules, pickup across locations, SMS). Too big for v1; parts of it become later steps.
5. **Manager broadcast only** (SUP-4436: "send a shift to everyone who's available"). This keeps the work on the manager. Every change stays employer-initiated (policy C2), so there's no compliance record.

## Open questions
| Question | Who answers | Blocks the spec? |
|---|---|---|
| Always require approval, or allow auto-approve rules (same role, no overtime) like CrewCal? Interview 01: "or at least see it". | PM + 3–5 customers | Yes |
| When does an offer expire, and who is told before it does? ("tell me with enough time") | Design (Marco) | Yes |
| Offer to everyone eligible, let the worker pick one person (interview 03), or both? | Design | No |
| Which plans get it switched on by default, without burdening single-location owners? | PM + Sales | No |
| Can we enforce hour limits for minors (policy C7)? | Legal (Nadia) + Engineering | Yes |
| Do customers' "swap" requests mostly mean a one-way hand-off? | PM: exit calls. Blue Fin Poke: "Said they'd come back if we build it." | No, but it shapes later steps |
| How much work is it, and when? | Engineering (Priya) | Yes, for planning |

## Out of scope for v1
- Two-way swaps
- Manager-posted open shifts (the next step)
- A board of all offered shifts; pickup across locations
- Auto-approve rules, unless the first open question decides otherwise
- SMS notifications
- A change-history screen and export, shared with Platform (the record itself is captured from day one)
- The predictive-scheduling premium flag (policy C5)
