# WX-309: Manual approval in the manager mobile app, with no self-approval

- **Linear:** [DMI-30](https://linear.app/happyfannybear/issue/DMI-30/wx-309-manual-approval-in-the-manager-mobile-app-with-no-self-approval) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Manager mobile, Backend, Notifications · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P1 · **Estimate:** 8 · **Spec refs:** UC-3B; BR-4 (manual), BR-6, BR-17 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Ana Lima (manager mobile) + Sam Okoro
- **Depends on:** WX-212 ([DMI-5](https://linear.app/happyfannybear/issue/DMI-5/wx-212-manager-mobile-approve-time-off-requests-finish)), WX-303 ([DMI-26](https://linear.app/happyfannybear/issue/DMI-26/wx-303-coworker-takes-an-offered-shift-automatic-approval)), WX-307 ([DMI-23](https://linear.app/happyfannybear/issue/DMI-23/wx-307-location-settings-turn-hand-offs-onoff-and-choose-approval-mode)), WX-311 ([DMI-21](https://linear.app/happyfannybear/issue/DMI-21/wx-311-email-channel-for-manager-notifications)), Platform: roles ([DMI-10](https://linear.app/happyfannybear/issue/DMI-10/platform-raj-patel-roles-who-can-approve-hand-offs-and-change-settings))

## Why
Some managers want to approve each hand-off; approvals happen on mobile, reusing the time-off approval list.

## What
- Manual mode: a take becomes TAKEN and waits.
- Approvers get push + email and act in the manager mobile app's approval list (WX-212).
- They see shift, offerer, taker, role and the taker's weekly hours after the change.
- Approval re-checks eligibility; nobody can approve a hand-off they offered or took.
- Reminder to approvers 2 h before expiry (push + email).

## Acceptance criteria
- [ ] Given status TAKEN, then the shift is still the offerer's in the schedule and clock-in reports (spec AC 7, BR-5).
- [ ] Given an eligible taker, when the manager approves, then the shift is reassigned and `handoff.approved` has `approval_mode = manual` (spec AC 8).
- [ ] Given a taker now over their limit, then Approve is disabled with the reason (spec AC 9).
- [ ] Given offerer cancel and manager approve at the same moment, then only the first committed change applies (spec AC 26).
- [ ] Given a shift lead who took the shift, then they can't approve or decline it and the request goes to the other approvers (spec AC 30, BR-17).
- [ ] Given an offerer who is the only manager and no other admin, then they are warned at offer time (spec AC 31).

## Out of scope for this ticket
- Approval in the web app (not in v1).

## Notes for the implementer (human or Claude)
- Estimate rationale: Extends the WX-212 approval screen; approve/decline, the self-approval rule and two notifications.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
