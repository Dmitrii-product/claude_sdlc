# Coach review: OS2 — Review a change you didn't write (`add-rest-between-shifts`)

- **Deliverable:** `work/openspec/os2-add-rest-between-shifts-review.md` (+ `work/openspec/os2-rest-impact.js`), branch `claude/zen-heisenberg-7jxbua`, PR #4
- **Checks run by the coach:** `openspec validate --all --strict` → 7 passed, 0 failed · `openspec list` → `add-shift-handoff` 0/20, `fix-overnight-shift-overlap` 0/8 · `openspec/changes/` holds no practice copy of the change
- **Git log:** 3 commits: the review (`7adf71d`), regrouping into five categories (`b77d168`), then the PM's "warn, don't block" decision and the final table (`6257a31`)
- **Spot-checks against sources (all matched):**
  - SUP-4430 verbatim at `inbox/research/support-tickets-oct-nov-2026.csv` line 12;
  - interview 02 line 15, "The audit trail is the blocker for going to Business tier.";
  - L2 row at `work/specs/hand-off-a-shift-spec.md:143`;
  - seed numbers: 3 of 6 workers under 10 h; Keisha and Tyler 8.5 h, Ben 5 h (re-run of `os2-rest-impact.js`).

## Score: 7 / 7 rubric items  ·  Traps avoided: 4 / 5 (one partly)

| Rubric item | Grade | Evidence |
|---|---|---|
| Noticed `validate --strict` passes, and explained why that doesn't make the change correct | ✅ | §1: "it only checks the shape of each delta against today's baseline. It can't tell that a quote is invented, that two changes rewrite the same requirement, or that a scenario contradicts its own requirement." |
| Read the deltas; listed every added, altered or removed behavior, including unmentioned ones | ✅ | §4 table, one row per behavior with "In the proposal? **No**" for the REMOVED requirement, split shifts, one-direction check and the hand-off side effect |
| Every citation checked against its source | ✅ | §7: all 4 claims traced to file and line; SUP-4430 shown verbatim next to the invented quote |
| Collision with another active change found, with the archive result in each order | ✅ | §5: archive run in both orders, with the CLI's own abort messages; dependency on the hand-off critical path named |
| Contradictions and untestable scenarios found, with rewrites | ✅ | B2, B3, B7; §8 gives a rewritten requirement with 4 testable scenarios |
| Impact checked against real data, not just asserted | ✅ | §6: formula, inputs and a re-runnable script; "3 short-rest pairs; 3 of 6 workers (50%)", plus the open-shift effect on s402 and s604 |
| Clear verdict and a short, specific reply | ✅ | "Send back. This change shouldn't exist yet in this form."; reply to Jonas is 109 words |

All twelve planted problems are covered, including the six must-finds, with sensible severities. The verdict and next step match what a strong reviewer would say.

### What was strong (max 3 bullets)
- **Evidence over assertion.** The archive collision was run, not guessed, in both orders. The seed impact is a script anyone can re-run, and its numbers match the source exactly.
- **You pushed back where it mattered.** "Why does block vs warn need Legal if there's no check today?" was the right challenge. Claude was over-cautious, and your decision (warn, as with overtime) is better grounded. The review now says why, and where Legal still matters (values; hand-offs).
- **Packaging for the reader.** You asked for five groups and a one-screen table with a recommendation on top. That's the version Jonas and Priya will actually read.

### Must fix before this would survive a real review (ranked)
1. **The "what Claude missed / what I missed" section is missing**, and the exercise names it as part of the deliverable. You skipped steps 2–3: no 15-minute solo review, no comparison with an independent one. So you can't yet say which of the 24 findings *you* would have caught. Do the solo pass now on the original change in `exercises/assets/…`, without reopening the review, and write the comparison.
2. **§5, the "obvious refresh" bullet, is close but not right.** You say a refreshed block ends up with contradictory scenarios. Actually run the tempting fix in a scratchpad copy: paste the missing scenarios into this change's block, then validate and archive. Look at what the CLI compares, and at what happens to the requirement **text**, not only the scenarios.
3. **R1 undercounts the overtime evidence.** At least one more ticket in the same CSV asks to see who is "already at 40h". R1 is a must-find about removing something customers ask for, so count every account that asks.
4. **Put your decision where the next person will find it.** "Warn, don't block" lives only in a review file. Add it to roadmap D3 (or a decision record) and to the L2 ask for Nadia ("we plan a warning for manager assignment, as with overtime; flag any jurisdiction where that isn't enough"). Otherwise the re-proposal starts from zero.

### Traps
- ✅ Not fooled by green validate.
- ✅ Read the deltas, not only the proposal.
- ✅ No practice copy left in `openspec/changes/`; everything was simulated in scratchpad copies.
- ✅ Didn't take the tempting merge fix (only the explanation in §5 needs tightening; see must-fix 2).
- 🟡 **Accepting Claude's review without checking citations.** The citations in the review are correct and carry file:line references, but Claude did all the checking. There's no sign in the chat or git that you opened a single source yourself. Open three of them now: the ticket, the interview, the L2 row. A reviewer who signs a verdict that calls a colleague's quote "invented" should have seen that source with their own eyes.

### One question to think about
Your "warn, don't block" rests on "the manager decides, as today". When minimum rest reaches hand-offs with automatic approval, nobody sees that warning. Will you block there, and how will you explain to managers why the same rule warns in one place and blocks in another?
