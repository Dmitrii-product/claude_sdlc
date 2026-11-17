# Coach review: 04 — Capture as intent.md

- **Reviewed:** `work/intents/hand-off-a-shift-intent.md`. Commits:
  - `fe904ee`: draft;
  - `65c10d1`: Blue Fin Poke quote made verbatim.
- **Naming:** the exercise names `shift-coverage-intent.md`. The PM kept the hand-off name because the spec, tickets and Linear link to it. That's fine.
- **Reviewer:** Claude (`/coach 04`), 2026-11-17.
- **Spot-checks (all verbatim or correct):**

  | Source | What was checked |
  |---|---|
  | Churn lines 3 and 13 | quotes |
  | SUP-4453 | quote |
  | SUP-4436 | quote |
  | Interviews 01 (line 20), 02 (21), 03 (9), 04 (9), 06 (9) | quotes |
  | `crewcal.md` lines 12, 20, 22, 32 | claims and quotes |
  | `teamtable.md` line 5 | claim |
  | `weekly-metrics.csv`, weeks Oct 19 – Nov 9 | edits per location 5.16–5.25; no-show 2.97–3.23% |
  | Churn file | $24,030 = 9,612 + 7,476 + 4,272 + 5,340 / 2 (Spin City's ARR split across its two reasons) |
  | Memo | $4,806 for open shifts |
- **Not verifiable:** all checked quotes match their sources. No fabrication risk found.

## Score: 5 / 6 rubric items (1 partly) · Traps avoided: 5 / 6

| Rubric item | Grade | Evidence |
|---|---|---|
| Problem in users' terms, linked evidence, no solution in the problem | ✅ | "When a worker can't make a shift, the hand-off happens outside ShiftNest, by text to the manager or in a group chat the manager isn't in." Four concrete harms follow, each in the user's words. Nit: the Problem section has no links of its own; they're all in the next table. |
| Leading metrics measurable in a beta, plus one lagging OKR metric | ✅ | "Share of after-publish shift changes made through a hand-off. Baseline: 0", edits per location "about 5.2", guardrails, and "Monthly logo churn … A beta can't prove this." |
| Segment focus, and who it must not hurt | ✅ | "Primary: managers and hourly workers at multi-location Pro accounts" and "Must not burden: single-location owners with small teams (interview 04)" |
| Constraints: policies, dependencies, capacity | ✅ | C1–C4, C7, P1, P2, N1, N3, N4; WX-210 and WX-215; "Ana Lima is the only mobile engineer" |
| Options compared; v1 small; riskiest assumption named | ✅ | 5 options, each with a why-not; a 7-line out-of-scope list; "Riskiest assumption: managers approve in time, and coworkers take offered shifts instead of using the group chat." |
| ≤ 1 page; committed | 🟡 | Committed, but it's **1,726 words / 110 lines**, about three pages |

## What was strong
- **Options with real reasons, not straw men.** Option 5 (manager broadcast, SUP-4436) is rejected because "every change stays employer-initiated (policy C2), so there's no compliance record". It's rejected on a policy argument, not on taste.
- **Honest evidence grading.** Every row has a strength. The counter-signal from the single-location owner is in the table, not hidden. The CrewCal launch-date conflict is flagged as an evidence risk.
- **Metrics a beta can move,** each with a baseline taken from the real weeks, plus an explicit "a beta can't prove this" on churn.

## Must fix before this would survive a real review (ranked)
1. **It's three pages, not one.** The competitor table, the 7-row open-questions table and the evidence table are spec-level detail. A reader who has 2 minutes, like Marco, who asked for "what we're actually trying to achieve", can't find the decision. Which 3–4 evidence rows carry the argument? Which open questions actually block the spec?
2. **The intent now contradicts the spec built on it.** It still says:
   - "the manager approves" (v1 option 1) and lists auto-approve rules as out of scope, but the spec made automatic approval the default (v0.2);
   - "Approval on web **and** mobile from day one (policy N3)", but the spec (v0.4) has manual approval on mobile only, plus push and email;
   - "Push, in-app and web", but the spec uses push + email.

   Its **Status is still "draft"**, while spec v0.5 and 15 Linear tickets rest on it. Anyone following the artifact chain intent → spec → tickets gets two different stories. Decide how this repo handles intents after the spec takes over: update the intent, mark it approved with a pointer to the decisions made since, or mark it superseded.
3. **The riskiest assumption is two assumptions.** "Managers approve in time" and "coworkers take offered shifts instead of using the group chat" fail differently and need different beta metrics. Pick the one v1 must test and name the metric that would prove it wrong. (Your ticket README already picked one: "coworkers take offered shifts in time". The intent should agree.)
4. **The process steps were skipped.**
   - **Step 1:** the intent was drafted in one prompt via `/write-spec`. There's no record of brainstorming at least 5 approaches or of asking Claude to argue against your favourite.
   - **Step 4:** `/spec-review` was never run on the intent, only on the spec from v0.2.
   - **Step 5:** the commit message ("Add draft intent for 'Hand off a shift'") doesn't say what was decided.

   The one post-draft change was a verbatim-quote fix. That's good verification, but it's the only sign of review.
5. **Smaller:** policy **P3** (lock-screen notifications don't leak names or reasons) is missing from the constraints, even though notifications are central to v1.

## Traps
- **Avoided:**
  - a solution in the problem statement;
  - lagging or vanity-only metrics;
  - no segment focus (the single-location owner is explicitly protected);
  - an over-scoped v1;
  - missing prerequisites or policies.
- **Fell in (#6):** more than a page. It doesn't read like a spec (no use cases or business rules), but at ~1,700 words it isn't the "one page, problem and outcome first" the play asks for.

## One question to think about
Your intent names "managers approve in time" as part of the riskiest assumption. The spec then made automatic approval the default. In a beta where most locations auto-approve, what will you actually learn about manager approval speed? Was that a deliberate trade, or did it happen between drafts?
