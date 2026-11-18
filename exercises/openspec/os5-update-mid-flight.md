# OS5 — Decisions change mid-flight

**OpenSpec step:** Update · **Commands:** `/openspec-update-change`, `openspec validate --all --strict`
· **Skills:** `roleplay`, `policy-*` · **Time:** 45 min

## About this step
A change rarely survives contact with stakeholders unchanged. The OpenSpec risk is incoherence: the proposal says one
thing, the delta another and the tasks a third. `/openspec-update-change` folds a decision into the change and reconciles
its artifacts.

Your job has two parts. First, make the decisions: not every ask deserves a yes. Then make sure each decision lands
everywhere it should, including in *other* changes.

## The situation
Two days after your proposal, five messages arrive in the pod channel: `exercises/assets/openspec-track/wx-211-thread.md`.

## Inputs
- Your change from OS4
- `exercises/assets/openspec-track/wx-211-thread.md`
- `openspec/changes/add-shift-handoff/`, the `policy-*` skills, `inbox/` (to check claims), `company/team.md`

## Your task
1. Read the thread. For each message, decide: accept, accept in part, decline or park, with a one-line reason. Check
   every claim against the evidence. Use `/roleplay <name>` if you need to push back or negotiate.
2. Commit, then run `/openspec-update-change <your-change>` with your decisions.
3. Review `git diff`. Is each decision in every artifact it touches: proposal (what changes, out of scope), design (the
   decision, with the date and who made it), delta specs (requirements and scenarios), tasks? Is anything stale?
4. If a decision affects another change, update that change too, or write down exactly what its owner must change and
   tell them.
5. Run `openspec validate --all --strict`. Check that the size still matches the estimate.
6. Write a short reply to each sender.

## Suggested way to work with Claude
- "Here are my decisions on the thread. Update the change so every artifact reflects them. Then list every place the old
  behavior is still mentioned."
- "Does any decision change what `add-shift-handoff` must do? Show me the exact requirement and scenario."
- "Re-estimate the tasks. What would you drop to stay at 5 points?"

## Deliverable
The updated change (and any other change you touched) plus `work/openspec/os5-decisions.md`: a decision table and the
replies. Then `/coach os5`.

## What good looks like
- [ ] Every ask gets an explicit decision with a reason; loud or single-account asks are weighed by evidence, not volume.
- [ ] Each accepted decision appears in all the artifacts it affects; declined or parked ones are in Out of Scope, with
      the reason.
- [ ] No stale text left (search the change for the old behavior).
- [ ] The cross-change overlap is handled in both changes, or handed to the owner explicitly.
- [ ] The scope still fits the constraint; if it doesn't, the trade-off is stated.
- [ ] `validate --all --strict` passes.
