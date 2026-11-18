# WX-301: Hand-off event log: storage and daily reconciliation

- **Linear:** [DMI-19](https://linear.app/happyfannybear/issue/DMI-19/wx-301-hand-off-event-log-storage-and-daily-reconciliation) · **Project:** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Milestone:** Phase 0
- **Linear labels:** Team: Workforce · Surface: Backend · **Status:** Backlog · **Assignee:** PM until the team joins Linear
- **Type:** story (enabler) · **Priority:** P0 · **Estimate:** 5 · **Spec refs:** NFR-1–NFR-8, section 14 ([OpenSpec](../../openspec/changes/add-shift-handoff/) · [product spec](../specs/hand-off-a-shift-spec.md))
- **Suggested owner:** Sam Okoro
- **Depends on:** —
- **Related:** Platform: audit_events ([DMI-8](https://linear.app/happyfannybear/issue/DMI-8/platform-raj-patel-audit-events-q1-date-and-fit-for-hand-off-events))

## Why
The event log is the compliance record (who initiated, who approved, when) and the basis for a later export. Every later ticket writes to it.

## What
- Append-only store for hand-off events and location-settings events.
- Uses Platform's `audit_events` if ready (DMI-8); otherwise a Workforce table with the same fields (NFR-7).
- Every event has `schema_version`, kept ≥ 3 years, queryable by account, location, date and worker.
- A daily job reconciles state changes against events and alerts on any mismatch (NFR-8).

## Acceptance criteria
- [ ] Given any state change or settings change, then exactly one event is written in the same transaction (spec AC 13, NFR-1, NFR-2).
- [ ] Given an event, then the application can never update or delete it (NFR-3).
- [ ] Given a day with a state change that has no event, then the reconciliation job raises an alert (NFR-8).

## Out of scope for this ticket
- Export screen and CSV export (later; policy C6).

## Notes for the implementer (human or Claude)
- Estimate rationale: New table and writer plus one scheduled job; schema already defined in the spec.
- Plan in plan mode first, save the plan to `work/plans/`, then build on a branch (CLAUDE.md, Build conventions).
