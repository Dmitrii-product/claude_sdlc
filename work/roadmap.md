# Workforce Experience roadmap: Q4 2026 – Q2 2027

- **Updated:** 2026-11-17 by PM, Workforce Experience · **Status:** draft, for review with Daniel (VP Product) and Priya (EM)
- **Replaces:** `inbox/planning/roadmap-current.md` (Oct 19, previous PM). That file is kept as evidence and isn't edited.
- **Priority project:** Hand off a shift (v1). [Product spec](specs/hand-off-a-shift-spec.md) · [OpenSpec change](../openspec/changes/add-shift-handoff/) · [Tickets](tickets/README.md) · [Linear project](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7)
- **Decision record:** [`decisions/03-q1-sequence.md`](decisions/03-q1-sequence.md): the Q1 sequence, what each yes costs, what we say no to, and messages to Hannah, Daniel and Aisha.
- **Linear:** every item below is in Linear. Projects: [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7), [Schedule change history (audit)](https://linear.app/happyfannybear/project/schedule-change-history-audit-94dd59351ce9), [Open shift board](https://linear.app/happyfannybear/project/open-shift-board-60a69a39e752). Backlog items are issues DMI-36 to DMI-44.
- **Format:** Now / Next / Later. Dates are targets, not promises. No item has an engineering estimate from Priya yet. The capacity math below is the PM's rough check, not an estimate.

## Summary
1. **Shift coverage is the pod's priority**, starting with *Hand off a shift (v1)*, product name "Give away a shift". It replaces the old "Shift swaps (v1)" item. Reason: 10 of 22 SMB accounts that churned in Q3 named this gap ($63,012, 77% of churned ARR; `work/research/smb-churn-memo.md`).
2. **Three old roadmap items overlapped with v1.** They're now merged, re-scoped or moved; see *Changes in this update*.
3. **A Q1 closed beta is realistic. Q1 general availability (GA) isn't.** Ana is the only mobile engineer, and she has about 26 points queued before any hand-off work. So the Q1 churn key result (KR) won't move from hand-offs within Q1. The earliest GA is Q2.
4. **Five decisions are needed** (D1–D5). The most urgent is D2, what we tell Harbor Foods. Daniel asked for a proposal "by Friday" on Nov 9 (`inbox/slack/slack-export-nov-2026.md` line 17), and that Friday has passed.

## Status overview
- **In progress or on track:** 2 (availability editor, shipping Nov 20; manager mobile time-off approvals).
- **Not started:** 8 (Now + Next), including the 15-ticket hand-off project.
- **At risk:** 2. The hand-off beta date depends on Ana's queue (D1). The audit log ask from Harbor Foods has no committed answer (D2).
- **Blocked:** none yet. Hand-off tickets WX-307, WX-309 and WX-313 wait on Platform answers (roles and feature flags, Linear DMI-9, DMI-10).

## Now: Q4 2026 (sprints 24–26, Nov 23 – Jan 1)
| Item | Status | Owner (eng) | Depends on | OKR | Notes |
|---|---|---|---|---|---|
| Worker app: availability editor redesign | On Track, ships Nov 20 | Ana | — | Worker app as a habit | 2 carry-over tickets in sprint 24: WX-201 (3 points, DMI-36), WX-204 (2, DMI-37) (`backlog.csv` lines 2–3) |
| **Android push migration to the new FCM API** (WX-210, Linear DMI-7) | Not Started, **added** | Wei (8–10 points) + Ana (3) | — | All three | Wasn't on the old roadmap. Android delivery is 91%, down from 97% (Slack line 54). It gates the hand-off beta (spec 13.2). Priya wants it as early as possible (`team-capacity.md` line 27). |
| Manager mobile: approve time-off requests (WX-212, DMI-5) | In progress, 60% done | Ana | — | Keep SMB customers | Now also a hand-off prerequisite: manual approvals reuse this screen (WX-309) |
| Overnight shifts not flagged as overlapping (WX-215, DMI-6) | Not Started, needs estimate | Sam | — | Keep SMB customers | Bug, but on the critical path: hand-off eligibility uses the same overlap check. 4 tickets (SUP-4445, 4455, 4471, 4480). |
| "Only notify affected workers" on republish (WX-211, DMI-38) | Not Started | Wei, after FCM | WX-210 | Worker app as a habit | 5 points, backend only, no mobile work. 3 accounts asked: "Half my staff now ignore notifications" (SUP-4411, Casa Verde). |
| **Hand off a shift (v1): design and backend foundation** | Not Started | Marco (design), Sam, Wei | WX-215; Platform (DMI-8, 9, 10) | Keep SMB customers | Design and timings (WX-315), event log (WX-301), manager email (WX-311). Starts in sprint 25; mobile work starts after Ana's prerequisites. |

## Next: Q1 2027 (sprints 27–32, Jan 4 – Mar 26)
| Item | Status | Owner | Depends on | OKR | Notes |
|---|---|---|---|---|---|
| **Hand off a shift (v1): build → phase 0 internal → phase 1 closed beta** | Not Started, **at risk** for Q1 (D1) | PM; Sam, Ana, Wei, Jonas; Lena (data) | WX-210, WX-212, WX-215; Platform; Legal L5, L6, L8 | Keep SMB customers; Worker app as a habit | 69 points across 15 tickets. Closed beta: ~20 Pro accounts plus a matched control group, 3–4 weeks (spec 13.2). Rough target: beta starts mid-Feb to early Mar. |
| **Schedule change history (audit): capture** (re-scoped WX-223; [DMI-34](https://linear.app/happyfannybear/issue/DMI-34) in project P-DMI-3) | Not Started, **moved up from Later**, scope depends on D2 | PM; Jonas + Sam; Raj (Platform storage) | WX-301, WX-312; Platform `audit_events` (DMI-8) | Win upmarket | Record every schedule change (who, what, when, initiated by) in Platform's `audit_events`. The history screen and export come later. Evidence: Harbor Foods (Slack line 12), Northline Fitness (SUP-4414, SUP-4469), Daybreak Coffee (SUP-4495), and Fresh Market Co, who churned (`churn-reasons-q3-2026.csv` line 20). |
| React Native 0.74 → 0.76 upgrade (WX-225, DMI-41) | Not Started | Ana | — | — | "Not urgent until March" (`backlog.csv` line 16). Planned for March, after the hand-off mobile work (D1). |
| Worker app: schedule load on old Android (WX-216, DMI-39) | Not Started, **moved behind hand-off mobile work** (D1) | Ana | — | Worker app as a habit | 8–10 s load (`backlog.csv` line 8). Android rates 4.1★ vs 4.6★ on iOS (`strategy.md` line 9). How much it moves weekly active users (WAU) is unknown. March if there's room, otherwise Q2. |

## Later: Q2 2027 and beyond
In rough order. What comes after v1 is decided at the phase 1 exit (D4).

| Item | Why it's here | Depends on |
|---|---|---|
| **Hand off a shift: phase 2 open beta → GA** | Earliest Q2: 4 weeks of open beta after phase 1, then GA (spec 13.2) | Phase 1 exit; Legal L1, L4, L7 |
| **Schedule change history: screen + CSV export** ([DMI-45](https://linear.app/happyfannybear/issue/DMI-45)) | Second half of WX-223. Out of v1 scope (spec section 2). | Capture (Next); Legal L7 |
| **Minimum rest between shifts (hand-offs v1.1)**, **new** (D3) | Locations under rest rules (e.g. Seattle, Oregon, Chicago) can't get hand-offs until this exists (spec L2, 13.2). That includes most of Harbor Foods (WA, OR, Chicago; Slack line 10). | Legal L2 |
| **Open shift board** (WX-222 → project P-DMI-2, first issue [DMI-35](https://linear.app/happyfannybear/issue/DMI-35)) | Managers post shifts nobody is assigned to; eligible workers claim them. Out of v1. Re-scoped to reuse v1's eligibility, approval and notifications: "They share 70% of the plumbing" (Slack line 81). May help weekly active users (Marco's view, not data). | v1 GA; D4 |
| Manager approval in the web app | Only if phase 1 shows manual-mode offers expiring for managers who work on the web (spec section 16) | Phase 1 data |
| Pickup across locations | Out of v1. CrewCal has it (intent, "How competitors do it"). | v1 GA |
| Custom auto-approve conditions | What's left of the old "auto-approve rules" item; v1 already has an automatic mode | Phase 1 data |
| Two-way swaps (trade between two named workers) | Out of v1. Not needed to compete: CrewCal wins with post-and-claim (intent, "How competitors do it"). Add only if beta feedback asks for it. | Phase 1 data |
| Labor forecasting | Unchanged from the old roadmap | Data team |

## Not on this roadmap: other teams
| Item | Owner | Our part |
|---|---|---|
| SSO, permissions, manager 2FA (WX-224 → DMI-44) | Platform (Raj) | Roles for hand-off approvals (DMI-10) |
| `audit_events` storage | Platform (Raj) | We write events to it (DMI-8) |
| Payroll export, incl. column order (WX-218 → DMI-42) | Integrations | Confirm the new assignee after a hand-off (DMI-11) |
| Department labor cost report for Brightside (WX-219 → [DMI-43](https://linear.app/happyfannybear/issue/DMI-43)) | Integrations, which owns labor cost reporting (`roadmap-current.md` line 27) | **PM owes Aisha a clear answer** for Brightside ($41K ARR, renews in March; Slack line 47) |
| Fair Workweek premium tooling (Harbor Foods' third ask) | Integrations / Platform (company bet B, `strategy.md` line 21) | Our hand-off events can feed it later |

**Saying no to in Q1:**
- two-way swaps;
- pickup across locations;
- a manager web inbox;
- the open shift board;
- the history screen and export, unless D2 option (a) is chosen;
- labor forecasting;
- the items listed above as other teams' work.

## Changes in this update (de-duplication)
| Old roadmap / backlog item | Decision | Why |
|---|---|---|
| Next: **Shift swaps (v1)** (WX-221, "No spec yet") | **Replaced** by Hand off a shift (v1), Linear P-DMI-1. Close WX-221 as superseded and link it to the project. | Same problem, now with a spec and 15 tickets. v1 is post-and-claim (offer to all eligible coworkers), not a two-way trade. The two-way trade becomes its own Later item. |
| Later: **Auto-approve rules for managers** | **Merged into v1** | v1 has an automatic approval mode that each location can choose (spec UC-3A, BR-4). Only "custom conditions" is left, in Later. |
| Later: **Schedule change history / audit** (WX-223) | **Split and moved up**: capture in Next, screen and export in Later | v1 already builds the base: hand-off event log (WX-301) and a source tag on every schedule change (WX-312). Demand grew: 3 accounts plus Harbor Foods (see Next). |
| Next: **Open shift board** (WX-222) | **Kept, moved to Later**, re-scoped to build on v1 | Manager-posted shifts are out of v1 (spec section 2). It reuses v1's plumbing. |
| Next: **Worker app performance on older Android** (WX-216) | **Moved behind** hand-off mobile work | Same engineer (Ana); see D1 |
| Now: **Manager mobile time-off approvals** (WX-212) | **Kept in Now**, now a hand-off prerequisite | WX-309 reuses its approval screen |
| Now: **Only notify affected workers** (WX-211) | **Kept in Now**, after FCM | Not a duplicate: hand-off notifications already go only to affected people (spec section 7); WX-211 is about republishing |
| Later: **Cross-location pickup**, **Labor forecasting** | Unchanged | — |
| *(missing)* **Android push migration** (WX-210) | **Added to Now** | It gates every notification-driven feature. One of the three places "where we lose" (`strategy.md` line 17). |
| *(missing)* **Overnight-overlap bug** (WX-215) | **Added to Now** | Critical path for hand-off eligibility |
| *(missing)* **Minimum rest between shifts** | **Added to Later** as hand-offs v1.1 | See D3 |

## Decisions needed
"Recommend" is the PM's draft position. The listed people decide.

### D1. What moves out of Ana's way so the closed beta starts in Q1?
- **Facts:**
  - Ana has about 26 points queued: WX-201 3, WX-204 2, WX-210 3, WX-212 5, WX-216 8, WX-225 5 (`backlog.csv`).
  - Hand-off adds mobile work in 6 tickets (37 points shared with Sam or Wei).
  - See *Capacity check*.
- **Options:**
  - **(a)** Keep both WX-216 and WX-225 ahead of hand-offs. The beta starts mid-to-late March, with results in Q2.
  - **(b)** Move WX-216 behind hand-offs; keep WX-225 ahead. The beta slips about 1–1.5 sprints versus (c).
  - **(c)** Order Ana's queue: carry-over → FCM → WX-212 → hand-off mobile work → WX-225 (March, its own deadline) → WX-216 (March if there's room, otherwise Q2). Beta: mid-Feb to early Mar.
  - **(d) Fallback if Priya's estimate is bigger:** move manual approval (WX-309, 8 points, mostly mobile) from phase 1 to phase 2. Beta accounts use automatic approval only.
- **Recommend:** (c), with (d) as the fallback. First check with Ana what "not urgent until March" means. If March is a hard deadline, WX-225 must still land in March.
- **Decide:** PM + Priya, with Ana, at sprint 24 planning (Mon Nov 23).

### D2. What does Workforce commit to Harbor Foods for the audit log?
- **Facts:**
  - **Harbor Foods:** wants SSO, an audit log of every schedule change (who / what / when / employee- or employer-initiated) and Fair Workweek help. They want to sign by the end of January (Slack lines 10–14).
  - **Raj:** storage is shared, but it's "not free". He also notes that "initiated by employee" exists only if the employee makes the change in the product (Slack line 26). Hand-offs are what create that record.
  - **Jurisdictions:** Harbor's locations are mostly in WA, OR and Chicago, which are rest-rule areas. In v1, hand-offs stay off there (spec L2), so a Q1 audit log would show Harbor only manager edits.
- **Options:**
  - **(a) Ship the full audit log in Q1:** every change, history screen and export. Unestimated, and it competes with hand-off backend work for Sam, who is in 10 of 15 tickets. The hand-off beta likely slips to Q2. It also doesn't fix the rest-rule gap.
  - **(b) Commit to dates, ship nothing extra in Q1:** history and export in Q2; minimum rest after Legal answers L2. No Q1 cost. Risk: we don't know whether Harbor will sign on a dated commitment.
  - **(c) Capture in Q1, show in Q2.** Extend WX-312 so every schedule change writes a full record to `audit_events` in Q1, mostly Jonas and Sam, with no mobile work. Ship the screen and export in Q2, so the history includes Q1 changes. Northline and Daybreak benefit too.
- **Recommend:** (c) if Priya and Raj's estimate fits without moving the hand-off beta. Otherwise (b). Not (a).
- **Ask Tom and Hannah:** does "sign by end of January" need shipped software or a dated commitment?
- **Decide:** Daniel with Hannah, using Priya's and Raj's estimate, before the next Harbor Foods call.

### D3. Put minimum rest between shifts back on the roadmap?
- **Facts:**
  - v0.4 removed minimum rest from v1 to cut scope.
  - Locations under rest rules stay out even at GA (spec 13.2).
  - Coverage and audit demand clusters in exactly those cities:
    - Harbor Foods (WA/OR/Chicago);
    - Daybreak Coffee's Seattle store (SUP-4495);
    - Northline Fitness' Seattle clubs (SUP-4414);
    - Fresh Market Co, Portland (churn line 20).
  - That's 3 accounts plus 1 prospect. Thin evidence, but it's the upmarket segment (OKR "Win upmarket").
- **Options:**
  - **(a)** Leave it out; those locations never get hand-offs.
  - **(b)** Add it as hand-offs v1.1 in Later, sized once Legal answers L2.
  - **(c)** Put it back into v1. This undoes the scope cut and delays the beta.
- **Recommend:** (b). Ask Nadia to answer L2 first for the jurisdictions our customers are in.
- **Decide:** PM, after Nadia's L2 answer, by the phase 1 exit.

### D4. What comes after v1?
- **Candidates:**
  - open shift board (reuses most of the plumbing; Marco thinks it may lift WAU);
  - minimum rest (D3);
  - history screen and export (D2);
  - web approval;
  - cross-location pickup;
  - two-way swaps.
- **Recommend:** don't commit an order now. Decide at the phase 1 exit using beta data: expiry rate by approval mode, plus what beta accounts ask for. Default order if nothing changes: history screen and export → minimum rest → open shift board.
- **Decide:** PM, with Daniel's sign-off, at the phase 1 exit (about end of March).

### D5. When may Sales demo it, and under what name?
- **Facts:** Tom lost 3 deals where CrewCal's marketplace came up and asks for a demo-able version in Q1 (Slack lines 33–34).
- **Recommend:**
  - Demo from the start of phase 1, on a demo account.
  - Use the name "Give away a shift".
  - Use the talk track that promises no two-way swaps, cross-location pickup, reversal or audit export (spec 13.4).
- **Decide:** PM + Tom + Owen (Linear DMI-18), before phase 1.

## Capacity check (rough, PM math)
- **Team pace:** sprints 21–23 delivered (31 + 27 + 29) / 3 = **29 points** per full sprint. Sprint 23 is a forecast. With 4 engineers × 10 days, that's 29 / 40 = **0.725 points per engineer-day** (`team-capacity.md` lines 21–23).
- **Ana's capacity to the end of Q1:**

  | Period | Days | Points |
  |---|---|---|
  | Sprint 24 (PTO Dec 3–4, holidays Nov 26–27) | 6 | 4.35 |
  | Sprint 25 | 10 | 7.25 |
  | Sprint 26 (year-end holidays not documented; **assumed** half) | 5 | 3.6 |
  | Sprints 27–32 | 6 × 10 | 43.5 |
  | **Total** | | **≈ 58.7** |

  After Priya's 10–15% buffer for bugs (`team-capacity.md` line 28), that's **≈ 50–53 points**.
- **Ana's demand:**
  - existing queue: 26 points;
  - hand-off mobile share: 15–22 points, **assuming** 40–60% of the 37 shared points in WX-302, 303, 304, 305, 309, 313;
  - **total: 41–48 points.**
- **What this means:** the work fits by the end of Q1 on paper, with little slack. Order is what decides the beta date (D1):
  - Option (c): prerequisites are done around Jan 1; hand-off mobile work is done mid-to-late February; the beta starts mid-Feb to early Mar.
  - Option (a) adds about 13 points ahead of hand-offs, roughly 2 sprints, so the beta slips to mid-to-late March.
- **Sam is the second constraint:** he's in 10 of 15 hand-off tickets, plus WX-215 and on-call. Audit capture (D2 c) should lean on Jonas.
- **Team-level points aren't the issue:** about 200 points of capacity to the end of Q1 vs. about 95 committed (hand-off 69 + WX-210 11 + WX-212 5 + WX-211 5 + carry-over 5 + WX-215 unestimated). The spare capacity is backend and web, not mobile.
- **Replace all of this with Priya's estimate before committing any date.**

## Risks and dependencies
| Risk | Effect | Owner | Mitigation |
|---|---|---|---|
| Ana is the single mobile engineer | Beta date slips | Priya | D1 order; plan B: automatic approval only, requirements revised then (PM, 2026-11-18) |
| FCM migration slips, or Android delivery doesn't recover to ≈ 97% | Phase 1 can't start (spec 13.2) | Wei | Start in sprint 24; track delivery weekly |
| Platform answers (roles, flags, `audit_events`) arrive late | WX-307, WX-309 and WX-313 blocked; no audit storage | Raj | Fallback table for events (NFR-7); ask for dates this week (DMI-8, 9, 10) |
| Legal L5, L6, L8 not answered before the beta | Phase 1 can't start | Nadia, Kenji | Send the questions now (DMI-12, 13) |
| Q1 churn KR expected from hand-offs | v1 reaches only ~20 beta accounts in Q1 | PM → Daniel | Tell Daniel now: hand-offs are a Q2 churn lever; the Q1 KR can't depend on them |
| Harbor Foods expects all three asks in Q1 | Over-commitment, or a lost deal | Daniel, Hannah | D2; don't say yes to all three in the call (Slack line 17) |

## Open questions
1. Does Harbor Foods need shipped software by end of January, or a dated commitment? (Tom, Hannah)
2. What does "not urgent until March" mean for WX-225? Is it a hard deadline? (Ana)
3. Year-end holidays in sprint 26: who is out, and for how long? (Priya)
4. How much of WX-212 is left in points? It's 60% done, but the backlog still shows 5. (Ana)
5. ~~Should the old backlog items go into Linear?~~ Done on 2026-11-17: WX-222 and WX-223 became projects; the other items became issues DMI-36 to DMI-44. WX-221 wasn't filed; the hand-off project replaces it.

## Sources
- **Planning inputs:**
  - `inbox/planning/roadmap-current.md`, `backlog.csv`, `team-capacity.md`;
  - `company/strategy.md`, `company/team.md`;
  - `inbox/slack/slack-export-nov-2026.md`.
- **Customer evidence:** `inbox/research/support-tickets-oct-nov-2026.csv` and `churn-reasons-q3-2026.csv`.
- **Previous work artifacts:**
  - `work/research/smb-churn-memo.md`;
  - `work/intents/hand-off-a-shift-intent.md`;
  - `work/specs/hand-off-a-shift-spec.md` (v0.5; v0.6 moved behavior to `openspec/changes/add-shift-handoff/`);
  - `work/tickets/README.md`.
- **Not used:** `inbox/metrics/swap-beta/`. It's a fast-forward scenario dated Feb 2027 for exercise 10, not current data.
