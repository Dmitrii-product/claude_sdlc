# OS4 — Propose the change (WX-211)

**OpenSpec step:** Propose · **Commands:** `/openspec-propose`, `openspec validate --strict`, `openspec show --diff`
· **Skills:** `policy-*` · **Time:** 60 min

## About this step
`/openspec-propose` writes `proposal.md`, the delta specs, `design.md` and `tasks.md` in one go, guided by
`openspec/config.yaml` (project context and per-artifact rules). Claude drafts; you own every line.

A good change is small, testable and honest about what it doesn't do. Everything you decided in OS3 should be visible in
it, and nothing you didn't decide should have slipped in.

## The situation
> **Priya (EM):** Wei can start WX-211 on Monday if the change is approved by Friday. I want scenarios Wei can turn
> straight into tests, and tasks we can estimate. And please keep it at 5 points.

## Inputs
- `work/openspec/os3-wx-211-explore.md` (from OS3, required)
- `openspec/config.yaml`; everything from OS3

## Your task
1. Commit everything first, so the tree is clean. Run `/openspec-propose` and give it your OS3 notes, not just the
   one-line ask.
2. Run `git status`: which files did it create? Then run `openspec validate <change> --strict` and
   `openspec show <change> --diff`.
3. Review it as product owner, line by line:
   - **Proposal:** the why, with verbatim evidence; scope and out of scope; links and IDs that actually exist.
   - **Deltas:** the right operation; the exact header; for MODIFIED, the full block; one behavior per requirement; 500
     characters or fewer; testable GIVEN/WHEN/THEN; the OS3 edge cases covered; no implementation details (function or
     file names) in the spec.
   - **After archive:** imagine the delta merged into the main spec. Is there anything in the requirement text that only
     makes sense today?
   - **design.md:** real decisions with the alternatives considered, not a restatement of the proposal.
   - **tasks.md:** mapped to the ticket (a config rule), a test task for each scenario, non-code tasks (such as telling
     Support) marked as such.
   - **Policies:** N1, N2, N4, P3.
4. Fix it by asking Claude (or `/openspec-update-change`) for specific changes, not by retyping. Re-validate.
5. Ask Claude: "Which scenario would you not know how to test?" Fix those.
6. Commit with a message that lists what you changed from the draft.

## Suggested way to work with Claude
- "/openspec-propose notify-affected-workers-on-republish. Use my decisions in work/openspec/os3-wx-211-explore.md. Don't
  decide anything that isn't there; list it as an open question instead."
- "Show me the main notifications spec as it would look after archive."
- "Which links and IDs in the proposal point to files or tickets that don't exist?"
- "Map each scenario to the test you'd write. Which ones are you unsure about?"

## Deliverable
The change in `openspec/changes/<your-change>/`, validated, plus `work/openspec/os4-review-notes.md` (what Claude got
wrong in the draft and what you changed). Then `/coach os4`.

## What good looks like
- [ ] The change modifies the existing requirement (full block, exact header) rather than adding a parallel one that
      contradicts it.
- [ ] Scenarios cover the OS3 edge cases, and each one is testable as written.
- [ ] Proposal: verbatim evidence with citations, an out-of-scope list, and no dead or invented links or IDs.
- [ ] Requirement text describes behavior only: no history notes, function names or ticket narration that would go stale
      in the main spec after archive.
- [ ] Tasks map to the ticket and include a test for each scenario; non-code tasks are kept separate.
- [ ] `validate --strict` passes, and `show --diff` was read.
- [ ] Your edits to Claude's draft are visible (commits or notes).
- [ ] Still a 5-point change.
