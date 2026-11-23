# Design: Add shift hand-offs

## Context
- **Today:**
  - only managers change published assignments;
  - over-limit assignments are only a warning (`openspec/specs/shift-assignment`);
  - the overlap check misses overnight shifts until `fix-overnight-shift-overlap` ships.
- **Push reliability:** Android push delivery is at 91% (Slack line 54), and WX-210 must ship before the closed beta.
- **Team:** Ana Lima is the only mobile engineer.
- **Rollout:** the phases, metrics and legal questions are in the product spec (`work/specs/hand-off-a-shift-spec.md` sections 10, 12, 13).

## Goals / Non-Goals

**Goals:**
- Workers hand off shifts inside ShiftNest, so the schedule stays right.
- Nobody is ever approved over their weekly limit, approved as a minor, or approved by themselves.
- A complete, employee-initiated record of every hand-off, ready for a later export.

**Non-Goals:**
- Everything in the proposal's Out of Scope list.
- Changing how managers assign shifts directly: that stays a warning, not a block, for overtime.

## Decisions

### D1. State model
This table is a summary for engineers. The binding rules are in `specs/shift-handoff` ("Offer status and simultaneous actions").

| From | Event | To | Who |
|---|---|---|---|
| — | offer | OFFERED | Offerer |
| OFFERED | take | TAKEN | Taker |
| TAKEN | auto-approve (same transaction as the take) | APPROVED | System (automatic mode) |
| TAKEN | approve | APPROVED | Manager (manual mode) |
| TAKEN | decline | DECLINED | Manager (manual mode) |
| OFFERED, TAKEN | cancel by offerer | CANCELLED (`by_offerer`) | Offerer |
| OFFERED, TAKEN | manager changes the shift | CANCELLED (`shift_changed`) | Manager (applied by the system) |
| OFFERED, TAKEN | hand-offs turned off for the location | CANCELLED (`location_disabled`) | Manager (applied by the system) |
| OFFERED, TAKEN | feature turned off for the account | CANCELLED (`feature_disabled`) | System |
| OFFERED, TAKEN | expire | EXPIRED | System |

- **Final states:** APPROVED, DECLINED, CANCELLED and EXPIRED.
- **Open offers:** at most one per shift (OFFERED or TAKEN).
- **Automatic mode** still writes both `taken` and `approved`, so takes are counted the same way in both modes.

### D2. Concurrency: first committed change wins
Take, approve, cancel, expiry and manager edits all compete for the same offer row. Use a conditional update on the current status, with a status/version check, inside the transaction that also writes the event. The loser gets "This offer is no longer available" and writes nothing.

*Alternative rejected:* a queue per offer. More moving parts for the same guarantee.

### D3. Eligibility reuses the assignment rules, with one stricter rule
Eligibility calls the same role, availability and overlap checks as `validateAssignment` in `app/src/schedule.js`, after the WX-215 fix. Over the weekly limit is a **block** for hand-offs but stays a **warning** for manager assignment. Evidence:
- "it should stop them going into overtime" (interview 01, line 20);
- SUP-4465;
- policy C4.

Age is a new check, against the worker's age on the shift date.

**Weekly-hours limitations accepted for v1** (binding in `specs/shift-handoff`, "How hours are counted for hand-offs"; BR-11, Legal L1):
- hours count toward the week the shift starts in, so an overnight shift counts in full in its start day's week, with no split at the workweek boundary;
- hours at the account's other locations aren't counted;
- there's no daily overtime.

### D4. Automatic approval in one transaction
In automatic mode, the take, the reassignment and both events are one transaction (`handoff-event-log`, "Events are written with the change"). There's no window where a shift is TAKEN but unassigned.

### D5. Event log storage [NFR-7]
The field list below is a summary. The binding field requirements are in `specs/handoff-event-log`.

Write to Platform's shared `audit_events` table if it's ready in Q1 (Slack line 20; DMI-8). Otherwise, write to a Workforce table with the same fields, and migrate later.

| Field | Example | Why |
|---|---|---|
| `event_id` | UUID | Deduplication |
| `event_type` | `handoff.offered`, `.taken`, `.approved`, `.declined`, `.cancelled`, `.expired`, `.reminder_sent` | What happened |
| `occurred_at` | `2026-11-28T18:05:12Z` | When (C1) |
| `handoff_id` | UUID | Groups one offer's events |
| `account_id`, `location_id`, `location_timezone` | IDs; `America/Los_Angeles` | Scope; local-time display |
| `shift_id`, `shift_start`, `shift_end`, `shift_role` | ID, UTC times, `barista` | Which shift (C1) |
| `from_worker_id`, `to_worker_id` | IDs | Previous and new worker (C1) |
| `actor_user_id`, `actor_type` | ID; `worker` / `manager` / `system` | Who did it (C1) |
| `initiated_by` | `employee` | Voluntary, documented (C2) |
| `approval_mode` | `auto` / `manual` | Person or system approved |
| `cancel_reason` | `by_offerer` / `shift_changed` / `location_disabled` / `feature_disabled` | Why cancelled |
| `reminder_type` | `offerer` / `digest` / `short_notice` / `approval` | Which reminder |
| `status_from`, `status_to` | `OFFERED` → `TAKEN` | Transition |
| `to_worker_week_hours_after` | `38.0` | Proves the limit held (C4) |
| `client` | `ios` / `android` / `web` / `system` | Platform diagnosis |
| `schema_version` | `1` | Safe schema changes |

### D6. New data fields (policy P6)
| Field | Where | Purpose | Who can see it | Retention |
|---|---|---|---|---|
| `birth_date` | Worker profile | Age on a shift date, for child-labour eligibility | Managers and admins | While the worker is on the account; deleted on removal unless Legal says longer (L8) |
| `is_18_or_older` | Worker profile | Confirms an adult without a birth date | Managers and admins | Same as `birth_date` |
| `minors_confirmed_by`, `minors_confirmed_at` | Location settings | Shows the minors confirmation was given | Managers and admins | While the location exists; changes logged |
| Schedule-change `source`, `handoff_id` | Schedule change records | Separates manager edits from hand-offs | Internal analytics | Same as schedule history |
| Offerer note | Offer record | Context for the manager | Managers only | 90 days after the final state (PROPOSED) |

### D7. Notifications and copy
The recipients are binding in `specs/shift-handoff`; the copy below is example text for Marco to finalize.

Managers get **push and email**; there's no web inbox in v1. The copy follows `policy-ux-writing`, and Marco Rossi owns the final wording (WX-315).

| When | Who | Channel | Example (≤ 90 characters, day + local time) |
|---|---|---|---|
| Offer created | Eligible coworkers | Push (urgent within 24 h, otherwise batched) + in-app list | "A Sat Nov 28, 1:00–9:00 PM barista shift is up for grabs. Tap to take it." |
| Approved automatically | Managers | Push (batched) + evening digest | "Diego M. now works Keisha T.'s Sat Nov 28, 1:00–9:00 PM shift. Approved automatically." |
| Taken (manual mode) | Approvers other than the offerer and taker | Push + email | "Diego M. wants to take Keisha T.'s Sat Nov 28 shift. Approve or decline." |
| Taken (manual mode) | Offerer | Push | "Diego M. took your Sat Nov 28 shift. Waiting for your manager." |
| Approved | Offerer + taker | Push | "Approved: your Sat Nov 28 shift is now Diego M.'s." / "You're on Sat Nov 28, 1:00–9:00 PM." |
| Declined | Offerer + taker | Push | "Not approved. Your Sat Nov 28 shift is still yours." |
| Evening digest | Managers | Push + email | "2 offered shifts in the next 36 hours have no taker yet. Tap to review." |
| Short-notice alert | Managers | Push + email | "Nobody has taken Keisha T.'s Sat 1:00 PM shift. The offer ends at 11:00 AM." |
| Approval reminder | Approvers | Push + email | "Approve or decline Diego M.'s request before 11:00 AM." |
| Offerer reminder | Offerer | Push | "Nobody has taken your Sat Nov 28 shift yet. It's still yours." |
| Expired | Offerer (+ managers, taker) | Push | "Nobody could take your Sat Nov 28 shift in time. It's still yours." |
| Shift changed by manager | Offerer | One push. Once WX-211 is live: WX-211's republish push, with the cancellation added by this change. Before that: a hand-off push | With WX-211: "Your Sat Nov 28 shift is now 2:00–10:00 PM, so your offer was cancelled." Before: "Your manager changed your Sat Nov 28 shift, so your offer was cancelled." |
| Shift changed by manager | Taker | Push (this change) | "Your manager changed the Sat Nov 28 shift you took, so the offer was cancelled." |
| Location turned off | Offerer + taker | Push | "Giving away shifts was turned off at your store. Your Sat shift is still yours." |
| Feature turned off | Offerer (+ taker) | Push | "Giving away shifts is paused. Your Sat Nov 28 shift is still yours." |

**Overlap with schedule-change pushes (WX-211).** Neither change depends on the other; either can ship first. WX-211 changes the republish push: only workers whose own shifts changed get it, and it says what changed. WX-211 also keeps a per-worker record of what each worker was last told.

Before WX-211, the republish push is the all-worker "Your schedule was updated", so there's no per-shift push that could repeat a hand-off push. Nothing breaks if hand-offs ship first. Once both are live, this change uses WX-211's record in two ways (task 3.4, done by whichever ships second; a separate follow-up ticket if hand-offs ship first):
- an approved hand-off is marked as already notified to the offerer and the taker, so a later republish doesn't repeat it;
- when a manager's change cancels an open offer, this change adds "so your offer was cancelled" to the offerer's republish push. The offerer gets one push, sent by WX-211.

WX-211's own specs don't mention hand-offs. Decision, reasons and the review with Wei: `work/decisions/04-wx-211-notification-scope.md`.

### D8. Controls
| Control | Level | Who changes it | Effect |
|---|---|---|---|
| `handoff.enabled` flag | Account | ShiftNest staff | Turns the feature on. Off = kill switch: entry points hidden, open offers cancelled (`feature_disabled`). |
| Location activation | Location | Manager or admin | **Off by default.** On after the minors confirmation; off cancels the location's open offers |
| Approval mode | Location | Manager or admin | Automatic or manual; **no default**: chosen when the location is switched on |
| Minimum app version | Global | Engineering | Older apps aren't notified or counted as eligible |

### D9. Placeholder timings
These values are PROPOSED and should be configuration, not code, so WX-315 can change them without a release:

| Value | Placeholder |
|---|---|
| Offers allowed until | 4 h before start |
| Expiry | 2 h before start |
| Evening digest | 19:00 local, covering the next 36 h |
| Short-notice alert | 4 h before expiry |
| Reminders | 2 h before expiry |

## Risks / Trade-offs
- **Android push** isn't reliable until WX-210 ships, so offers would expire unseen. *Mitigation:* WX-210 is a phase-1 entry criterion.
- **Managers who only use the web** can't approve in manual mode. *Mitigation:* email alerts. Watch expiry rate by approval mode in phase 1 (product spec section 16).
- **Weekly hours:** counted per start week and per location only, with no daily overtime (BR-11, Legal L1). This is an accepted v1 limitation.
- **Ana is the only mobile engineer:**
  - manual approval reuses the WX-212 screen;
  - plan B (PM, 2026-11-18): if WX-309 isn't ready for phase 1, or managers don't approve in time, switch to automatic approval only and revise the requirements (`shift-handoff`: approval mode, manual approval, no self-approval).
- **Event storage:** Platform's `audit_events` may slip, which means a migration later. *Mitigation:* the fallback table uses the same fields.
- **The joining work with WX-211 is forgotten** if hand-offs ship first, and double pushes appear when WX-211 ships. *Mitigation:* task 3.4, and a follow-up ticket linked from WX-211 when it's planned.

## Open Questions
1. Can the WX-212 approval list take a second request type, and when does WX-212 finish? (Ana Lima, Priya Nair)
2. Can the transactional email channel send manager notifications, with unsubscribe and per-location time zones? (Wei Zhang)
3. Who counts as a manager who can approve and change settings, including shift leads? (Raj Patel, DMI-10)
4. Is feature-flag tooling available, or does Platform need to build it? (Raj Patel, DMI-9)
5. Does payroll export read the schedule or clock-ins? (Integrations, DMI-11)
6. When does a manager's change cancel an open offer: at the edit, or at republish? It depends on whether workers see edits before republish. If edits stay drafts until republish, cancel at republish, so the offer doesn't look open to the offerer while it's already cancelled. (Jonas Weber, with Wei Zhang)
