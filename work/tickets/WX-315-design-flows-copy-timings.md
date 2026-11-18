# WX-315: Design: hand-off flows, copy and timings

- **Linear:** [DMI-20](https://linear.app/happyfannybear/issue/DMI-20/wx-315-design-hand-off-flows-copy-and-timings) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Design · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** design · **Priority:** P0 · **Estimate:** not pointed · **Spec refs:** Sections 4, 7, 9; policy-ux-writing ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Marco Rossi
- **Depends on:** —
- **Related:** Legal review ([DMI-12](https://linear.app/happyfannybear/issue/DMI-12/legal-nadia-haddad-legal-review-for-hand-offs-l1-l7))

## Why
Engineering needs approved flows and copy, and the placeholder timings need real managers' input.

## What
- Flows: offer, take, manager approval on mobile, settings; empty and error states.
- All notification copy (≤ 90 characters, workers' words); status labels not by colour alone.
- Sick-leave-safe wording, reviewed with Legal (DMI-12, L6).
- Validate with 3–5 managers: offers close 4 h before start, expiry 2 h before, digest 19:00 covering 36 h.

## Acceptance criteria
- [ ] Flows and copy approved by PM and Design.
- [ ] Copy reviewed by Legal for sick leave (L6).
- [ ] Timings confirmed or changed in the spec (section 9).

## Out of scope for this ticket
- —

## Notes for the implementer (human or Claude)
- Estimate rationale: Not pointed (design work).
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
