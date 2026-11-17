# 05 — Requirements and design → spec.md

**Stage:** Design · **Play:** Requirements and design · **Skills:** `write-spec`, `policy-compliance`, `policy-privacy`, `policy-ux-writing`, `spec-review`, `roleplay` · **Time:** 90 min

## About this play
Claude turns the approved intent into a **spec.md**, constrained by the org's **policy skills** (compliance, privacy,
UX writing). It flags concerns instead of quietly deciding them. The product owner **reviews the spec — doesn't write it** —
resolves flagged concerns with the policy owners, and commits. Engineering then plans from this file.

This is the biggest mindset shift for PMs: your value moves from *typing the PRD* to *making it right*.

## The situation
> **Priya (EM):** If you want swaps in Q1, I need a spec my team can plan from by the end of next week.
> Testable acceptance criteria please — last time "intuitive" was an acceptance criterion. 🙃

## Inputs
- `work/intents/shift-coverage-intent.md` (from 04 — required)
- `templates/spec.md`, the three `policy-*` skills, `company/` docs, `inbox/` evidence

## Your task
1. Ask Claude to draft the spec **from the intent**, applying all three policy skills, using `templates/spec.md`.
   Don't write it yourself. Do steer it.
2. Review it as product owner. Run `/spec-review work/specs/shift-swap-spec.md`.
3. For each flagged policy concern, **resolve it with the owner**: `/roleplay Nadia`, `/roleplay Kenji`, `/roleplay Marco`.
   Record the resolution in the spec's "Flagged concerns" table.
4. Ask Claude to walk 3 complete scenarios through the business rules (one must involve an overnight shift, one must
   involve the manager never responding). Fix gaps.
5. Optional: ask Claude for a clickable low-fi mock of the worker "give away a shift" flow (an HTML artifact, or Claude Design
   if you have it) and review it against `policy-ux-writing`.
6. Set status to `approved` only when no blocking issue is open. Commit.

## Suggested way to work with Claude
- "Draft `work/specs/shift-swap-spec.md` from the intent using the spec template. Apply policy-compliance, policy-privacy and
  policy-ux-writing; put anything you can't resolve in Flagged concerns rather than deciding it."
- "List every state a swap request can be in and every transition. What happens to the original worker in each?"
- "Which acceptance criteria can't be turned into an automated test? Rewrite them."

## Deliverable
`work/specs/shift-swap-spec.md` (status: approved) + `work/reviews/shift-swap-spec-review.md`. Then `/coach 05`.

## What good looks like
- [ ] Spec drafted by Claude, reviewed and corrected by you (your review comments are visible in the review file or commits).
- [ ] Every requirement has an ID, priority and Given/When/Then acceptance criteria.
- [ ] Complete state model for a request (including expiry and cancellation) and who is told what at each step.
- [ ] Policy rules visibly applied; concerns resolved with named owners.
- [ ] Metrics with baselines, targets, a guardrail, and the events needed to measure them.
- [ ] Non-goals that keep v1 small.
