# WX-306: A manager's change to a shift cancels its open offer

- **Linear:** [DMI-27](https://linear.app/happyfannybear/issue/DMI-27/wx-306-a-managers-change-to-a-shift-cancels-its-open-offer) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Manager web, Backend · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P1 · **Estimate:** 3 · **Spec refs:** UC-8; BR-14 (`shift_changed`) ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Sam Okoro + Jonas Weber
- **Depends on:** WX-302 ([DMI-22](https://linear.app/happyfannybear/issue/DMI-22/wx-302-worker-offers-a-shift-to-eligible-coworkers))

## Why
Without this, a hand-off could be approved for a shift that no longer exists in that form.

## What
- Manager edits time, role or location, deletes, reassigns, or unpublishes while an offer is open.
- The manager's change is saved; the offer is cancelled (`shift_changed`); offerer and taker notified; `handoff.cancelled` logged.

## Acceptance criteria
- [ ] Given an OFFERED or TAKEN shift, when the manager changes its start time, then the offer is CANCELLED (`shift_changed`), the schedule shows the change, people are notified, and exactly one event is logged (spec AC 21).
- [ ] The same holds for delete, reassign and unpublish (spec AC 21).

## Out of scope for this ticket
- Changes after approval: a normal employer-initiated edit, as today.

## Notes for the implementer (human or Claude)
- Estimate rationale: Hooks into the existing schedule-edit paths plus one cancel event.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
