# Spec: Hand off a shift (v1)

- **Intent:** [`work/intents/hand-off-a-shift-intent.md`](../intents/hand-off-a-shift-intent.md) · **Product owner:** PM, Workforce Experience · **Version:** v0.7 · **Status:** draft
- **Reviews:** [v0.2 review](../reviews/hand-off-a-shift-spec-review.md) · [v0.3 review](../reviews/hand-off-a-shift-spec-v0.3-review.md) · [v0.4 review](../reviews/hand-off-a-shift-spec-v0.4-review.md)
- **Linear (epic):** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Tickets:** [`work/tickets/README.md`](../tickets/README.md), which maps every Linear issue to its ticket file
- **System behavior (OpenSpec):** [`openspec/changes/add-shift-handoff/`](../../openspec/changes/add-shift-handoff/): proposal, design, tasks and spec deltas. Validated with `openspec validate --strict`. **This document keeps the product side:** why, scope, decisions, legal, policy, metrics, rollout, concerns and open questions.
- **Policy owners consulted:** compliance ☐ · privacy ☐ · UX writing ☐. Legal questions are collected in section 10.
- **Name in the product:** "Give away a shift". "Hand off" is the internal name (`policy-ux-writing`).
- **Change log:**
  - **v0.2:** automatic approval when the taker is eligible; manager notified.
  - **v0.3:**
    - legal section;
    - simple overtime rule;
    - sick-leave copy note;
    - minors (`birth_date`);
    - a manager's change cancels the open offer;
    - evening digest;
    - metrics and rollout plan.
  - **v0.4 — PM decisions, 2026-11-17, after the v0.3 review:**
    - workers added after the minors confirmation need a birth date or an "18 or older" tick;
    - the outcome metric counts only manager-made edits, and every schedule change records its source;
    - turning hand-offs off for a location cancels its open offers;
    - no web inbox: managers get push + email, and manual approvals reuse the manager-mobile approval screen from WX-212;
    - minimum rest is removed from v1;
    - manual mode and `birth_date` are kept.
  - **v0.5 (PM decision, 2026-11-17):** nobody can approve a hand-off they offered or took (BR-17).
  - **v0.6 (2026-11-18):** system behavior moved to OpenSpec.
    - Use cases, state model, business rules, notifications, acceptance criteria and NFRs (sections 4–8 and 14) now live in `openspec/changes/add-shift-handoff/`, with their IDs kept. The table in section 4 maps every ID.
    - The overnight-overlap fix is its own change, `fix-overnight-shift-overlap`.
    - The v0.5 text is in git history (commit `9e0e8a4`).
  - **v0.7 (PM decisions, 2026-11-18, after the OpenSpec review):**
    - hand-offs are off at every location by default; a manager switches them on (section 9, 13.2);
    - six v0.5 behaviors dropped in the migration are restored in OpenSpec;
    - binding rules moved from `design.md` into the OpenSpec specs;
    - the intent is aligned with the spec;
    - **no default approval mode:** the manager chooses automatic or manual when switching a location on (replaces "automatic by default" from v0.2);
    - a taker withdrawing before manual approval is deferred to phase 2.
    - **plan B for approval:** automatic approval only, if manual approval isn't ready or managers don't approve in time (section 9);
    - phase-1 results are read by approval mode, with expiries split into untaken vs waiting for approval (section 12);
    - **riskiest assumption** fixed as "Coworkers take offered shifts in the app before the offer expires" (section 12), and used the same way in the intent, OpenSpec and tickets.

## 1. Summary
A worker who can't work a shift offers it to eligible coworkers at the same location. The first eligible coworker to take it gets it:
- **Automatically**, if the location chose automatic approval. The manager is notified.
- **After the manager approves**, if the location chose to approve each hand-off.

Each location's manager picks the mode when switching hand-offs on; there's no default.

**Rules that keep it safe:**
- nobody can take a shift that would put them over their weekly hour limit;
- workers under 18 can't take hand-offs.

**What managers get:** push and email alerts, including an evening digest of offers nobody has taken yet. Manual approvals happen in the manager mobile app.

Until approval, the original worker keeps the shift and stays responsible for it. Every step is written to an event log, so we can prove who initiated each change and add an export later.

## 2. Scope
| In v1 | Not in v1 |
|---|---|
| Offer a shift to all eligible coworkers at the same location | Two-way swaps |
| Coworker takes it; approved automatically if eligible, or by the manager. The location chooses the mode when switching on; there's no default. | Open shifts posted by the manager |
| Weekly-limit check: going over the limit means not eligible | Any overtime logic beyond that: daily overtime, splitting overnight hours across workweeks, counting hours at other locations (L1) |
| Minors safeguard: birth date or "18 or older" tick on workers; under-18s can't take hand-offs | Age-band rules for minors (v2, after Legal) |
| Manager alerts by **push and email**: evening digest, short-notice alerts, approval requests | **Minimum rest between shifts.** Locations under rest rules stay out of the rollout until Legal answers L2 and a later version adds the rule. |
| Manual approvals in the **manager mobile app**, reusing the time-off approval screen (WX-212) | A manager **web inbox**; approving in the web app |
| A manager's change to a shift, or switching hand-offs off, cancels open offers | Pickup across locations; custom auto-approve conditions; SMS |
| Event log of every step and settings change; source tag on every schedule change | The history screen and CSV export (the log is designed for them) |
| Feature flag, location activation and kill switch (section 13) | The predictive-scheduling premium flag (policy C5) |

## 3. Actors
| Actor | Who | Uses |
|---|---|---|
| **Offerer** | The worker assigned to the shift | Worker mobile app |
| **Taker** | An eligible coworker at the same location | Worker mobile app |
| **Manager** | Every manager of the shift's location | **Manager mobile app** (approvals, reusing WX-212), **push and email** (alerts and digest), **manager web app** (location settings, worker birth dates) |
| **System** | Automatic approval, expiry, reminders, digests, eligibility checks | — |
| **ShiftNest staff** | PM / engineering | Feature flag (section 13) |

## 4–8. Use cases, state model, business rules, notifications and acceptance criteria → OpenSpec
These sections moved to [`openspec/changes/add-shift-handoff/`](../../openspec/changes/add-shift-handoff/) in v0.6:
- requirements use SHALL/MUST;
- every acceptance criterion is a scenario named "(AC n)";
- every requirement cites its v0.5 IDs in brackets.

AC 24 was already removed in v0.4.

| v0.5 | Now in OpenSpec (capability: requirement) |
|---|---|
| UC-1, BR-1 | `shift-handoff`: Offering a shift |
| BR-8 | `shift-handoff`: Optional note for the manager |
| UC-2, BR-3 | `shift-handoff`: Taking an offered shift; Eligibility is re-checked |
| UC-3A, BR-6 | `shift-handoff`: Automatic approval |
| UC-3B, BR-6, BR-17 | `shift-handoff`: Manual approval; No self-approval |
| UC-4, BR-7 | `shift-handoff`: Offer expiry |
| UC-5 | `shift-handoff`: Offerer cancels |
| UC-6, BR-13, BR-15 | `shift-handoff`: Manager alerts for automatic approvals; Evening digest and short-notice alerts; Reminders before expiry. `notifications`: Manager notification email |
| UC-7, BR-4 | `shift-handoff`: Location activation; Approval mode per location; Turning a location off cancels its open offers |
| UC-8, BR-14 | `shift-handoff`: A manager's change cancels the open offer; Account feature flag and kill switch |
| Section 5 (state model) | `design.md` D1, D2; `shift-handoff`: Offer status and simultaneous actions |
| BR-2a, b, c, f | `shift-handoff`: Basic eligibility |
| BR-2d | `shift-handoff`: No overlapping shifts for takers; change `fix-overnight-shift-overlap` (`shift-assignment`) |
| BR-2e, BR-11 | `shift-handoff`: Weekly hour limit for hand-offs; `design.md` D3 |
| BR-2h, BR-16 | `shift-handoff`: Minors can't take hand-offs; `worker-profile`: Age information, and Age information required while hand-offs are on |
| BR-5 | `shift-handoff`: Offerer stays responsible until approval; `attendance`: No-show detection |
| BR-9 | `shift-handoff`: Coworker privacy |
| BR-10, section 7 | `shift-handoff`: Hand-off notifications; `design.md` D7 (triggers, recipients and copy) |
| Section 7, sick-leave copy note | `shift-handoff`: Copy is safe for sick leave |
| BR-12 | `handoff-event-log`: Hand-offs are employee-initiated |
| AC 1–31 | Scenarios named "(AC n)" across the change's spec deltas |

## 9. Decisions and proposed defaults
| Topic | v0.4 position | Status | Evidence for the exact value? |
|---|---|---|---|
| Approval | Both modes kept, **no default**: the manager chooses automatic or manual when switching a location on (2026-11-18; replaces "automatic by default") | **PM decided** | Mixed. Customers asked for approval (churn lines 5 and 13; SUP-4453, SUP-4465). "Or at least see it" (interview 01 line 20) supports notify-only. CrewCal offers both modes (`crewcal.md` line 13). |
| Overtime | Over the weekly limit = not eligible; no further overtime logic | **PM decided** | Yes: interview 01 line 20; SUP-4465 |
| Manager channels | Push + email; manual approvals in the manager mobile app (reusing WX-212); no web inbox | **PM decided** | WX-212 is 60% done (`backlog.csv` line 6); transactional email exists (SUP-4418, SUP-4491) |
| Minimum rest | Removed from v1; affected locations excluded from the rollout | **PM decided** | — |
| Minors | `birth_date` + "18 or older" tick; under-18s can't take; activation confirmation; new workers need one or the other | **PM decided**; Legal to confirm (L5) | The data model has no such field today (`app/src/schedule.js` line 6; `app/data/seed.json` workers) |
| Shift changed or location switched off | Cancel open offers | **PM decided** | — |
| Plan B for approval | Keep manual approval in v1 (managers choose the mode). if manual approval (WX-309) can't be ready for phase 1, or phase 1 shows managers don't approve in time (requests expiring while waiting for approval), switch to automatic approval only and revise the requirements then. | **PM decided 2026-11-18** | Triggers: Ana's capacity (Q1 decision record, D1) or phase-1 data |
| On by default? | Off at every location by default; a manager or admin switches it on, after the minors confirmation. At GA the account flag is on for Pro and Business. | **PM decided 2026-11-18** | The minors safeguard needs a manager's confirmation per location (BR-16); single-location owners don't want it (interview 04 line 9) |
| Self-approval | Not allowed; manual-mode requests go to other managers and admins (BR-17) | **PM decided** | — |
| Outcome metric | Count manager-made after-publish edits only; tag every change with its source | **PM asked for a proposal**; this is it (section 12) | Definition in `company/metrics.md` line 10 |
| Offer and expiry timing | Offers until 4 h before start; expiry 2 h before start | Proposed | **No.** Placeholders; validate with Marco and 3–5 managers |
| Manager digest | Evening (**PM decided**); 19:00 / 36 h window / 4 h short-notice: proposed | Partly | Evenings are when managers sort out coverage ("Sunday nights are my coverage night", interview 01 line 10); the exact hour isn't evidenced |
| Offerer note retention | 90 days after the final state | Proposed | No; Kenji to confirm |

**Minors: options considered for the new field**

| Option | Pros | Cons | Choice |
|---|---|---|---|
| **`birth_date`, plus an "18 or older" tick for adults** | Correct on any shift date, and supports v2 age bands. The tick spares managers from entering adults' birth dates. | Sensitive personal data; needs privacy review (P6) | **Chosen** |
| Yes/no `is_minor` flag only | Simplest | Goes stale on the 18th birthday; can't support age bands | Not chosen |
| Age band (under 16 / 16–17 / 18+) | Supports v2 rules | Also goes stale | Not chosen |
| Import from the payroll provider | No manual entry | Depends on Integrations and each provider | Later |

## 10. Legal and regulatory review
ShiftNest and its customers are fictional, but these are real US legal areas. This is not legal advice. Each row is a question for **Nadia Haddad (Legal)**, or Kenji Mori where noted.

| # | Area | v0.4 position | Question for Legal | Needed before |
|---|---|---|---|---|
| **L1** | Overtime (federal weekly overtime; some states, e.g. California, also have daily overtime) | BR-2e: over the weekly limit = not eligible. Accepted for v1: no workweek-boundary split, no hours from other locations, no daily overtime (BR-11). | Is that acceptable for beta and GA? Is a ShiftNest account always one employer (e.g. franchises)? | GA |
| **L2** | Rest between shifts ("clopening"; e.g. Seattle, Oregon, Chicago, NYC, Philadelphia set minimum rest, often with consent and premium pay) | **Not in v1.** Locations under such rules stay out of the rollout (section 13). | Which of our customers' locations are affected and which values apply? Is "not eligible" enough, or do we need consent + premium? Do rest rules count shifts at other locations of the same employer? | Enabling those locations (needs a later version) |
| **L3** | Predictive scheduling: the voluntary-swap exemption | Explicit offer and take, timestamps and `initiated_by = employee` are logged | Is the in-app record enough written documentation? Does automatic approval, with no explicit employer approval, change that? | Enabling predictive-scheduling locations |
| **L4** | Manager changes after approval | A normal employer-initiated edit, as today; before approval it cancels the offer (BR-14) | Confirm premium-pay treatment of a manager change made after approval. Must we show anything to the manager? | GA |
| **L5** | Child labour (federal rules for 14–15-year-olds; state rules for 16–17-year-olds) | BR-16: birth date or "18 or older" tick; under-18s can't take; activation confirmation; new workers must have one of the two | Is that enough for v1? Which age-band rules for v2? | Beta |
| **L6** | Paid sick leave (no requirement to find a replacement) | Copy note, section 7 | Review copy, help text and empty states | Beta |
| **L7** | Record keeping | Events kept ≥ 3 years, append-only (NFR-3, NFR-4) | Is 3 years enough everywhere we operate? Is the admin export (policy C6) required at GA? | GA |
| **L8** | Employee privacy (e.g. California's privacy law covers employee data) | IDs only in events; birth date and age tick visible to managers and admins only | (Kenji) Legal-retention basis for deletion requests; handling and retention of birth dates; names in the 3-year log after a worker is deleted | Beta |

## 11. Policy check
| Policy | How this spec complies | Concern |
|---|---|---|
| C1 Record every change | NFR-1: shift, from, to, time, actor, `initiated_by`, `approval_mode`, `cancel_reason` | — |
| C2 Voluntary means documented | BR-12; the offer and the take are explicit actions in the product; BR-17 keeps the approver separate from the people involved | L3 |
| C3 Both workers consent | The taker must tap "Take" (UC-2) | — |
| C4 Overtime visible before approval | BR-2e makes over-limit coworkers ineligible, checked at the take, so no approval, automatic or manual, can go over the limit | L1 (known limitations) |
| C5 Notice windows | Hand-offs are employee-initiated; manager changes after approval are employer edits, as today | Harbor Foods needs premium help later (Slack line 13); L4 |
| C6 Retention and export | NFR-4: 3 years; export later | L7 |
| C7 Minors | BR-2h, BR-16 (including workers added later) | L5 |
| P1, P3 Coworker visibility | BR-9; notifications use first name + last initial | — |
| P2 No reason required | BR-8 | — |
| P4 Analytics events | IDs only (NFR-5) | — |
| P6 New data fields | `birth_date`, the "18 or older" tick and the offerer note have a stated purpose and retention (section 14, BR-8) | Kenji to confirm (L8) |
| N1, N3, N4 Notifications | BR-10, BR-13, BR-15: managers are told by push **and** email before anything expires | Depends on the Android push fix WX-210; managers who only use the web can't approve in manual mode (section 16) |

## 12. Success metrics
**Why the outcome metric changed in v0.4.** Today every change to a published schedule is made by a manager by hand. That's the coverage-chaos number: about 5.2 edits per location per week. With this feature, an approved hand-off also changes the published schedule. If the warehouse counted hand-offs as "edits", a feature that works would make the number go **up**, and the beta would look like a failure. So:
- **Outcome metric:** count only edits made by managers. This should go **down**.
- **Watch metric:** the total of manager edits plus hand-offs, to see whether changes moved into the app or simply grew.

Every schedule change now records its source (NFR-9).

There's no evidence yet to set numeric targets. **Phase 1 of the rollout sets the baselines.** Until then, "success" means beating matched control accounts while every guardrail holds.

**Riskiest assumption** (PM decision 2026-11-18): *Coworkers take offered shifts in the app before the offer expires.* If they don't, offers expire and the original worker still has to go in, however well approval works. Phase 1 is judged mainly on **fill rate and expiry rate**. Approval-mode changes and, in manual locations, time to approval are watched as secondary signals.

**Reading the results (PM, 2026-11-18):** every phase-1 metric is reported by approval mode, and expiries are split into "nobody took it" and "taken, waiting for approval". The events already carry what's needed (`handoff.taken`, `approval_mode`, `handoff.expired`). This keeps slow approvals from looking like coworkers not taking shifts.

| Metric | Definition (source) | Baseline | Target | Type |
|---|---|---|---|---|
| **Manager-made after-publish edits per location per week** | Schedule changes after publishing with `source = manager_edit` ÷ active locations (warehouse) | ≈ 5.2. Today every after-publish edit is manager-made (`weekly-metrics.csv`, weeks of Oct 19 – Nov 9: 5.16–5.25). | Lower than matched control | **Outcome** |
| Total after-publish changes per location per week | Manager edits + approved hand-offs (warehouse) | ≈ 5.2 (same) | Watch: flat means changes moved into the app; a rise means people change more | Watch |
| Share of after-publish changes made by hand-off | approved hand-offs ÷ total after-publish changes | 0 | Grows | Leading |
| Fill rate | approved ÷ offered (events) | New | Set after phase 1 | **Phase-1 decision metric** (tests the riskiest assumption) |
| Expiry rate | expired ÷ offered (events) | New | Set after phase 1 | **Phase-1 decision metric** |
| Approval-mode changes | Locations switching between automatic and manual (settings events) | — | Watch | Watch (trust in automatic approval) |
| Time to fill | Median of `approved.occurred_at − offered.occurred_at` (events) | Not measurable today (`company/metrics.md`) | Set after phase 1 | Leading |
| Adoption | % of activated locations with ≥ 1 offer per week (events) | New | Set after phase 1 | Leading |
| **Guardrail:** no-show rate | Warehouse | ≈ 3.1% (same weeks: 2.97–3.23%) | Not worse than control | Guardrail |
| **Guardrail:** hand-offs approved over the limit | `to_worker_week_hours_after` > limit (events) | — | **0** | Guardrail |
| **Guardrail:** minors taking hand-offs | Events joined with `birth_date` | — | **0** | Guardrail |
| **Guardrail:** self-approvals | Approval events whose `actor_user_id` equals `from_worker_id` or `to_worker_id` (events) | — | **0** | Guardrail |
| **Guardrail:** event integrity | State changes reconciled daily against events (NFR-8) | — | **100%** | Guardrail |
| Support load | Tickets tagged hand-off (Support) | — | Watch | Signal |
| Lagging | Monthly logo churn 2.6% → 2.0% (Q1 OKR, `company/strategy.md`); worker WAU rate ≈ 41%, excluding the week of Oct 12 (analytics outage, Slack line 71) | — | Not provable in a beta | Lagging |

Events, source tagging and dashboards: Lena Fischer (section 16).

## 13. Rollout plan
How ShiftNest rolls out features to part of the customer base isn't documented in this repo. The only guidance is the spec template: "Flag, beta cohort, events to instrument, kill switch, success/stop criteria" (`templates/spec.md` line 42). **This plan is a proposal. Confirm the flag tooling and the mobile release process with Priya and Raj.**

**13.1 Controls**
Feature flag (kill switch), location activation, approval mode and minimum app version: see `design.md` D8 in [`openspec/changes/add-shift-handoff/`](../../openspec/changes/add-shift-handoff/). They're specified as requirements in `shift-handoff`.

**13.2 Phases**
| Phase | Who | Length | Entry criteria | Exit criteria |
|---|---|---|---|---|
| **0. Internal** | ShiftNest test accounts | 1 week | WX-215 fixed; WX-212 approval screen finished; manager email works; all acceptance criteria pass in staging | Event integrity 100%; no S1/S2 bugs open |
| **1. Closed beta** | About 20 Pro accounts with 3–12 locations (PROPOSED size), hand-picked, plus matched control accounts. Start with current customers who asked for this: Casa Verde, Bao Down, Tandoor Express, Greenleaf Grocers, FitHub Studios (support tickets), and Daybreak Coffee's non-Seattle locations. Each location's manager chooses the approval mode; results are reported by mode. | 3–4 weeks | Phase 0 passed. WX-210 shipped and Android push delivery back to ≈ 97% (its August level, Slack line 54). Minors confirmation done per location. Source tagging live in the warehouse (NFR-9). Support briefed ≥ 1 week ahead (`team.md` line 27). L5, L6 and L8 answered. **No locations under rest or predictive-scheduling rules.** | All guardrails held. Fill rate, expiry rate, time to fill and approval-mode changes measured, and GA targets set from them. |
| **2. Open beta** | Any Pro or Business account with 2+ locations can opt in through Customer Success. Predictive-scheduling locations join once L3 is answered. Locations under rest rules stay out (L2; minimum rest isn't in v1). | 4 weeks | Phase 1 exit met; targets set | Beta beats matched control on manager-made edits per location; guardrails held; targets met |
| **3. GA** | The account flag is on for all Pro and Business accounts; Starter gets it on request, because single-location owners don't need it (interview 04 line 9). **Every location stays off until a manager switches it on** (after the minors confirmation). Locations under rest rules stay out. | — | Phase 2 exit met; L1, L4 and L7 answered; Legal and Privacy sign-off | — |

**13.3 Stop criteria**
- **Kill switch, any phase:**
  - any hand-off approved over a worker's limit;
  - any minor taking a hand-off;
  - any hand-off approved by its own offerer or taker;
  - events missing or duplicated in the daily reconciliation;
  - a security or privacy incident.
- **Pause (no new accounts):**
  - no-show rate in beta accounts rises above control;
  - expiry rate stays high, meaning coworkers aren't taking offers. The threshold is set after phase 1.

**13.4 Communications**
- **Support (Grace Liu):** help article, macros and known limitations, at least 1 week before each phase.
- **Product Marketing (Owen Murphy):** launch tier; the name "Give away a shift".
- **Sales (Tom Reyes):** talk track that doesn't promise cross-location pickup, swaps, reversal or an audit export.
- **Managers of activated locations:** in-app announcement and email.

## 14. Non-functional requirements: event log and data → OpenSpec
Moved in v0.6:

| v0.5 | Now |
|---|---|
| NFR-1 to NFR-6, NFR-8 | `handoff-event-log` capability |
| NFR-7 (storage) | `design.md` D5 |
| NFR-9 (source of every schedule change) | `schedule-editing`: Post-publish change records |
| Hand-off event fields, settings event fields | `design.md` D5; `handoff-event-log`: Event content, Settings events |
| New data fields (policy P6) | `design.md` D6; `worker-profile`: Age information |

## 15. Flagged concerns
| # | Concern | Raised by | Owner | Resolution | Status |
|---|---|---|---|---|---|
| 1 | Minors couldn't be checked (C7) | policy-compliance | Nadia Haddad | `birth_date` / "18 or older" tick; under-18s can't take (BR-16) | Proposed; L5 |
| 2 | No minimum rest between shifts | spec-review v0.2 (legal) | Nadia Haddad | Out of v1; locations under rest rules excluded from the rollout | PM decision; L2 |
| 3 | Weekly hours counted by start week and per location; no daily overtime | spec-review v0.2 (legal) | Nadia Haddad + Sam Okoro | Accepted known limitation (PM decision) | Accepted risk; L1 |
| 4 | The feature must not read as "find your own replacement" when sick | spec-review v0.2 (legal) | Nadia Haddad + Marco Rossi | Copy note (section 7) | Open until the copy review; L6 |
| 5 | Change-history export (C6) isn't in v1 | policy-compliance | Nadia Haddad | Deferred | Open; L7 |
| 6 | No retention period for the offerer's note (P6) | policy-privacy | Kenji Mori | 90 days after the final state (BR-8) | Proposed |
| 7 | Managers weren't warned before an untaken offer expired (N3) | policy-ux-writing | Marco Rossi | Evening digest + short-notice alert, push + email (BR-15) | Resolved; timings to confirm |
| 8 | Shift changed while an offer was open was undefined | spec-review v0.2 | Sam Okoro | Offer cancelled (BR-14, UC-8) | Resolved |
| 9 | No metrics or rollout plan | spec-review v0.2 | PM + Lena Fischer | Sections 12 and 13 | Resolved; numeric targets after phase 1 |
| 10 | Workers added after the minors confirmation were treated as 18+ | spec-review v0.3 | PM | Birth date or "18 or older" tick required when adding; neither = not eligible (BR-16, AC 27) | Resolved |
| 11 | Outcome metric could count hand-offs as edits | spec-review v0.3 | Lena Fischer | Count manager-made edits only; source tag on every change (section 12, NFR-9) | Resolved; Lena to implement |
| 12 | Switching a location off left open offers undefined | spec-review v0.3 | Sam Okoro | Cancel with `location_disabled` (BR-14, AC 28) | Resolved |
| 13 | Manager web inbox assumed but not documented | spec-review v0.3 | Priya Nair | No web inbox: push + email; approvals in the manager mobile app, reusing WX-212 | Resolved (PM decision) |
| 14 | Names unavailable in the 3-year log after a worker is deleted | spec-review v0.3 | Kenji Mori + Raj Patel | Keep minimal identity for the retention period (proposed) | Open; L8 |
| 15 | Approval and settings permissions undefined (incl. shift leads) | spec-review v0.3 | Raj Patel + PM | Define roles; enforce on the server | Open |
| 16 | A shift lead could approve a hand-off they offered or took | spec-review v0.4 | PM | Nobody can approve their own hand-off (BR-17, AC 30–31) | Resolved |
| 17 | Phase-1 metrics could mix coworker and manager behavior | spec-review v0.7 | Lena Fischer + PM | Report by approval mode; split expiries into untaken vs waiting for approval (section 12) | Resolved (PM) |
| 18 | Capacity fallback contradicted "no default approval mode" | spec-review v0.7 | PM + Priya Nair | Plan B: automatic only, requirements revised then (section 9) | Resolved (PM) |
| 19 | Binding rules sat only in OpenSpec `design.md` | spec-review (OpenSpec) | PM | Moved into the spec requirements | Resolved |
| 20 | A taker can't withdraw while waiting for manual approval | spec-review (OpenSpec) | PM + Sam Okoro | Deferred to phase 2 (DMI-46) | Deferred |
| 21 | Offerer or taker removed while an offer is open | spec-review (OpenSpec) | PM | Not covered in v1 | Accepted gap |
| 22 | Manager edits don't store a full change record (C1) | policy-compliance | Nadia Haddad | Schedule change history project (DMI-34) | Accepted; tracked |
| 23 | Baseline OpenSpec specs for today's system are mocked | spec-review (OpenSpec) | Owners of each area | Confirm before the first archive | Open |
| 24 | Manager email requirement assumes the channel can do it | spec-review (OpenSpec) | Wei Zhang | WX-311 answers first | Open |
| 25 | Offerer and approval reminders can fire at the moment of offering | spec-review v0.7 | Sam Okoro | Minimum offer age before a reminder | Open |
| 26 | No-show guardrail is blind for accounts without clock-in | spec-review (OpenSpec) | Lena Fischer + Aisha Karim | Require clock-in for beta accounts? | Open: PM to decide |

## 16. Open questions and dependencies on other teams
| Question / ask | Who | Blocks |
|---|---|---|
| Legal questions L1–L7 (section 10) | Nadia Haddad | See the "Needed before" column |
| L8: retention basis for employee data, birth dates, names in the 3-year log | Kenji Mori | Beta |
| Managers who use only the web app can't approve in manual mode (approval is on mobile). Is that acceptable for v1, or should the email link to a simple approve page? | PM + Marco | Phase 1 |
| Can WX-212 (time-off approvals, 60% done) take a second request type, and when does it finish? | Ana Lima + Priya Nair | Phase 0 |
| Can our email channel (used today for password resets) send notification emails to managers, with unsubscribe and per-location time zones? | Wei Zhang | Phase 0 |
| Source tag on schedule changes (NFR-9) and the warehouse field; analytics event names; beta dashboard; matched control; sample size | Lena Fischer | Phase 1 |
| Confirm the 4 h / 2 h / 19:00 / 36 h timings | PM + Marco + 3–5 managers | Beta |
| Who owns the worker profile (`birth_date`, "18 or older" tick) and the clock-in kiosk / attendance? | Daniel Okafor | Beta |
| Feature-flag tooling; `audit_events` date and schema fit; permissions (who approves, who changes settings, incl. shift leads) | Raj Patel + Priya Nair | Phase 0 |
| Does payroll export show the new assignee after a hand-off? Plans for Fair Workweek premium tooling | Integrations pod | Phase 1 |
| Beta account list; what may be promised to prospects, incl. Harbor Foods | Aisha Karim + Tom Reyes | Phase 1 |
| Effort and dates | Priya Nair | Planning |
| A taker withdrawing while waiting for manual approval (today they stay on it until the manager decides or the offer expires) | PM + Sam Okoro | **Deferred to phase 2** (PM decision 2026-11-18) |
