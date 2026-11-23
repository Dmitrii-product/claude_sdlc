# Coach review: OS3 — Explore before you propose (WX-211)

- **Deliverable:** `work/openspec/os3-wx-211-explore.md` (+ `work/decisions/04-wx-211-notification-scope.md`), branch `claude/serene-euler-3ak2o7`, PR #5
- **Checks run by the coach:**
  - `openspec validate --all --strict`: 7 passed, 0 failed;
  - `openspec list`: `add-shift-handoff` 0/21 tasks (was 0/20: task 3.4 added in this PR), `fix-overnight-shift-overlap` 0/8;
  - `openspec/changes/` has no WX-211 change, but `add-shift-handoff` was edited (see trap 5).
- **Git log:** one commit (`9761e8c`) with the doc, the decision record and the hand-off edits together. No separate "Claude draft → PM edits" history.
- **Spot-checks against sources (all matched):**
  - SUP-4411 verbatim at `inbox/research/support-tickets-oct-nov-2026.csv` line 5, tagged Other;
  - interview 03 line 14, "…it's never about me";
  - interview 01 line 16, "…it says nothing about what changed.";
  - NPS N-1023 at line 24 (manager, Pro, 10–24);
  - 98,334 / 6,964 = 14.1 (`weekly-metrics.csv` line 13);
  - 13 locations × $89 × 12 = $13,884, which is 0.14% of $9.6M;
  - 7 tickets tagged Notifications (recounted);
  - NPS 2 of 36.

## Score: 6 / 7 rubric items  ·  Traps avoided: 5 / 6 (one partly fallen into)

| Rubric item | Grade | Evidence |
|---|---|---|
| Evidence counted by account, verbatim quotes and citations; look-alikes excluded with the reason | ✅ | §4.1: "3 accounts… $13,884, 0.14%", "At least 5 accounts", the mis-tag ("SUP-4411, is tagged Other"); §4.2 excludes Android with "The opposite problem: too few notifications" |
| Complete "affected" table with edge cases (reassignment, open shift, no net change, first publish, several changes for one worker) | ✅ | §7, 16 rows: "Reassigned A → B: both", "New open shift: nobody", "no net change: nobody", "Several changes… one push". But the first-publish row is questionable, see must-fix 2 |
| OpenSpec shape decided: exact requirement, operation, reasoning | ✅ | §8: "MODIFIED… If we used ADDED instead… the main spec would hold both… Those contradict each other" |
| Interaction with the in-flight hand-off change identified | ✅ | §9 lists both double-push cases and the `source` tag as a hook |
| Policy rules mapped (N1, N2, N4, P3) | ✅ | §10 table, including an explicit "Known gap" on N4 |
| Link to a company OKR stated, with evidence | ✅ | §4.4: OKR 2 with Keisha's quote and the honest "mechanism is plausible but not measured"; OKR 1 through hand-offs, labeled "reasoning, not data" |
| Nothing written to `openspec/changes/` yet | 🟡 | No WX-211 change, but §9 says "Done in this PR (F6): new requirement `shift-handoff` / …" (edits inside `openspec/changes/add-shift-handoff/`) |

### What was strong (max 3 bullets)
- **Honest evidence.** Accounts, not rows. The mis-tagged SUP-4411 was found. "Lots of support tickets" was corrected to 3. The ARR was framed as small (0.14%) instead of being inflated, and the "lightly cleaned" interview was flagged as not strictly verbatim. That's the standard.
- **You turned a "5-point, obvious" ticket into seven explicit forks and made a call on each.** Your F5 pushback ("this sounds like a lot of work; what does the company already do?") produced a better answer: reuse WX-304's batching instead of building it twice.
- **Thinking past the rubric on OpenSpec mechanics.** You spotted that a MODIFIED in the hand-off change would overwrite WX-211's requirement on archive, and chose a structure that doesn't depend on archive order.

### Must fix before this would survive a real review (ranked)
1. **You edited an in-flight change from explore mode, and added unsized engineering scope to it.**
   - `add-shift-handoff` is your own pod's change, built from your product spec. But its tasks are engineers' work.
   - Task 3.4 and a new requirement went in, and nobody sized them. That's Wei's work inside Priya's 69-point plan.
   - The engineering owners (Wei, Sam) and Marco haven't seen it, and WX-304/WX-306 weren't updated.
   - The intent is right; the route isn't. Either split the hand-off edits into their own PR via `/openspec-update-change` with the owners as reviewers, or keep them here but get Wei's estimate and Priya's OK before merge.
   - **PM decision (2026-11-23):** keep the edits in PR #5 and get Wei's review before merge (the second route). Fine as long as the merge actually waits for it.
2. **F3 contradicts your own definition and a policy line, and has no reason.**
   - The decision record's "Why" for F3 is "The PM keeps today's audience". That describes the choice; it doesn't justify it.
   - §2.4 rates this risk (R7) "Low / Low", yet N1 is explicit (`policy-ux-writing` line 15).
   - Who is affected by a first publish under your F2 definition? Is there any evidence that workers with no shifts want a push? Either bring a reason or change it.
3. **The draft requirement pre-decides R1.** "The version last notified to them" in §8 is the answer to the question you list as your top risk for Wei. Keep the requirement observable until Wei answers, or say explicitly that it's an assumption.
4. **Get OS4-ready on the existing scenario.** §8's scenario list never says what happens to the current scenario "Republish after one change". Check how the CLI treats a MODIFIED block before you write one.
5. **Process: no visible PM pass.** One commit holds the draft, the decisions and the spec edits together, and nothing shows you reviewed or changed Claude's text. Read the doc end to end and fix at least the F3 rationale yourself, as a separate commit.

### Traps
- ✅ Android delivery tickets excluded, and the mis-tagged ticket found.
- ✅ "Affected" covers reassignment, open shift and no net change.
- ✅ MODIFIED, not ADDED, with the post-archive consequence spelled out.
- ✅ Hand-off interaction found, both cases.
- 🟡 **Writing to `openspec/changes/` during explore.** The WX-211 change wasn't created, which was the main risk. But editing `add-shift-handoff` is still writing to `openspec/changes/` from explore, and it skipped the update workflow and the owners (must-fix 1).
- ✅ "5 points, obvious" was treated as a hypothesis, not a reason to skip exploring.

### One question to think about
Your strongest argument for WX-211 isn't the 3 tickets. It's that muted push breaks hand-offs. If that's true, should WX-211 be sequenced and measured as a hand-off prerequisite, like WX-210? What would you need to measure, before the hand-off beta, to know it worked?
