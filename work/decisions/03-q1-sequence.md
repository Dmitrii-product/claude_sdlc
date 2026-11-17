# Decision: In Q1 Workforce builds hand-offs first; audit-log capture for Harbor Foods only if it fits; no to the Brightside report

- **Date:** 2026-11-17 · **Decider:** Daniel Okafor (VP Product), on the PM's proposal; Priya Nair for the sprint order (D1)
- **Consulted:** Priya Nair, Raj Patel, Aisha Karim, Tom Reyes, Marco Rossi · **Informed:** Hannah Berg, Grace Liu, Owen Murphy, Integrations PM
- **Status:** proposed
- **Builds on:** [roadmap](../roadmap.md), [hand-off spec v0.5](../specs/hand-off-a-shift-spec.md), [churn memo](../research/smb-churn-memo.md)
- **Linear:**
  - [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7)
  - [Schedule change history (audit)](https://linear.app/happyfannybear/project/schedule-change-history-audit-94dd59351ce9)
  - [Open shift board](https://linear.app/happyfannybear/project/open-shift-board-60a69a39e752)

## Context
In one week, four people asked Workforce for Q1 commitments (`inbox/slack/slack-export-nov-2026.md`):

| Who | Ask | Source |
|---|---|---|
| Hannah (CEO) | Commit to an audit log of every schedule change for Harbor Foods (~$310K ARR, 58 locations, "mostly WA + OR + Chicago"), who want to sign by end of January | Slack lines 10–14 |
| Tom (Sales) | "Even a basic version I can demo" of swaps in Q1. 3 deals lost when CrewCal's marketplace came up. | Slack lines 33–34 |
| Aisha (CS) | A clear answer for Brightside's department labor report ($41K ARR, renews in March), "even if it's no" | Slack line 47 |
| Priya (EM) | One full sprint for Wei + Ana on the Android push migration "before we start anything big" | Slack line 55 |

Daniel asked for a proposal "by Friday" (Slack line 17, Nov 9). That Friday, Nov 13, has passed, so this is overdue. Sprint 24 planning is Mon Nov 23.

**The asks are linked, not separate.** Three of the four are one chain:
1. **Push fix → hand-offs.** "Swaps without reliable push = workers request a swap, manager never sees it, it expires." (Ana, Slack line 58).
2. **Hand-offs → Tom's demo.** What Tom calls swaps is the hand-off feature, "Give away a shift" (spec v0.5).
3. **Hand-offs → Hannah's audit log.** The "initiated by employee" part "only exists if the employee does the change *in the product*. Today they do it in WhatsApp." (Raj, Slack line 26).

Aisha's ask is outside the chain. Labor cost reporting belongs to Integrations (`inbox/planning/roadmap-current.md` line 27; interview 05, PM note).

**Harbor Foods' locations hit a v1 limit.** Their locations are "mostly WA + OR + Chicago" (Slack line 10). Locations under rest-between-shifts rules (e.g. Seattle, Oregon, Chicago) stay out of the hand-off rollout until Legal answers L2 and a later version adds the rule (spec section 10, L2; section 13.2).

**Capacity** (full math in the [roadmap](../roadmap.md#capacity-check-rough-pm-math)):
- **Team pace:** (31 + 27 + 29) / 3 = 29 points per sprint. Sprint 23 is a forecast. Per engineer-day: 29 / 40 = 0.725, so 1 engineer-week = 5 × 0.725 ≈ 3.6 points (`inbox/planning/team-capacity.md`).
- **Sprint 24:** 8 days (Thanksgiving). Sam is on-call at ~50%; Ana has PTO Dec 3–4, so 6 days.
- **Wei** has 8 × 0.725 ≈ 5.8 points in sprint 24, but his FCM part is 8–10 points (Slack line 61). The migration needs sprints 24 **and** 25; target done Dec 18.
- **Ana** (the only mobile engineer) has ~26 points queued before hand-offs and ~50–53 points of capacity to the end of Q1 after buffer. Hand-offs add 15–22 points of mobile work (assumption: 40–60% of the 37 shared points).
- **Hand-offs:** 69 points ≈ 19 engineer-weeks across the team.

## Options
Costs are in engineer-weeks at 3.6 points each. "?" means no estimate exists.

**A. Yes to all four in Q1**
- **Pros:** everyone hears yes.
- **Cons:**
  - doesn't fit: Ana is the bottleneck;
  - the report isn't our pod's;
  - the full audit log competes with Sam's hand-off backend work;
  - we'd likely miss everything.
- **Cost:** FCM 3 + hand-offs 19 + full audit log ? + report (Integrations')
- **Impact on OKRs:** puts all three at risk.

**B. Audit log first, then hand-offs**
- **Pros:** the strongest story for Harbor Foods.
- **Cons:**
  - the log has no employee-initiated changes until hand-offs exist (Raj);
  - the hand-off beta moves to Q2;
  - the churn gap waits.
- **Cost:** FCM 3 + audit ? → then hand-offs 19
- **Impact on OKRs:**
  - Win upmarket: partly;
  - Keep SMB customers: slips to Q2+.

**C. Push fix → hand-offs; audit capture alongside, only if the estimate fits; history and export in Q2 (recommended)**
- **Pros:**
  - follows the dependency chain;
  - uses spare web and backend capacity (Jonas), not Ana;
  - the Q2 history includes Q1 changes.
- **Cons:**
  - Harbor gets no history screen in Q1;
  - capture is unestimated.
- **Cost:** FCM 3 + hand-offs 19 + capture ? (Jonas, Sam reviews)
- **Impact on OKRs:**
  - Keep SMB customers: beta in Q1, churn effect in Q2;
  - Worker app as a habit: beta accounts only;
  - Win upmarket: a dated commitment plus data from Q1.

**D. Push fix → hand-offs; no audit work in Q1, dated commitment only**
- **Pros:** simplest; least risk to the beta.
- **Cons:**
  - the weakest answer for Harbor;
  - the history starts only when capture ships.
- **Cost:** FCM 3 + hand-offs 19
- **Impact on OKRs:** Win upmarket depends on Harbor accepting a date.

## Decision and rationale
**Proposed: option C, falling back to D** if Priya's and Raj's estimate for audit capture (DMI-34) would move the hand-off beta.

**The sequence**

| When | What | Who |
|---|---|---|
| Sprint 24 (Nov 23 – Dec 4) | FCM migration starts; availability editor carry-over (WX-201, WX-204) | Wei; Ana |
| Sprint 24 (Nov 23 – Dec 4) | Overnight-overlap bug (WX-215) | Sam (on-call) |
| Sprint 24 (Nov 23 – Dec 4) | Hand-off design and timings (WX-315) | Marco |
| Sprints 25–26 (Dec 7 – Jan 1) | FCM done by Dec 18; WX-212 finished | Wei + Ana |
| Sprints 25–26 (Dec 7 – Jan 1) | Hand-off event log (WX-301) | Sam |
| Sprints 25–26 (Dec 7 – Jan 1) | Manager email (WX-311) after FCM | Wei |
| Sprints 25–26 (Dec 7 – Jan 1) | Estimate audit capture | Priya + Raj |
| Sprints 27–30 (Jan 4 – Feb 26) | Hand-off build, phase 0 internal, then **closed beta mid-Feb to early Mar** | Whole pod |
| Sprints 27–30 (Jan 4 – Feb 26) | Audit capture, if C | Jonas |
| Sprints 31–32 (Mar 1 – 26) | Closed beta results; RN upgrade (WX-225) | Pod; Ana |
| Sprints 31–32 (Mar 1 – 26) | WX-216, if Ana has room (else Q2) | Ana |

**Why**
- **Evidence:** shift coverage is the biggest product reason for SMB churn: 10 of 22 Q3 churns, $63,012, 77% of churned ARR (`work/research/smb-churn-memo.md`). It's also what Sales loses deals on (Slack line 33).
- **Dependencies:** the order follows the chain. Push must work before hand-offs ship; hand-offs must exist before an audit log can show employee-initiated changes.
- **Capacity:** audit capture is web and backend work, which has room. Hand-offs are limited by Ana, so nothing else goes on Ana's queue before the hand-off mobile work.

**Every yes has a cost**

| Yes to | What it costs |
|---|---|
| **Priya:** push fix first | About 2 sprints of Wei and 3 points of Ana before hand-off notifications. No hand-off mobile work before January. Nuance: Sam and Marco start hand-off groundwork in December. It doesn't touch push or Ana, so it keeps the spirit of "before we start anything big". |
| **Tom:** a demo | No extra build. But only from the closed beta (mid-Feb to early Mar), and only "Give away a shift": no two-way swaps, cross-location pickup or audit export (spec 13.4). |
| **Hannah:** audit capture in Q1 (if C) | Jonas's spare capacity, unestimated. Print view (WX-220) and other web fill-ins wait. History screen and export in Q2. |
| **Hand-offs as the priority** | Android load time (WX-216) and the RN upgrade (WX-225) move behind hand-off mobile work, to March or Q2. Open shift board moves to Later. |

**Biggest uncertainty:** the hand-off estimate is the PM's, not engineering's. Priya's estimate replaces it at sprint 24 planning.

## What we are saying no to (and how we'll tell them)
| No | Who asked | Owner | Reason | How and when we tell them |
|---|---|---|---|---|
| Full audit log (history screen + export) in Q1 | Hannah, for Harbor Foods | Daniel, with the PM | Unestimated and competes with hand-off backend work. Without hand-offs it shows only employer edits (Raj, Slack line 26). | Message 1 below, this week |
| Hand-offs in rest-rule locations in v1, incl. most of Harbor Foods | Hannah, Tom | PM; Nadia for L2 | Minimum rest isn't in v1 (spec L2) | Message 1; Tom's talk track (DMI-18) |
| SSO | Hannah | Raj (Platform): "SSO is doable in Q1 for us" (Slack line 20) | Not our pod | Message 1 |
| Fair Workweek premium tooling | Hannah | Integrations / Platform (company bet B, `company/strategy.md` line 21) | Not our pod; our hand-off events can feed it later | Message 1 |
| Department labor report for Brightside | Aisha, for Jordan | Integrations PM decides; PM relays (DMI-43) | Not our pod; our data model has roles, not departments (interview 05, PM note) | Message 2 below, this week |
| Two-way swaps, cross-location pickup, audit export in the demo | Tom | PM + Owen (DMI-18) | Not in v1 (spec section 2) | Talk track before the closed beta |
| Android load time (WX-216) in early Q1 | Support | PM | Ana's capacity (D1) | Tell Grace after sprint 24 planning |
| Open shift board in Q1 | Marco (exploring) | PM | Reuses v1 plumbing; after v1 GA (D4) | 1:1 with Marco this week |

## Revisit when
- **Estimates:** Priya's estimate for hand-offs differs from the PM's math by more than ~20%, or Ana's share is above 22 points.
- **Audit capture:** Priya's and Raj's estimate for DMI-34 arrives (C or D).
- **Harbor Foods:** it says it needs shipped software by end of January, not a dated commitment.
- **Push:** FCM isn't done by Dec 18, or Android delivery doesn't recover to ≈ 97%.
- **Legal:** Nadia answers L2 (rest rules) for our customers' locations. That decides minimum rest as hand-offs v1.1 (D3).
- **Brightside:** Integrations answers yes with a date, or no.
- **Phase 1 exit (~end of March):** decide what comes after v1 (D4).

---

## Message 1: to Hannah and Daniel (#product-leadership)
> Hannah, Daniel: my Q1 proposal for Workforce.
>
> **Recommendation: hand-offs first.** Android push fix in December, then a closed beta of "Give away a shift" from mid-Feb to early March. It covers Tom's demo ask and our biggest churn reason (77% of Q3 churned ARR).
>
> **Harbor Foods:** the "initiated by employee" record only exists once employees hand off shifts in the app, so hand-offs come first. Two caveats:
> - Their WA, OR and Chicago stores fall under rest-between-shifts rules, which v1 doesn't support yet. Legal is checking.
> - A full log with history screen and export isn't realistic for Q1.
>
> **Offer:** capture every schedule change from Q1 (if Priya's estimate fits); history and export in Q2. SSO is Platform's; Fair Workweek premiums are Integrations'.
>
> **Asks:**
> 1. OK this sequence.
> 2. Tom checks whether Harbor will sign on a dated commitment.
> 3. No dates in the next call before Priya's estimate (Nov 23).

## Message 2: to Aisha (DM)
> Hi Aisha, here's a clear answer on Brightside's department labor report.
>
> - **It's not something Workforce will build.** Labor cost reporting sits with Integrations, and it isn't a small change: we store roles per worker, not departments per location.
> - **I've filed it for Integrations** and asked their PM for a yes or no, and a date if it's yes: https://linear.app/happyfannybear/issue/DMI-43/integrations-department-labor-cost-report-for-brightside-was-wx-219. I'll get you their answer by Wed Nov 25, well before the March renewal.
> - **What I can say yes to:** Jordan's other pain is ours. "Pharmacists can't swap with cashiers, obviously, and people try." Our hand-off feature only offers a shift to coworkers with the same role. We're targeting a closed beta from mid-Feb to early March.
>   - Brightside is bigger than the 3–12 locations we planned for the beta. Could we discuss adding them anyway, or bringing them into the open beta in Q2?
>
> Want me to join your next call with Jordan?
