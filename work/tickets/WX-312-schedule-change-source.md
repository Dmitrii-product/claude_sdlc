# WX-312: Tag every schedule change with its source (manager edit or hand-off)

- **Linear:** [DMI-31](https://linear.app/happyfannybear/issue/DMI-31/wx-312-tag-every-schedule-change-with-its-source-manager-edit-or-hand) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 1
- **Linear labels:** Team: Workforce · Surface: Backend, Data & analytics · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P0 for beta · **Estimate:** 3 · **Spec refs:** NFR-9; section 12 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Sam Okoro + Lena Fischer
- **Depends on:** WX-303 ([DMI-26](https://linear.app/happyfannybear/issue/DMI-26/wx-303-coworker-takes-an-offered-shift-automatic-approval))

## Why
The outcome metric counts manager-made edits only. Without a source tag, approved hand-offs would count as edits and the feature would look like it's failing.

## What
- Every change to a published schedule records `source = manager_edit` or `handoff` (+ `handoff_id`).
- The warehouse exposes the field.

## Acceptance criteria
- [ ] Given an approved hand-off and a manager edit of another shift after publishing, then the warehouse shows `handoff` for the first and `manager_edit` for the second (spec AC 29).

## Out of scope for this ticket
- Back-filling history (all pre-launch edits are manager edits).

## Notes for the implementer (human or Claude)
- Estimate rationale: One field on change records plus the warehouse mapping.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
