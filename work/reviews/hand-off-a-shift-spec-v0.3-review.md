# Spec review: Hand off a shift (v0.3)

- **Reviewed:** `work/specs/hand-off-a-shift-spec.md` v0.3 (commit `566cd0a`), against `templates/spec.md`, the policy skills and the intent.
- **Previous review:** [`hand-off-a-shift-spec-review.md`](hand-off-a-shift-spec-review.md) (v0.2).
- **Reviewer:** Claude (`/spec-review`), 2026-11-17.
- **On laws:** ShiftNest and its customers are fictional, but the legal areas mentioned are real. This is not legal advice.

## 1. Verdict: **Ready with fixes**
Fix the four blocking items below, and the spec is ready for engineering estimates and tickets. Legal answers are already tied to rollout phases (section 13 of the spec), so they don't block the start of engineering.

**v0.3 resolved all nine concerns from the v0.2 review:** five are resolved or proposed, one is an accepted risk, and three wait on Legal or the copy review.

## 2. Blocking issues
| # | Issue | Evidence | Suggested fix |
|---|---|---|---|
| **B1** | **The minors confirmation goes stale.** After a manager confirms "every worker under 18 has a birth date entered", workers **added later** without a birth date are treated as 18+ (BR-16). A new 16-year-old hire could take hand-offs from day one. | BR-16; UC-7 | While hand-offs are on, adding a worker requires either a birth date or an explicit "18 or older" tick. A worker with neither is not eligible to take (BR-2h) until one is set. Add an acceptance criterion. |
| **B2** | **The main outcome metric may count hand-offs as edits.** "Post-publish edits per location" is defined as "Schedule edits made *after* publishing" (`company/metrics.md` line 10). An approved hand-off changes the published schedule, so unless it's excluded, the metric could go **up** in beta accounts and wrongly read as failure. | Section 12; `company/metrics.md` line 10 | Define the outcome metric as **manager-made** edits only, excluding changes from approved hand-offs. Ask Lena to tag hand-off changes in the warehouse. Keep the "share of changes made by hand-off" metric as is. |
| **B3** | **Switching hand-offs off for one location is undefined.** The account kill switch cancels open offers (AC 25). A manager turning a location off, or withdrawing the minors confirmation, isn't covered. That can be built two ways. | UC-7; section 5 | Treat it like the kill switch: cancel open offers with `cancel_reason = location_disabled` and notify offerers and takers. Add a row to the state model and an acceptance criterion. |
| **B4** | **The "manager web inbox" isn't documented anywhere.** The spec relies on it in UC-3A, UC-3B, UC-6, BR-13, BR-15 and section 7. But the manager web app is described only as "build + publish schedules" (CLAUDE.md), and no company doc mentions an inbox, a notification area or email. If it's new, that's significant web work for Jonas and Marco that nobody has estimated. The only approval screen in progress is on **mobile**: WX-212 "Manager mobile: approve time-off requests", 60% done (`backlog.csv` line 6). | CLAUDE.md "Apps"; `backlog.csv` line 6 | Confirm with Priya and Jonas what exists. Then choose:<br>**(a)** reuse WX-212's mobile approval list for manual approval, and send the digest and alerts by push **and email**;<br>**(b)** build a minimal web "Hand-offs" page.<br>Either way, add email as a channel for managers who work on a laptop (policy N3: "a channel they actually use"). |

## 3. New findings by lens (in addition to the blockers)

### Engineering (Priya / Sam)
- **Pending takes aren't counted.** In manual mode a coworker can hold two TAKEN requests that together overlap or exceed their limit; it's only caught at approval (BR-6). Count a coworker's pending TAKEN shifts as committed in BR-2.
- **Daylight-saving nights.** An overnight shift lasts 7 h or 9 h on those nights, but `shiftDurationHours` assumes a 24-hour day (`app/src/schedule.js`). This affects BR-2e (hours), BR-2g (rest), BR-7 (expiry) and the 19:00 digest. Add an acceptance criterion with a daylight-saving night.
- **Permissions aren't defined.** Who may approve: any manager of the location? Shift leads? (Keisha has the role `shift_lead` in `app/data/seed.json`.) Who may change hand-off settings or enter birth dates? Add an NFR: all checks are enforced on the server; agree the roles with Platform.
- **Names after a worker leaves.** Events carry IDs only, and "names are joined in at export time" (NFR-5). If a worker's profile is deleted when they leave, a 3-year export can't show who did what. Keep a minimal identity record (ID + name) for the retention period, or store it in Platform's audit table.
- **Newly eligible coworkers.** The list is recalculated (UC-2), but only coworkers eligible at creation get a push. Say so explicitly, e.g. "list only, no push for coworkers who become eligible later".
- **Chained hand-offs.** The taker can offer the shift again. That's fine, but state it.
- **Reconciliation alerts (NFR-8).** Say who receives them. Sam is on call in Sprint 24 (`team-capacity.md`).

### Design (Marco), with `policy-ux-writing`
- **Manager surfaces** (B4).
- **Entering birth dates.** It's not described where and how managers enter them: in bulk for existing staff, and for new hires (B1). The worker-profile screens may belong to another team (section 6).
- **Activation at GA.** Every location needs a manager to switch it on and confirm the minors rule, which adds friction. Plan an in-app prompt for managers and help from Customer Success (spec section 13, phase 3).
- **Taker's list:** sort order, several offers at once, and the empty state ("No shifts up for grabs right now") aren't defined.
- **Accessibility** (carried from the v0.2 review): status labels need text or icons, not colour alone.
- **Copy:** all push texts are still ≤ 90 characters. ✅

### Data (Lena)
- **Metric definition** (B2).
- **Sample size.** Is about 20 accounts for 3–4 weeks enough to detect a change in edits per location against control? Lena to size it. If not, lengthen phase 1 or add accounts.
- **Blind spot in the minors guardrail.** Workers with no birth date can't be checked (B1).
- **`to_worker_week_hours_after`** proves only ShiftNest-scheduled hours at that one location (the known limitation in BR-11).
- **Riskiest assumption isn't stated.** The intent says managers approving in time is riskiest. With automatic approval as the default, it shifts to "coworkers take offered shifts before they expire" and "managers trust automatic approvals". Make **fill rate, expiry rate** and **switches to manual mode** the phase-1 decision metrics, and update the intent to match.

### Policy and legal (`policy-compliance`, `policy-privacy`)
- **Policies C1–C7 and P1–P6** are covered, except:
  - C7: the confirmation goes stale (B1);
  - P6 / L8: names kept in the 3-year log after a worker leaves (above).
- **Minimum rest has the same gap as overtime:** shifts at the employer's other locations aren't counted. Add that to Legal questions L1 and L2.
- **For L5, ask Legal one more question:** is a location-level confirmation of "no workers under 18 here" acceptable for phase 1 only (see section 4)?
- **No new legal areas** beyond L1–L8.

## 4. Scope: v1 has grown; suggested cut for phase 1
v1 now has:
- 8 use cases, 16 business rules and 26 acceptance criteria;
- 4 location settings;
- new screens in three apps (worker app, manager mobile, manager web);
- several background jobs.

There's still no estimate. Ana is the only mobile engineer (`team.md` line 12), and Marco is with the pod only 60% of the time (`team.md` line 14).

**Suggested cuts that keep the riskiest assumption testable:**

| Cut from phase 1 | Why it's safe | Bring back in |
|---|---|---|
| Minimum rest (BR-2g, AC 24) | Locations with rest rules are excluded from phase 1 anyway (spec section 13) | Phase 2 |
| Manual approval mode (UC-3B, the approval setting, AC 7–9, 17, 26), unless you confirm you want it | Automatic is the default; manual is my unconfirmed addition | Phase 2, if beta managers ask for it |
| `birth_date` field, replaced in phase 1 by a location-level "no workers under 18 here" confirmation | Much less to build; same safety for the beta cohort. **Needs Legal's OK (L5).** | Before phase 2 / GA |
| Web inbox: use mobile push + email digest instead (B4, option a) | Reuses WX-212 and existing notification channels | When a web surface is designed |

## 5. What to discuss, and with whom
Ordered by when you need the answer.

### a) Before tickets: your pod and VP Product
| Who | What to discuss | Decision you need | Spec refs |
|---|---|---|---|
| **Priya Nair** (EM) | Effort for v1 vs the phase-1 cut (section 4); order after WX-215 and WX-210; do we have feature-flag tooling; who gets reconciliation alerts | Phase-1 scope + rough estimate | §13, NFR-8 |
| **Jonas Weber** (manager web) | Is there an inbox or notification area in the manager web app? If not: a minimal "Hand-offs" page, or mobile + email only (B4); settings page; birth-date entry | Manager surfaces for phase 1 | B4, UC-7, BR-16 |
| **Ana Lima** (mobile) | Reusing WX-212's approval screen; worker screens for offer, list and take; minimum app version | Mobile scope that fits one engineer | UC-1–UC-3, §13.1 |
| **Sam Okoro** (rules engine) | WX-215 first; eligibility additions (pending takes, minors, rest, daylight saving); first-change-wins concurrency | Rules design | BR-2, §5 |
| **Wei Zhang** (notifications) | 19:00 digest per location time zone; urgent vs batched; do we have an email channel; WX-210 timing | Notification design | BR-10, BR-13, BR-15 |
| **Marco Rossi** (design, 60%) | Flows and empty states; birth-date entry; activation prompt; sick-leave copy with Nadia; validate 4 h / 2 h / 19:00 / 36 h with 3–5 managers | Copy + timings | §7, §9 |
| **Lena Fischer** (data) | Redefine after-publish edits without hand-offs (B2); analytics event names; dashboard; matched control; sample size | Metric definitions | §12 |
| **Daniel Okafor** (VP Product) | Sign off v1 and the phase-1 cut. Who owns the **worker profile** (`birth_date`) and the **clock-in kiosk / attendance**? What does the pod commit to for Q1, and what can be said to Harbor Foods? | Ownership + scope sign-off | §16 |

### b) Neighbouring engineering teams: before phase 0
| Who | What to discuss | Decision you need | Spec refs |
|---|---|---|---|
| **Raj Patel** (Platform) | **`audit_events`:** Q1 date; our 22 hand-off fields + settings events; ≥ 3-year retention; append-only; names after a worker is deleted. **Feature flag** per account. **Permissions:** who can approve, change settings and enter birth dates, including shift leads | Storage, flags and roles agreed | NFR-6, NFR-7, §13.1 |
| **Integrations pod** (PM not named in `team.md`) | Does payroll export pick up the new assignee after a hand-off (does it use schedule or clock-in data)? Later: birth dates from payroll providers; Fair Workweek premium tooling using our events (Harbor Foods ask #3, Slack line 13; strategy line 21) | Confirm nothing changes in payroll for the beta | L4, §16 |
| **Owner of the clock-in kiosk / attendance** (unknown; ask Daniel) | After a hand-off, the kiosk and the no-show report must use the new assignee. This is the original pain in SUP-4423 ("our clock-in report flagged a no-show for her") | Confirm attendance follows the schedule | BR-5, BR-6 |

### c) Legal and privacy
**Deadlines:** L5, L6 and L8 before the closed beta; L2 and L3 before enabling the affected locations; L1, L4 and L7 before GA.

| Who | What to discuss | Decision you need | Spec refs |
|---|---|---|---|
| **Nadia Haddad** (Legal) | L1–L7. New questions:<br>• is a location-level "no minors" confirmation acceptable for phase 1?<br>• does minimum rest, like overtime, also count shifts at the employer's other locations? | Answers by phase | §10 |
| **Kenji Mori** (Security & Privacy) | L8: birth-date handling and retention; names in the 3-year log after a worker leaves; 90-day retention of the offerer's note | Privacy sign-off | §14 |

### d) Go-to-market: before the closed beta
| Who | What to discuss | Decision you need | Spec refs |
|---|---|---|---|
| **Aisha Karim** (CS) | Beta list (Casa Verde, Bao Down, Tandoor Express, Greenleaf Grocers, FitHub Studios, Daybreak without Seattle) + matched control; help for managers with activation and birth dates; win-back call to Blue Fin Poke ("Said they'd come back if we build it.", churn line 5) | Beta cohort confirmed | §13.2 |
| **Grace Liu** (Support) | Help article, macros, known limitations; at least 1 week notice (`team.md` line 27) | Support ready | §13.4 |
| **Owen Murphy** (PMM) | The name "Give away a shift"; launch tier | Naming + tier | §13.4 |
| **Tom Reyes** (Sales) + **Hannah Berg** (CEO) | What may be promised (not cross-location, not swaps, not reversal, not an audit export yet); automatic vs manual default with prospects; Harbor Foods timeline | Talk track + expectations | §13.4 |

## 6. Flagged-concern rows to add to spec section 15
| # | Concern | Raised by | Owner | Resolution | Status |
|---|---|---|---|---|---|
| 10 | Workers added after the minors confirmation are treated as 18+ | spec-review v0.3 | Nadia Haddad + PM | Require a birth date or "18+" tick when adding workers (B1) | Open |
| 11 | Outcome metric may count hand-offs as after-publish edits | spec-review v0.3 | Lena Fischer | Count manager-made edits only (B2) | Open |
| 12 | Switching a location off leaves open offers undefined | spec-review v0.3 | Sam Okoro | Cancel with `location_disabled` (B3) | Open |
| 13 | Manager web inbox assumed but not documented | spec-review v0.3 | Priya Nair + Jonas Weber | Confirm; else mobile + email (B4) | Open |
| 14 | Names unavailable in the 3-year log after a worker is deleted | spec-review v0.3 | Kenji Mori + Raj Patel | Keep minimal identity for the retention period | Open |
| 15 | Approval and settings permissions undefined (incl. shift leads) | spec-review v0.3 | Raj Patel + PM | Define roles; enforce on the server | Open |
