# WX-304: Hand-off notifications for workers, and manager push on automatic approval

- **Linear:** [DMI-28](https://linear.app/happyfannybear/issue/DMI-28/wx-304-hand-off-notifications-for-workers-and-manager-push-on) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Notifications, Worker app · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P1 · **Estimate:** 5 · **Spec refs:** Section 7; BR-10, BR-13 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Wei Zhang (+ Ana Lima)
- **Depends on:** WX-303 ([DMI-26](https://linear.app/happyfannybear/issue/DMI-26/wx-303-coworker-takes-an-offered-shift-automatic-approval)), WX-210 ([DMI-7](https://linear.app/happyfannybear/issue/DMI-7/wx-210-migrate-android-push-to-the-new-fcm-api))

## Why
People need to hear about offers and approvals; reliable Android push is a beta entry criterion.

## What
- Offer created → push to eligible coworkers; urgent if the shift starts within 24 h, otherwise batched (≤ 1 per worker per hour).
- Approved → push to offerer and taker.
- Approved automatically → push to the location's managers; several within an hour batched into one follow-up.
- Copy as in spec section 7 (≤ 90 characters, first name + last initial).

## Acceptance criteria
- [ ] Given three automatic approvals at one location within an hour, then the first push goes at once and the next two in one follow-up (spec AC 16, BR-13).
- [ ] Given an offer for a shift within 24 h, then coworkers are notified at once (BR-10).
- [ ] Given any notification in section 7, then it fires on the listed trigger with the listed recipients only (policy N1).

## Out of scope for this ticket
- Manager digest and alerts (WX-310); manual-mode notifications (WX-309).

## Notes for the implementer (human or Claude)
- Estimate rationale: New templates and batching rules on the existing notification service.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
