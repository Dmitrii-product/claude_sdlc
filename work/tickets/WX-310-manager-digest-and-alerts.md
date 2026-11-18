# WX-310: Manager evening digest and short-notice alerts (push + email)

- **Linear:** [DMI-32](https://linear.app/happyfannybear/issue/DMI-32/wx-310-manager-evening-digest-and-short-notice-alerts-push-email) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Notifications, Backend · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P1 · **Estimate:** 5 · **Spec refs:** UC-6; BR-15 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Wei Zhang
- **Depends on:** WX-305 ([DMI-29](https://linear.app/happyfannybear/issue/DMI-29/wx-305-offer-expiry-cancel-by-offerer-and-offerer-reminder)), WX-311 ([DMI-21](https://linear.app/happyfannybear/issue/DMI-21/wx-311-email-channel-for-manager-notifications))
- **Related:** WX-315 ([DMI-20](https://linear.app/happyfannybear/issue/DMI-20/wx-315-design-hand-off-flows-copy-and-timings))

## Why
Managers must learn about untaken offers while there is still time to find cover. Interview 01 line 20: "And if nobody takes it, tell me with enough time."

## What
- Daily digest at 19:00 location time (push + email): untaken offers for the next 36 h, pending approvals, automatic approvals since the last digest; only if not empty.
- Short-notice alert: an offer not in any digest and under 4 h from expiry → immediate push + email.
- Logged as `handoff.reminder_sent` (`digest` / `short_notice`).

## Acceptance criteria
- [ ] Given two untaken offers for tomorrow, when it is 19:00 location time, then managers get one push and one email listing both; with nothing pending, nothing is sent (spec AC 22).
- [ ] Given an offer at 11:00 for a 16:00 shift, then managers get a push + email at once (spec AC 23).

## Out of scope for this ticket
- A web inbox (not in v1).

## Notes for the implementer (human or Claude)
- Estimate rationale: A scheduled job per location time zone plus two templates.
- 19:00 / 36 h / 4 h are placeholders until WX-315 confirms them.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
