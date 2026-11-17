# 11 — Capstone: codify your process

**Stage:** all · **Play:** Skills as institutional knowledge · **Skill:** `skill-creator` · **Time:** 90 min

## The situation
> **Daniel:** Two other PMs start next month. I don't want them to relearn what you learned the hard way.
> Can you turn how you work into something reusable?

## Your task
1. **Retro.** Look back over `work/reviews/` (your coach reports) and git history. Where did Claude help most? Where did it
   mislead you? Which checks did you have to do by hand every time?
2. **Build one skill** with `skill-creator` that encodes a repeated check or workflow you discovered. Ideas:
   - `evidence-check`: verifies every quote and number in a doc against `inbox/` and reports mismatches.
   - `weekly-update`: your stakeholder update format, in your voice.
   - `spec-conformance`: checks a PR diff against spec acceptance criteria (what you did manually in 09).
   - `launch-readiness`: the gates a feature must pass before GA.
3. **Evaluate it.** Write 3 test prompts with the expected outcome; run them; improve the skill once; re-run.
4. **Write your playbook:** `work/my-ai-native-pm-playbook.md` — one page: for each SDLC stage, which artifact you own
   or review, which skill/tool you use, which human gate you keep, and the top mistakes to watch for.

## Deliverables
- `.claude/skills/<your-skill>/SKILL.md` + `work/reviews/11-skill-evals.md`
- `work/my-ai-native-pm-playbook.md`
- Then `/coach 11`.

## What good looks like
- [ ] Skill solves a problem you actually hit (traceable to a coach report or retro note).
- [ ] Clear trigger description; short; tested with ≥ 3 prompts; improved once based on results.
- [ ] Playbook is specific to stages, artifacts and gates — not generic AI advice.
