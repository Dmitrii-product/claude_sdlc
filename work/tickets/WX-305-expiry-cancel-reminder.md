# WX-305: Offer expiry, cancel by offerer, and offerer reminder

- **Linear:** [DMI-29](https://linear.app/happyfannybear/issue/DMI-29/wx-305-offer-expiry-cancel-by-offerer-and-offerer-reminder) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Worker app, Backend · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P1 · **Estimate:** 5 · **Spec refs:** UC-4, UC-5, UC-6 (offerer reminder); BR-7 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Sam Okoro + Ana Lima
- **Depends on:** WX-303 ([DMI-26](https://linear.app/happyfannybear/issue/DMI-26/wx-303-coworker-takes-an-offered-shift-automatic-approval))
- **Related:** WX-315 ([DMI-20](https://linear.app/happyfannybear/issue/DMI-20/wx-315-design-hand-off-flows-copy-and-timings))

## Why
Nothing should wait silently (policy N3), and the offerer must always know whether the shift is still theirs.

## What
- Offers not approved by 2 h before start expire; the offerer is told the shift is still theirs.
- The offerer can cancel before approval; any taker is notified.
- Reminder to the offerer 2 h before expiry.
- Events: `handoff.expired`, `handoff.cancelled` (`by_offerer`), `handoff.reminder_sent` (`offerer`).

## Acceptance criteria
- [ ] Given a 15:00 shift with an open offer, when it reaches 13:00 without approval, then it is EXPIRED, the offerer is told, and `handoff.expired` is logged (spec AC 10, BR-7).
- [ ] Given an OFFERED offer, when the offerer cancels, then it is CANCELLED (`by_offerer`) and any taker is notified (UC-5).
- [ ] Given an offer still OFFERED 2 h before expiry, then the offerer gets the reminder (UC-6).

## Out of scope for this ticket
- Manager digest (WX-310).

## Notes for the implementer (human or Claude)
- Estimate rationale: A scheduler for expiry and reminders, plus a cancel action on mobile.
- 4 h / 2 h timings are placeholders until WX-315 confirms them.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
