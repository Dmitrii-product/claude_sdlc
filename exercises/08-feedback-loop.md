# 08 — Give Claude a feedback loop

**Stage:** Test · **Plays:** Give Claude a feedback loop · Continuous evals in CI · **Time:** 60 min

## About this play
Claude does its best work when it can **check its own work against a clear target** — "all tests pass", "this
failing test now passes", "the review catches these 7 known issues". As PM, you write targets: acceptance criteria
precise enough to become tests, and examples precise enough to become evals.

## The situation
> **Grace (Head of Support):** Rise & Grind has reported the overnight double-booking three times now (SUP-4455, SUP-4480),
> and Daybreak twice. They're asking if anyone is even looking. Can you get this fixed or tell me when?

## Part A — Triage and fix the bug with a test-first loop (40 min)
1. **Triage:** find every report of this bug in `inbox/` (tickets, NPS, interviews). Severity (S1–S4) with a reason,
   affected accounts, workaround, and whether it blocks anything on your roadmap.
2. Write a bug ticket (`templates/ticket.md`, bug variant) in `work/tickets/` with **Given/When/Then** acceptance criteria.
   Include the boundary cases, not just the reported one.
3. On a branch, ask Claude to: (a) write tests from your acceptance criteria and show they **fail**, (b) fix the code,
   (c) run until green. Don't let it change your tests to make them pass.
4. Run the app and confirm the seeded conflict in the Daybreak schedule now shows in red.
5. Write the reply to Grace (when, what customers should do meanwhile).

## Part B — Make the loop automatic (10 min)
Add a hook so Claude runs the app tests after every edit in `app/`. Ask Claude to add it to `.claude/settings.json`
(PostToolUse on Edit/Write; command runs `npm test` in `app/`). Make an edit and watch it fire.
Also look at `.github/workflows/app-tests.yml` — the same tests run in CI on every PR.

## Part C — An eval for a skill (stretch, 20 min)
`exercises/assets/flawed-spec-open-shift-board.md` contains **7 known problems** (the list is in the coach notes, not here).
1. Run `/spec-review exercises/assets/flawed-spec-open-shift-board.md`. Count how many real problems it found.
2. Improve `.claude/skills/spec-review/SKILL.md` so it catches more, without making it longer than ~60 lines.
3. Re-run and compare. That's an eval: a fixed input, a known answer, a score you can track as the skill changes.

## Deliverables
- `work/tickets/WX-215-overnight-overlap.md`, the fix branch (tests first, then the fix), the Grace reply in `work/updates/`
- Hook in `.claude/settings.json`
- Optional: `work/reviews/08-spec-review-eval.md` with before/after scores
- Then `/coach 08`.

## What good looks like
- [ ] All reports found and de-duplicated; severity justified; dependency on swap eligibility noticed.
- [ ] Acceptance criteria include boundary cases.
- [ ] Tests demonstrably failed before the fix and pass after; tests weren't weakened.
- [ ] Reply to Support gives a date or a next step, and a workaround.
- [ ] Hook works.
