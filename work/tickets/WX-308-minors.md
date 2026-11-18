# WX-308: Minors: birth date or "18 or older" on workers; under-18s can't take

- **Linear:** [DMI-24](https://linear.app/happyfannybear/issue/DMI-24/wx-308-minors-birth-date-or-18-or-older-on-workers-under-18s-cant-take) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Manager web, Backend · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story · **Priority:** P0 · **Estimate:** 5 · **Spec refs:** BR-16, BR-2h ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Jonas Weber + Sam Okoro (depends on who owns the worker profile)
- **Depends on:** Daniel: owners + sign-off ([DMI-14](https://linear.app/happyfannybear/issue/DMI-14/vp-product-daniel-okafor-owners-for-worker-profile-and-clock-in-kiosk))
- **Related:** Legal review ([DMI-12](https://linear.app/happyfannybear/issue/DMI-12/legal-nadia-haddad-legal-review-for-hand-offs-l1-l7)), Privacy review ([DMI-13](https://linear.app/happyfannybear/issue/DMI-13/privacy-kenji-mori-privacy-review-birth-dates-retention-names-in-the))

## Why
Child-labour safety: with automatic approval, nobody checks the taker by hand.

## What
- Optional `birth_date` and an "18 or older" tick on the worker profile, visible to managers and admins only.
- Under 18 on the shift date: can give away own shifts, can't take hand-offs.
- While hand-offs are on, a new worker can't be saved without one of the two; a worker with neither isn't eligible to take.

## Acceptance criteria
- [ ] Given a worker who is 17 on the shift date, then they aren't eligible; given one who turns 18 before it, then they are (spec AC 18).
- [ ] Given a 17-year-old, when they offer their own shift, then the offer is created normally (spec AC 19).
- [ ] Given hand-offs on, when a manager adds a worker, then they can't save without a birth date or the tick; an existing worker with neither isn't eligible (spec AC 27).

## Out of scope for this ticket
- Age-band rules (v2, after Legal).

## Notes for the implementer (human or Claude)
- Estimate rationale: Two profile fields with validation plus one eligibility rule.
- Legal L5 (DMI-12) and privacy L8 (DMI-13) must sign off before the beta.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
