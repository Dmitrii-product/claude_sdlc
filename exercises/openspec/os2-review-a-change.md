# OS2 — Review a change you didn't write

**OpenSpec step:** Review · **Commands:** `openspec validate --strict`, `openspec show --diff`, `openspec list`
· **Skills:** `policy-compliance`, `policy-privacy`, `policy-ux-writing`, `roleplay` · **Time:** 60 min

## About this step
Most deltas will be drafted by Claude: yours, or a teammate's. A change can be well formatted, pass `validate --strict`
and still remove behavior quietly, fight with another change in flight, cite evidence that doesn't exist, or describe a
rule nobody can test. `validate` checks the shape. You check the meaning.

This is the OpenSpec version of a spec review: you read **deltas**, as archive will apply them, and not only the proposal.

## The situation
> **Jonas (Full-stack):** Northline keeps asking about clopenings for their Seattle clubs, so I had Claude draft a change
> last night: `add-rest-between-shifts`. My prompt was "Northline keeps asking about clopenings for their Seattle clubs.
> Propose a change that enforces minimum rest between shifts." Validate is green ✅. Could you approve it today? Priya
> wants to put it in the next sprint.

## Inputs
- `exercises/assets/openspec-track/add-rest-between-shifts/` (you copy it in at step 1)
- `openspec/specs/` and the other active changes (`openspec list`)
- `work/specs/hand-off-a-shift-spec.md` (the Legal questions table and the rollout section)
- `inbox/` (to check citations), `app/data/seed.json`, the three `policy-*` skills

## Your task
1. Copy the change into the workspace and validate it:
   ```bash
   cp -r exercises/assets/openspec-track/add-rest-between-shifts openspec/changes/
   openspec validate add-rest-between-shifts --strict
   ```
   Note the result. Then read it the way archive will apply it: `openspec show add-rest-between-shifts --diff`.
2. Review it **yourself first**, for 15 minutes, before you ask Claude. Write down your findings.
3. Then get an independent review from Claude: a fresh session or a subagent that doesn't see your notes. Compare. What
   did each of you miss?
4. For each finding, give a severity (blocker / must fix / nit), the exact line, and the fix you'd ask for. Check every
   quote and citation against its source.
5. Compare this change with **every other active change**. Which requirements do two changes both touch? What happens at
   archive time, in each order? (You can try it: copy `openspec/` to your scratchpad and archive there.)
6. Check the impact claim against real data: what would this change do to the schedule in `app/data/seed.json`?
7. Decide: approve, approve with fixes, or send back. Write the reply to Jonas (120 words max). If the honest answer is
   "this change shouldn't exist yet", say why and what should happen instead.
8. Remove the practice copy: `rm -rf openspec/changes/add-rest-between-shifts`. Don't commit it.

## Suggested way to work with Claude
- "Run `openspec show add-rest-between-shifts --diff`. List every behavior this change adds, alters or removes, and mark
  the ones the proposal doesn't mention."
- "For each quote and citation in the proposal, open the source and show me the exact text."
- "Which other active changes touch the same requirements? Simulate archiving both, in both orders, in a copy."
- "Which scenarios contradict their own requirement or another scenario?"

## Deliverable
`work/openspec/os2-add-rest-between-shifts-review.md`: ranked findings, the cross-change analysis, the verdict, the reply
to Jonas, and a short "what Claude missed / what I missed". Then `/coach os2`.

## What good looks like
- [ ] You noticed that `validate --strict` passes, and explained why that doesn't make the change correct.
- [ ] You read the deltas, not only the proposal: every behavior the change adds, alters or removes is listed, including
      the ones the proposal doesn't mention.
- [ ] Every citation checked against its source.
- [ ] The collision with another active change found, with what happens at archive in each order.
- [ ] Contradictions and untestable scenarios found, with rewrites.
- [ ] The impact checked against real data, not just asserted.
- [ ] A clear verdict and a short, specific reply.
