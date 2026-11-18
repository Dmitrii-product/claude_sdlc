# WX-311: Email channel for manager notifications

- **Linear:** [DMI-21](https://linear.app/happyfannybear/issue/DMI-21/wx-311-email-channel-for-manager-notifications) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Notifications, Backend · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story (enabler) · **Priority:** P1 · **Estimate:** 3 · **Spec refs:** Section 7; BR-15 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Wei Zhang
- **Depends on:** —

## Why
There is no web inbox in v1; managers get push and email. We already send transactional email (password resets: SUP-4418, SUP-4491).

## What
- Reuse the transactional email channel for manager notifications.
- Location-local send times, unsubscribe, same text as the push plus the full details or list.

## Acceptance criteria
- [ ] Given a manager notification in section 7 marked "email", then an email with the same text and the full details is sent to that manager.
- [ ] Given a manager who unsubscribed, then no hand-off emails are sent to them (push still works).

## Out of scope for this ticket
- SMS (not in v1).

## Notes for the implementer (human or Claude)
- Estimate rationale: Reuses the existing sender; new templates, time-zone scheduling and unsubscribe.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
