# OS8 — Capstone: codify what you learned

**OpenSpec step:** All · **Files:** `openspec/config.yaml` (`context`, `rules`, `operations`) · **Skills:** `skill-creator`
(optional) · **Time:** 60–90 min

## About this step
OpenSpec's config is institutional knowledge. `context` and the per-artifact `rules` are injected into every
`/openspec-*` instruction, and `operations` guidance is injected into apply and archive. Every trap you hit in OS1–OS7 is a
candidate rule. An eval tells you whether the rules work.

## The situation
> **Daniel (VP Product):** Two more pods start using OpenSpec next quarter. I don't want them to rediscover every pothole
> you found. What's the smallest set of rules that would have prevented them?

## Inputs
- Your deliverables and coach reviews from OS1–OS7 (`work/openspec/`, `work/reviews/os*-coach.md`)
- `openspec/config.yaml` (the comments at the bottom show the format)

## Your task
1. List every problem you or Claude hit in OS1–OS7. For each, decide where the fix belongs: a `config.yaml` rule (for
   which artifact: `proposal`, `specs`, `design`, `tasks`), `operations` guidance (`apply`, `archive`), a policy skill, a
   checklist for humans, or nowhere (a one-off).
2. Add the rules to `openspec/config.yaml`. Keep it short: 12 rules or fewer in total. Check that they're injected:
   ```bash
   openspec instructions specs --change <any-active-change>
   openspec instructions archive --change <any-active-change> --json
   ```
3. **Eval.** In a throwaway change, give `/openspec-propose` Jonas's one-line ask from OS2: "Northline keeps asking about
   clopenings for their Seattle clubs. Propose a change that enforces minimum rest between shifts." Count how many of the
   OS2 problems come back. Do it once before you add your rules and once after, in two throwaway changes. Delete them
   afterwards.
4. **Stretch, full loop solo:** apply your WX-211 change. Add a pure function in `app/src/` that takes the previous and
   the new published schedule and returns who to notify, with what, plus a test for each scenario. Then archive the
   change, using your new rules.
5. Write a one-page "OpenSpec for PMs at ShiftNest" guide: when to use each command, what the PM reviews at each step,
   and your rules with the reason for each.

## Deliverable
`openspec/config.yaml` (committed) and `work/openspec/os8-playbook.md`, with the eval result (counts without and with the
rules). Optionally, WX-211 implemented and archived. Then `/coach os8`.

## What good looks like
- [ ] Each rule traces back to a real problem from OS1–OS7.
- [ ] Rules sit in the right artifact or operation, and you verified they're injected.
- [ ] An eval was run, with counts, and an honest note on what rules can't fix (judgment problems).
- [ ] The playbook fits on one page and says what the PM reviews at each step.
- [ ] Stretch: WX-211 implemented with a test for each scenario, and archived cleanly.
