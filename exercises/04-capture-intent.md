# 04 — Capture as intent.md

**Stage:** Plan · **Play:** Capture as intent.md · **Skills:** `product-brainstorming` (or `/brainstorm`), `spec-review` · **Time:** 45 min

## About this play
In the AI-native SDLC, work starts as an **intent**: the originator brainstorms with Claude and writes a short
Markdown proto-spec (problem, evidence, outcome, constraints, options) — *not* a solution design. The product owner
reviews it and commits it to git. In the next stage, Claude turns it into the full spec.

## The situation
> **Marco (Design), #design-crit:** I've got two directions (direct swap vs. open shift board) and they share 70% of
> the plumbing. Can you write up what we're actually trying to achieve so we can pick? I don't want to design in a vacuum.

## Inputs
- Your exercise 01 synthesis (or the raw `inbox/research/` if you skipped it)
- Marco's options in `inbox/slack/slack-export-nov-2026.md`, `company/strategy.md`, `company/personas.md`
- Your exercise 03 decision (if done)
- `templates/intent.md`

## Your task
1. **Brainstorm with Claude** about the coverage problem. Generate at least 5 different approaches (not only A and B),
   then converge. Ask Claude to argue *against* your favorite.
2. Pick what v1 should be and why. Name the **riskiest assumption** v1 must test.
3. Write the intent using `templates/intent.md`. One page. Problem and outcome first.
4. Run `/spec-review work/intents/shift-coverage-intent.md` and fix what matters.
5. Commit it with a message that says what was decided.

## Suggested way to work with Claude
- `/brainstorm How might we make last-minute shift coverage happen inside ShiftNest?`
- "Which option moves our OKRs within one quarter, and which segment does each serve?"
- "What metric could actually move during a 3-week beta? Is logo churn one of them?"
- "What would make this a bad idea for a 9-person, single-location owner?"

## Deliverable
`work/intents/shift-coverage-intent.md`, committed. Then `/coach 04`.

## What good looks like
- [ ] Problem stated in the user's terms, with linked evidence; no solution in the problem statement.
- [ ] Outcome metrics are **leading** and measurable in a beta, plus one lagging OKR metric it should eventually move.
- [ ] Explicit segment focus (and who it must not hurt).
- [ ] Constraints include policies, dependencies and capacity.
- [ ] Options compared; v1 deliberately small; riskiest assumption named.
- [ ] ≤ 1 page. Committed to git.
