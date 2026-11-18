# WX-316: Beta dashboard, analytics events and control group

- **Linear:** [DMI-33](https://linear.app/happyfannybear/issue/DMI-33/wx-316-beta-dashboard-analytics-events-and-control-group) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 1
- **Linear labels:** Team: Data · Surface: Data & analytics · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P0 for beta · **Estimate:** 3 · **Spec refs:** Section 12 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Lena Fischer
- **Depends on:** WX-312 ([DMI-31](https://linear.app/happyfannybear/issue/DMI-31/wx-312-tag-every-schedule-change-with-its-source-manager-edit-or-hand))
- **Related:** CS: beta accounts ([DMI-16](https://linear.app/happyfannybear/issue/DMI-16/cs-aisha-karim-closed-beta-pick-20-accounts-and-a-control-group))

## Why
Phase gates are decided on these numbers.

## What
- Dashboard: manager-made after-publish edits per location (outcome), total changes, share via hand-off, fill rate, expiry rate, approval-mode changes, time to fill, adoption.
- **Report every metric by approval mode, and split expiries into "nobody took it" vs "taken, waiting for approval"** (PM, 2026-11-18).
- Guardrails: no-shows, zero over-limit approvals, zero minors, zero self-approvals, 100% event integrity.
- Analytics event names (`shift_swap_*` vs `shift_handoff_*`), IDs only.
- Matched control group with CS (DMI-16); sample-size check for ~20 accounts over 3–4 weeks.

## Acceptance criteria
- [ ] Dashboard live before the closed beta starts.
- [ ] Every metric and guardrail in spec section 12 has a defined query.

## Out of scope for this ticket
- —

## Notes for the implementer (human or Claude)
- Estimate rationale: The event log and the source tag already provide the data.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
