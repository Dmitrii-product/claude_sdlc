# Proposal: Add shift hand-offs ("Give away a shift")

- **Intent:** [`work/intents/hand-off-a-shift-intent.md`](../../../work/intents/hand-off-a-shift-intent.md)
- **Product spec:** [`work/specs/hand-off-a-shift-spec.md`](../../../work/specs/hand-off-a-shift-spec.md) (v0.6). It covers metrics, rollout phases, legal questions, flagged concerns and open questions.
- **Linear:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Tickets:** [`work/tickets/README.md`](../../../work/tickets/README.md)
- **Depends on:**
  - change `fix-overnight-shift-overlap` (WX-215);
  - WX-212 (manager mobile approvals) and WX-210 (Android push migration);
  - Platform asks DMI-8, DMI-9, DMI-10.
- **Related, not a dependency:** WX-211 (schedule-change pushes only to affected workers). Either can ship first. The joining work (task 3.4) is done by whichever ships second; if hand-offs ship first, it's a separate follow-up ticket when WX-211 ships (`work/decisions/04-wx-211-notification-scope.md`).

## Why
When a worker can't make a shift, the hand-off happens outside ShiftNest, by text to the manager or in a group chat the manager isn't in. That costs four things:
- managers lose their evenings finding cover;
- the schedule stops matching who actually works;
- the original worker is still blamed if the replacement doesn't show;
- nobody can later prove who asked for the change.

10 of 22 SMB accounts that churned in Q3 ($63,012, 77% of churned SMB ARR) named this gap (`work/research/smb-churn-memo.md`). It is also what CrewCal wins deals with (`inbox/slack/slack-export-nov-2026.md` line 33).

## What Changes
- **Give away a shift:** a worker offers a published shift (at least 4 h before start) to eligible coworkers at the same location. The first eligible coworker to take it gets the shift.
- **Eligibility for hand-offs**, re-checked at the list, the take and the approval:
  - same location and role;
  - available that day;
  - no overlap, including overnight shifts;
  - **at or under the weekly hour limit**. This is stricter than direct manager assignment, where going over is only a warning;
  - not the offerer;
  - 18 or older.
- **Off by default:** a manager switches hand-offs on per location, after confirming every worker under 18 has a birth date entered.
- **Approval:** automatic or manual per location, with no default; the manager chooses when switching the location on. Manual approval happens in the manager mobile app, and nobody may approve their own hand-off.
- **Offer lifecycle:**
  - offers expire 2 h before the shift;
  - the offerer can cancel;
  - a manager's change to the shift, switching the location off, or the kill switch cancels open offers.
- **Notifications:**
  - only the people affected are notified;
  - managers get push + email, including an evening digest and short-notice alerts.
- **Event log:** every step and settings change goes to an append-only log, recorded as employee-initiated.
- **Source tag:** every change to a published schedule records whether it came from a manager edit or a hand-off.
- **Worker profile:** an optional birth date and an "18 or older" tick.
- **No-show attribution:** no-shows are attributed to the worker assigned at shift start, which is the taker after an approved hand-off.

## Capabilities

### New Capabilities
- `shift-handoff`: offering, eligibility, taking, approval (automatic or manual), expiry, cancellation, location settings, feature flag, notifications and copy for hand-offs.
- `handoff-event-log`: the append-only, IDs-only record of every hand-off step and settings change, with 3-year retention and daily reconciliation.

### Modified Capabilities
- `schedule-editing`:
  - workers can change an assignment through an approved hand-off;
  - every post-publish change records its source (`manager_edit` / `handoff`).
- `notifications`: managers can receive notification emails, with local-time sending and unsubscribe.
- `worker-profile`:
  - optional birth date and "18 or older" tick, visible to managers and admins only;
  - one of the two is required when adding a worker while hand-offs are on.
- `attendance`: no-shows are attributed to the assignee at shift start, so they follow an approved hand-off. This area belongs to another team; its owner is to be confirmed (DMI-14, DMI-15). Previously the rule didn't say which assignee counts, because assignments only changed by manager edits. Swaps arranged outside ShiftNest left the original worker flagged, e.g. SUP-4423: "our clock-in report flagged a no-show for her".

## Out of Scope
- A taker withdrawing before a manager approves (planned for phase 2, PM decision 2026-11-18).
- Two-way swaps between two named workers.
- Open shifts posted by the manager (Linear project "Open shift board").
- Pickup across locations; custom auto-approve conditions; SMS.
- Minimum rest between shifts (Legal L2). Locations under rest rules stay out of the rollout.
- Age-band rules for minors (v2, after Legal L5).
- A manager web inbox, or approving in the web app.
- The change-history screen and CSV export (Linear project "Schedule change history (audit)").
- The predictive-scheduling premium flag (policy C5).

## Impact
- **Apps:**
  - worker app: offer, take, cancel, notifications;
  - manager mobile app: the approval list from WX-212 gets a second request type;
  - manager web app: location settings and worker age fields.
- **Backend:**
  - offer state machine and eligibility, reusing `app/src/schedule.js` after WX-215;
  - transactional reassignment;
  - expiry, reminder and digest jobs, per location time zone;
  - feature flag and minimum app version.
- **Notification service:** new push templates and batching; manager email (WX-311).
- **Data:**
  - event log, in Platform's `audit_events` or a Workforce fallback table;
  - schedule-change `source` in the warehouse;
  - beta dashboard (WX-316).
- **Other teams:**
  - Platform: audit storage, feature flags, roles (DMI-8, DMI-9, DMI-10);
  - Integrations: payroll export after a hand-off (DMI-11);
  - clock-in owner (DMI-15);
  - Legal and Privacy: L1–L8 (DMI-12, DMI-13).
- **Riskiest assumption:** coworkers take offered shifts in the app before the offer expires (product spec section 12). The closed beta is judged on fill rate and expiry rate.
