# WX-302: Worker offers a shift to eligible coworkers

- **Linear:** [DMI-22](https://linear.app/happyfannybear/issue/DMI-22/wx-302-worker-offers-a-shift-to-eligible-coworkers) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Worker app, Backend · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P0 · **Estimate:** 8 · **Spec refs:** UC-1; BR-1, BR-2a–f, BR-8, BR-9; NFR-1 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Sam Okoro (API, eligibility) + Ana Lima (worker app)
- **Depends on:** WX-215 ([DMI-6](https://linear.app/happyfannybear/issue/DMI-6/wx-215-overnight-shifts-not-flagged-as-overlapping)), WX-301 ([DMI-19](https://linear.app/happyfannybear/issue/DMI-19/wx-301-hand-off-event-log-storage-and-daily-reconciliation))

## Why
First half of the core slice. It tests the riskiest assumption: coworkers take offered shifts in the app before the offer expires. Offering is the first half; WX-303 is the second.

## What
- Worker taps "Give away this shift" on a published shift starting ≥ 4 h from now.
- The app shows eligible coworkers (first name, last initial, role); optional note for the manager.
- The offer is created as OFFERED; `handoff.offered` is logged.
- Eligibility: same location, role, availability, no overlap incl. overnight, weekly limit, not the offerer.

## Acceptance criteria
- [ ] Given a coworker at 36 h with a 40 h limit, when a 6 h shift is offered, then they aren't eligible (spec AC 1, BR-2e).
- [ ] Given a 24 h limit and 16 h scheduled, then an 8 h shift is eligible and a 9 h shift isn't (spec AC 2).
- [ ] Given a 22:00–06:00 shift, then a next-day 05:00 shift isn't eligible and a 06:00 shift is (spec AC 3, BR-2d).
- [ ] Given a baker shift, then coworkers without the baker role aren't shown (spec AC 4, BR-2b).
- [ ] Given a shift starting in 3 h, then "Give away this shift" isn't available (spec AC 11, BR-1).
- [ ] Given any worker screen, then no phone numbers, hours, birth dates or notes of others are shown (spec AC 12, BR-9).

## Out of scope for this ticket
- Taking the shift (WX-303); notifications (WX-304).

## Notes for the implementer (human or Claude)
- Estimate rationale: New API and mobile offer screens; eligibility reuses `app/src/schedule.js` once WX-215 is fixed.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
