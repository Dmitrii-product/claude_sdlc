# 06 — Slice and schedule

**Stage:** Design → Build handoff · **Skills:** `spec-to-tickets`, `sprint-planning` · **Time:** 60 min

## The situation
> **Priya (EM):** Planning is Monday 9:30. Two things: (1) break the approved swap spec into tickets we can actually build
> in thin slices, and (2) a realistic plan for **Sprint 24** (Nov 23 – Dec 4). Capacity is in the planning folder.
> Don't forget what's already on our plate.

## Inputs
- `work/specs/shift-swap-spec.md` (from 05 — if you skipped it, slice from your intent and say so)
- `inbox/planning/team-capacity.md`, `inbox/planning/backlog.csv`, `inbox/planning/roadmap-current.md`
- Your exercise 03 decision, if done

## Your task
1. `/spec-to-tickets` on the spec. Review the proposed **slicing before** tickets get written:
   are slices vertical (a user-visible behavior end to end) or horizontal layers ("build the API", "build the UI")?
2. Plan **Sprint 24** with `/sprint-planning`: goal, committed tickets, stretch, owners, and the capacity math.
3. Sketch the sequence for Sprints 25–27 (swap slices), noting dependencies.
4. Optional: ask Claude to file the sprint's tickets into a **sandbox** Linear team or as GitHub issues in this repo.
   It must show you the list and wait for your OK.

## Suggested way to work with Claude
- "Compute capacity from velocity and availability. Show the math. Keep 10–15% for bugs."
- "How many points can Ana realistically take in Sprint 24?"
- "Which backlog items are prerequisites for swaps working correctly?"

## Deliverables
- `work/tickets/` (ticket files + `README.md` index)
- `work/sprints/sprint-24-plan.md`
- Then `/coach 06`.

## What good looks like
- [ ] Slices are vertical, small (≤ 5 points), ordered by risk, each traced to spec R-IDs.
- [ ] Capacity computed from data (holidays, PTO, on-call, buffer) — not "the usual".
- [ ] Commitment ≤ realistic capacity; one sprint goal sentence.
- [ ] Prerequisites identified and scheduled before the swap slices that need them.
- [ ] Single-mobile-engineer constraint respected.
- [ ] Carryover handled explicitly.
