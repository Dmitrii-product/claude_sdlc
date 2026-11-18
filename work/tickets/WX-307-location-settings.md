# WX-307: Location settings: turn hand-offs on/off and choose approval mode

- **Linear:** [DMI-23](https://linear.app/happyfannybear/issue/DMI-23/wx-307-location-settings-turn-hand-offs-onoff-and-choose-approval-mode) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Manager web, Backend · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P1 · **Estimate:** 5 · **Spec refs:** UC-7; BR-4, BR-14 (`location_disabled`), BR-16 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Jonas Weber (manager web) + Sam Okoro
- **Depends on:** WX-301 ([DMI-19](https://linear.app/happyfannybear/issue/DMI-19/wx-301-hand-off-event-log-storage-and-daily-reconciliation)), Platform: roles ([DMI-10](https://linear.app/happyfannybear/issue/DMI-10/platform-raj-patel-roles-who-can-approve-hand-offs-and-change-settings))

## Why
Locations opt in one by one (rollout control) and choose automatic or manual approval.

## What
- Settings page in the manager web app.
- **Hand-offs are off at every location by default** (PM decision 2026-11-18).
- Turning on requires "Every worker under 18 at this location has a birth date entered".
- Approval mode: "Approve hand-offs automatically" or "I approve each hand-off". **No default:** the manager must choose one when turning hand-offs on (PM decision 2026-11-18).
- Turning off cancels the location's open offers (`location_disabled`) and notifies the workers.
- Every change logs `location.handoff_settings_changed`.

## Acceptance criteria
- [ ] Given a location without the minors confirmation, when a manager turns hand-offs on, then they must confirm first and the event records who and when (spec AC 20).
- [ ] Given a request TAKEN under manual mode, when the location switches to automatic, then that request still waits and the next take is automatic (spec AC 17).
- [ ] Given open offers at a location, when it is turned off, then they are CANCELLED (`location_disabled`), people are notified, and other locations are unaffected (spec AC 28).
- [ ] Given any settings change, then exactly one settings event is written (spec AC 13).

## Out of scope for this ticket
- Minimum rest setting (removed from v1).

## Notes for the implementer (human or Claude)
- Estimate rationale: One web page, two settings, the cancel-on-disable job and settings events.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
