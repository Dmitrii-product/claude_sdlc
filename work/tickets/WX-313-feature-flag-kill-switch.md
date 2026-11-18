# WX-313: Feature flag, kill switch and minimum app version

- **Linear:** [DMI-25](https://linear.app/happyfannybear/issue/DMI-25/wx-313-feature-flag-kill-switch-and-minimum-app-version) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Backend, Worker app · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P1 · **Estimate:** 3 · **Spec refs:** Section 13.1; BR-14 (`feature_disabled`) ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Sam Okoro + Ana Lima
- **Depends on:** Platform: feature flags ([DMI-9](https://linear.app/happyfannybear/issue/DMI-9/platform-raj-patel-per-account-feature-flags))

## Why
Rollout to part of the customer base, and a way to switch everything off fast.

## What
- Account-level flag `handoff.enabled`, read by the apps without a release.
- Off = hide entry points and cancel open offers (`feature_disabled`).
- Coworkers on old app versions aren't notified or counted as eligible.

## Acceptance criteria
- [ ] Given open offers in an account, when the flag is turned off, then they are CANCELLED (`feature_disabled`), offerers are told, and approved hand-offs are untouched (spec AC 25).
- [ ] Given a coworker on an app version without the feature, then they aren't notified or shown as eligible (section 13.1).

## Out of scope for this ticket
- —

## Notes for the implementer (human or Claude)
- Estimate rationale: Wiring an existing or Platform flag, the cancel job and a version check.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
