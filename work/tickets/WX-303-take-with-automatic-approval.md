# WX-303: Coworker takes an offered shift (automatic approval)

- **Linear:** [DMI-26](https://linear.app/happyfannybear/issue/DMI-26/wx-303-coworker-takes-an-offered-shift-automatic-approval) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Worker app, Backend · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P0 · **Estimate:** 8 · **Spec refs:** UC-2, UC-3A; BR-3, BR-4, BR-5, BR-6, BR-12; NFR-2 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Sam Okoro + Ana Lima
- **Depends on:** WX-302 ([DMI-22](https://linear.app/happyfannybear/issue/DMI-22/wx-302-worker-offers-a-shift-to-eligible-coworkers))
- **Related:** Integrations: payroll export ([DMI-11](https://linear.app/happyfannybear/issue/DMI-11/integrations-payroll-export-picks-up-the-new-assignee-after-a-hand-off)), Clock-in owner ([DMI-15](https://linear.app/happyfannybear/issue/DMI-15/clock-in-owner-tbd-no-shows-follow-the-new-assignee-after-a-hand-off))

## Why
Second half of the core slice. It tests the riskiest assumption: coworkers take offered shifts in the app before the offer expires.

## What
- Eligible coworker sees the offer (day, time, role, whose shift) and taps "Take this shift".
- Eligibility is re-checked; the first valid take wins.
- Automatic mode: the shift moves to the taker in the same transaction; `handoff.taken` + `handoff.approved` logged (`approval_mode = auto`, `initiated_by = employee`).

## Acceptance criteria
- [ ] Given a coworker who has since picked up an overlapping shift, when they tap Take, then it is refused with the reason and the offer stays OFFERED (spec AC 5).
- [ ] Given two coworkers tapping Take at once, then exactly one wins and exactly one `handoff.taken` is logged (spec AC 6, BR-3).
- [ ] Given automatic mode and an eligible coworker, then the shift is reassigned immediately and both events are written in one transaction (spec AC 14).
- [ ] Given a coworker who would go over their limit, then the take is refused and nothing is approved (spec AC 15, BR-2e).

## Out of scope for this ticket
- Manual approval (WX-309).

## Notes for the implementer (human or Claude)
- Estimate rationale: Concurrency (two people taking at once), transactional reassignment and the taker screens on mobile.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
