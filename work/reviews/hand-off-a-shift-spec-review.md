# Spec review: Hand off a shift (v0.2)

- **Reviewed:** `work/specs/hand-off-a-shift-spec.md` v0.2, against `templates/spec.md`, the policy skills and the intent.
- **Reviewer:** Claude (`/spec-review`), 2026-11-17.
- **On laws:** ShiftNest and its customers are fictional, but the laws named below are real US laws. This is not legal advice. Every legal point is a question for Legal (Nadia Haddad), not a ruling.

## 1. Verdict: **Not ready to approve.** Fine to start engineering estimates and the WX-215 fix.
The core flow, business rules and event log are solid. Six issues need fixing before approval:
- three are legal or regulatory;
- one is a gap in the state model that could be built two ways;
- one is a notification rule;
- one is that the metrics and rollout sections are missing.

## 2. Blocking issues
| # | Issue | Where | Suggested fix |
|---|---|---|---|
| **B1** | **Rest between shifts isn't checked.** Acceptance criterion 3 makes a coworker who ends at 06:00 eligible for a 06:00 shift, i.e. zero rest (a "clopen"). Several predictive-scheduling cities and states also set a minimum rest between shifts, roughly 9–11 h depending on the law. Hours worked inside that window can require the worker's consent and premium pay, often even when the worker volunteers. Our customers are in exactly those places: Harbor Foods (WA, OR, Chicago; Slack line 10), Northline (Seattle and Portland; interview 02), Daybreak's Seattle store (SUP-4495), Fresh Market Co (Portland; churn line 20). | BR-2d, AC 3 | Add **BR-2g: minimum rest since the coworker's previous shift and before their next one, set per location** (off until Legal supplies values). Where it applies, either block the take or show "Premium pay may apply" and record consent. Legal decides which. |
| **B2** | **Minors (policy C7) are now riskier.** Automatic approval means no person checks anything, yet the data model can't tell whether a worker is a minor. Federal child-labour rules limit the hours and times 14–15-year-olds can work, and many states limit night work for 16–17-year-olds. One automatic approval could put a minor on an illegal late shift. | BR-2, UC-3A, section 10 C7 | **Before GA:** add a `minor` flag (or date of birth) and make flagged workers ineligible for shifts outside their limits. **For the beta:** only enrol accounts that confirm they have no minor workers, or that use manual mode. |
| **B3** | **The weekly hour count may not match how overtime is legally counted.** (a) BR-11 puts all hours of an overnight shift into the week it starts. But overtime law counts hours in the workweek they're actually worked, so a Sunday-to-Monday shift is split across two weeks. (b) BR-2e reuses `weeklyHours`, which counts one location's schedule. If someone works at two locations of the same employer, overtime counts both. (c) Some states, e.g. California, also have **daily** overtime, which a weekly check misses. | BR-2e, BR-11 | Split overnight hours at the workweek boundary. Count hours across all the account's locations; ask Legal whether an account always equals one employer (franchises may not). Ask Legal whether a daily limit is needed in v1. Add acceptance criteria for each. |
| **B4** | **Gap in the state model: the manager changes the shift while an offer is open.** It's undefined what happens if the manager edits the time, deletes the shift, assigns it to someone else, or unpublishes the schedule while the offer is OFFERED or TAKEN. That can be built two ways, and one of them approves a hand-off for a shift that no longer exists. | Section 5, UC-1 to UC-5 | Any manager change to the shift **cancels the open offer** (actor = manager, `handoff.cancelled` with `reason = shift_changed`), and the offerer and taker are notified. Add an acceptance criterion. |
| **B5** | **The manager isn't warned before an untaken offer expires.** UC-6 reminds only the offerer when no one has taken the shift. The manager first hears about it at expiry, 2 h before the shift. That breaks policy N3 and Maria's ask: "And if nobody takes it, tell me with enough time." (interview 01, line 20). | UC-6, section 7 | At the reminder point, notify the **manager** too, in the web inbox and by push: "Nobody has taken Keisha T.'s Sat 1:00 PM shift yet." |
| **B6** | **No success-metrics or rollout section** (template sections 4 and 10). There are no targets, guardrails, beta cohort, feature flag, kill switch or stop criteria. | Missing | Add both sections. The data notes below show the event log already supports most metrics. |

## 3. Laws and regulations (separate check, as requested)
| Area | What the spec does now | Risk | Status | Owner |
|---|---|---|---|---|
| **Overtime** (federal weekly overtime; some states also daily) | Blocks takes that would exceed the worker's weekly limit (BR-2e) | Counting by start week and per location can under-count (B3). Daily overtime isn't covered. | ⚠️ Fix B3 | Nadia + Sam |
| **Predictive scheduling / Fair Workweek** (e.g. Seattle, Oregon, Chicago, NYC, Philadelphia) | Records each hand-off as employee-initiated, with the explicit offer and take and timestamps (BR-12, NFR-1) | Good basis for the "voluntary swap" exemption. Three things need Legal: (a) is an in-app take enough written documentation; (b) does **automatic** approval, with no explicit employer consent, change anything; (c) a manager **reversing** a hand-off becomes an employer change, and premium pay may apply. | ⚠️ Confirm | Nadia |
| **Rest between shifts ("clopening")** | Not checked; zero-gap shifts are allowed | Premium pay and consent requirements in several of our customers' cities (B1) | ❌ Blocking | Nadia |
| **Child labour** | No minor flag; automatic approval | Illegal hours or times for minors (B2) | ❌ Blocking for GA | Nadia + owner of worker profile data |
| **Paid sick leave** (e.g. California, Washington, NYC) | The worker offers the shift; with no takers the app "suggests contacting the manager" | Many sick-leave laws bar employers from requiring a worker to find their own replacement. Our copy and help text must not make "Give away a shift" read like the required way to call in sick, and calling in sick to the manager must stay a separate path. | ⚠️ Copy and flow review | Nadia + Marco |
| **Record keeping** | Events kept ≥ 3 years, append-only (NFR-3, NFR-4) | Likely fine (payroll and schedule records are commonly kept 2–3 years). Policy C6 also requires an **admin export**, which isn't in v1. | ⚠️ Decide whether export is needed for GA | Nadia |
| **Employee privacy** (e.g. California's privacy law covers employee data) | IDs only in events; 3-year retention | An append-only log meets deletion requests. Document the legal-retention basis, and set a retention period for the offerer's note (policy P6). | ⚠️ Document | Kenji |

## 4. By lens

### Engineering (Priya / Sam)
- **Testable:** 17 acceptance criteria in Given/When/Then form, with clear numbers (36 + 6 > 40; 16 + 8 ≤ 24). AC 3 fails on today's code until WX-215 is fixed, as the spec already notes.
- **Could be built two ways:**
  - **Is the eligible set fixed when the offer is created, or recalculated?** UC-2's precondition says "eligible when it was created", while BR-2 says "checked when the list is shown". Recommend recalculating each time.
  - **Races:** cancel vs manual approve, and take vs expiry. State "the first committed change wins" and add acceptance criteria.
  - **"Same location"** for workers rostered at several locations.
  - **Which managers are notified:** all managers of the location, or a primary one?
- **Missing edge cases:**
  - B4 (shift changed by the manager);
  - daylight-saving nights, where an overnight shift lasts 7 h or 9 h and `shiftDurationHours` assumes a 24-h day;
  - schedule unpublished while an offer is open.
- **Dependencies are correctly listed:** WX-215 (overnight overlaps), WX-210 (Android push), Platform's `audit_events`.

### Design (Marco), with `policy-ux-writing`
- **Wrong copy in automatic mode:** UC-1 step 6 says "Still your shift until your manager approves." In automatic mode no manager approves. Use mode-specific copy, e.g. "Still your shift until someone takes it."
- **All push texts are ≤ 90 characters** (checked: 35–86). Copy uses workers' words ("give away", "take"); no "marketplace" or "transfer". ✅
- **N4 vs time-sensitive offers:** offer alerts are batched, but an offer can expire within hours. Define offers within 24 h of shift start as urgent (sent at once), or offers can expire before anyone sees them.
- **AC 16 is ambiguous:** say when the first batched push goes out (immediately, then bundle for an hour?).
- **States not covered:** what the **taker** sees about whose shift it is (policy P1 allows first name + last initial); the screen for the shift-changed case (B4).
- **Accessibility:** status labels (Offered / Taken / Approved / Expired) need text or icons, not colour alone.

### Data (Lena)
- **No targets or rollout plan** (B6).
- **Good news:** the event log already supports the intent's metrics:
  - time to fill = `approved.occurred_at − offered.occurred_at`;
  - fill rate = approved ÷ offered;
  - expiry rate;
  - automatic vs manual (`approval_mode`);
  - share of after-publish changes made by hand-off = approved hand-offs ÷ (approved hand-offs + manager edits after publish; that count is in the warehouse).
- **Guardrails:** no-show rate (warehouse) and zero approvals over the limit (check `to_worker_week_hours_after`).
- **Can it move in a beta?** Edits per location and time to fill, yes. Churn, no; say so in the rollout section.
- **New trust signal from automatic approval:** track how many locations switch to manual (UC-7). Log setting changes (who changed the mode, and when). It's also useful for compliance.

### Policy, with `policy-compliance` and `policy-privacy`
| Rule | Applies? | How the spec meets it | Concern |
|---|---|---|---|
| C1 | Yes | NFR-1 fields, including `initiated_by` and `approval_mode` | — |
| C2 | Yes | BR-12 | A manager reversal would be employer-initiated (open question) |
| C3 | Yes | Explicit "Take" (UC-2) | — |
| C4 | Yes | BR-2e, re-checked at the take | Hour counting (B3) |
| C5 | Indirectly | Out of scope for hand-offs | Applies to reversals |
| C6 | Yes | 3-year retention | Export not in v1 |
| C7 | Yes | — | **Not met** (B2) |
| P1, P3 | Yes | BR-9; copy uses first name + initial | Specify the taker's view |
| P2 | Yes | BR-8 | — |
| P4 | Yes | IDs only | — |
| P5 | Later | Export later | Log exports when built |
| P6 | Yes | Event fields have purposes, retention 3 years | **No retention period for the offerer's note** |

## 5. Non-blocking suggestions
1. **Keep the artifact chain consistent with the intent.** Update the intent to show the auto-approval question as decided, and restate the riskiest assumption for automatic mode: coworkers take offered shifts, and managers trust automatic approvals.
2. **Fix the evidence reference:** Harbor Foods' Fair Workweek ask is Slack **line 13**, not 12 (section 10, C5 row).
3. **Possible cut:** if you don't confirm the manual-mode setting (UC-7), remove UC-3B, AC 7–9 and AC 17, and the reminder for TAKEN offers. That makes v1 noticeably smaller.
4. **Log changes to the approval setting** (UC-7) as events, because they record who decided the employer wouldn't approve each hand-off.

## 6. Asks for other teams (add to their backlogs)
| Team / person | Ask | Why | Needed by |
|---|---|---|---|
| **Legal: Nadia Haddad** | 1) Rest-between-shifts rules for our customers' locations, and whether employee-initiated takes need a block, a warning or consent (B1). 2) Is the in-app record enough documentation for the voluntary-swap exemption, and does automatic approval or a manager reversal change that? 3) Minor-worker rules and a safe default until a flag exists (B2). 4) Paid-sick-leave review of the copy and flow. 5) Overtime counting: workweek split, multiple locations, daily overtime; is an account always one employer? (B3) 6) Is the C6 export required at GA? | Legal exposure for customers in predictive-scheduling cities | Before spec approval |
| **Platform: Raj Patel** | 1) `audit_events`: Q1 date, fit with our 22 fields, append-only guarantee, ≥ 3-year retention, queries by account, location, date and worker (NFR-6, NFR-7). 2) A permission for "change hand-off approval mode" (manager vs account admin), if Platform owns roles. 3) Who builds the CSV export of change history? (Slack line 20 suggests our pod.) | Storage and permissions we depend on | Before engineering starts |
| **Owner of worker profile data (unclear: ask Daniel Okafor)** | A `minor` flag or date of birth on workers; a per-location minimum-rest setting | Needed for B1 and B2 | Before GA |
| **Security & Privacy: Kenji Mori** | Review the event payload and the 3-year retention against employee privacy rights; set a retention period for the offerer's note (P6); export access logging (P5) for later | Privacy sign-off | Before spec approval |
| **Data: Lena Fischer** | Analytics event names (`shift_swap_*` vs `shift_handoff_*`); a beta dashboard covering time to fill, fill rate, expiry rate, automatic vs manual and mode switches, with guardrails (no-shows, overtime); matched control accounts | Measuring the beta (B6) | Before beta |
| **Integrations pod** | 1) Confirm payroll export shows the new assignee after a hand-off (does it read the schedule or clock-ins?). 2) Fair Workweek premium calculation and the C5 flag (Harbor Foods ask #3, Slack line 13) will need our events. Bet B puts "labor-law tooling" with Platform + Integrations (strategy line 21). | Correct pay; compliance roadmap | Before beta |
| **Support: Grace Liu** | Help article and macros; at least 1 week notice before the beta (`team.md`); known limitations list | Launch readiness | 1 week before beta |
| **Product Marketing: Owen Murphy** | Name it "Give away a shift"; sales talk track that doesn't promise cross-location or reversal | Consistent naming; no overpromising | Before beta |
| **Sales: Tom Reyes** | Check automatic vs manual default with 3–5 prospects, including Harbor Foods | Default-mode decision | Before GA |

Prerequisites inside your own pod (not other teams): WX-215 (Sam), WX-210 (Wei + Ana), validating timings with managers (Marco), estimates (Priya).

## 7. Flagged-concern rows to paste into the spec
| # | Concern | Raised by | Owner | Resolution |
|---|---|---|---|---|
| 1 | Minor workers can't be checked (C7); automatic approval raises the risk | policy-compliance | Nadia Haddad | Open |
| 2 | No minimum rest between shifts; zero-gap takes allowed (AC 3) | spec-review (legal) | Nadia Haddad | Open |
| 3 | Weekly hours counted by start week and per location; no daily overtime | spec-review (legal) | Nadia Haddad + Sam Okoro | Open |
| 4 | Feature must not read as "find your own replacement" when sick | spec-review (legal) | Nadia Haddad + Marco Rossi | Open |
| 5 | Change-history export (C6) not in v1; required for GA? | policy-compliance | Nadia Haddad | Open |
| 6 | No retention period for the offerer's note (P6) | policy-privacy | Kenji Mori | Open |
| 7 | Manager not warned before an untaken offer expires (N3) | policy-ux-writing | Marco Rossi | Open |
