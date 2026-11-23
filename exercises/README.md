# Exercises — the AI-native SDLC from the product owner's seat

12 exercises that walk one feature, **Shift Swap**, through the six stages of Anthropic's
*AI-native SDLC playbook*: **Plan → Design → Build → Test → Deploy → Maintain**. The stages aren't strictly
linear (the playbook says so too), but doing them in order gives you one connected story.

| # | Exercise | Stage | Playbook play | Main skills / tools | Time |
|---|---|---|---|---|---|
| 00 | [Set up your workspace](00-setup.md) | — | The CLAUDE.md · Skills as institutional knowledge · Hooks as approval gates | plugins, `/memory`, hooks | 30 min |
| 01 | [Synthesize the evidence](01-synthesize-evidence.md) | Plan | *(input to)* Capture as intent.md | `synthesize-research` | 60 min |
| 02 | [Competitive brief: CrewCal](02-competitive-brief.md) | Plan | *(input to)* Capture as intent.md | `competitive-brief` | 45 min |
| 03 | [Prioritize under pressure](03-prioritize-under-pressure.md) | Plan | *(real PM work the playbook assumes)* | `roadmap-update`, `roleplay` | 60 min |
| 04 | [Capture as intent.md](04-capture-intent.md) | Plan | Capture as intent.md | `product-brainstorming`, `spec-review` | 45 min |
| 05 | [Requirements and design → spec.md](05-requirements-and-design.md) | Design | Requirements and design | `write-spec`, `policy-*`, `spec-review`, `roleplay` | 90 min |
| 06 | [Slice and schedule](06-slice-and-schedule.md) | Design → Build | *(handoff)* | `spec-to-tickets`, `sprint-planning` | 60 min |
| 07 | [Plan mode handoff](07-plan-mode-handoff.md) | Build | Plan mode as the default starting point · Parallel sessions and subagents | Claude Code plan mode | 60–90 min |
| 08 | [Give Claude a feedback loop](08-feedback-loop.md) | Test | Give Claude a feedback loop · Continuous evals | tests, hooks, evals | 60 min |
| 09 | [PR review, gates and release](09-pr-review-and-release.md) | Deploy | AI in the PR review loop · Hooks as approval gates · CI/CD | `/code-review`, GitHub, `release-notes`, `stakeholder-update` | 60–90 min |
| 10 | [Closing the loop on metrics](10-closing-the-loop.md) | Maintain | Closing the loop on metrics | `metrics-review` | 60 min |
| 11 | [Capstone: codify your process](11-capstone-codify.md) | All | Skills as institutional knowledge | `skill-creator` | 90 min |

## OpenSpec track (OS1–OS8)
A separate, shorter track on the OpenSpec loop only: read the truth → review → explore → propose → update → apply →
archive → codify. It works on system behavior in `openspec/` (the main track writes the product spec in `work/specs/`).
Start at [`openspec/README.md`](openspec/README.md). Coach with `/coach os1` … `/coach os8`.

## How each exercise works
1. Read the exercise. It starts with a realistic message from someone at ShiftNest.
2. Do the work **with Claude**, in this repo. Prompts are suggested, not required — write your own.
3. Save the deliverable where the exercise says (always under `work/`). Commit it.
4. Run **`/coach NN`**. The coach grades you against the rubric *and* a list of hidden traps.
5. Fix what it found. Commit again. Optional: `/coach NN` once more.

> 🙈 **Don't open `exercises/coach-notes/`** — it holds the answer keys and traps. The `coach` skill reads them.

**Calling skills:** project skills are plain slash commands (`/coach 01`, `/spec-review`, `/roleplay Hannah`). Plugin skills
may be namespaced, e.g. `/product-management:write-spec` or `/product-management:synthesize-research`. You can always just ask
in plain words ("synthesize the research in inbox/research") and Claude will pick the right skill.

## The point of the traps
The mock data is messy on purpose: mis-tagged tickets, a duplicate survey answer, an analytics outage, a
loud customer who isn't representative, a marketing claim that's not true, an instrumentation bug.
Claude will sometimes miss these, or confidently summarize them wrong. **Your job as product owner is
to catch it.** That's the real skill in the AI-native SDLC: not writing everything yourself, but
reviewing, verifying and deciding.

## Suggested pacing
- **Week 1:** 00–04 (Plan). **Week 2:** 05–07 (Design, Build). **Week 3:** 08–11 (Test, Deploy, Maintain, capstone).
- Or a weekend sprint: 00, 01, 04, 05, 07, 09, 10.
