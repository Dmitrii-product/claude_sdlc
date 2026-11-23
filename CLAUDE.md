# ShiftNest PM Workspace — context for Claude

This repo is a **practice product-management workspace**. The user is a PM practicing the
Claude-assisted SDLC (discover → define → plan → build → ship → measure) on a fictional company.
Everything about ShiftNest, its customers, competitors and people is invented.

## Who I am (the user)
- Role: Senior PM (Senior Product Manager), **Workforce Experience pod** at ShiftNest.
- I report to Daniel Okafor (VP Product).
- Language: everything committed to this repo (documents, code, comments, commit messages) is in **English**,
  even when we talk in another language in chat.
- <!-- Add your own preferences here, e.g. writing style, how blunt you want feedback. -->

## The company
- **ShiftNest**: shift scheduling + team messaging for multi-location restaurants, cafés and retail.
- ~1,850 paying accounts, ~$9.6M ARR, 140 employees, Series B. HQ fictional.
- Plans: **Starter** $39/location/mo · **Pro** $89/location/mo · **Business** (custom, 25+ locations;
  SSO and audit features are *promised on the pricing page but not built yet*).
- Apps: Manager web app (build + publish schedules), Manager & Worker mobile app (React Native),
  clock-in kiosk, payroll export.
- Today there is **no in-app way to swap or give away a shift.** Workers text the manager, or swap
  informally in group chats, and the manager edits the schedule by hand.

## Q1 2027 company OKRs
1. **Keep SMB customers** — monthly logo churn 2.6% → 2.0%.
2. **Make the worker app a weekly habit** — worker WAU rate 41% → 55%.
3. **Win upmarket** — 8 new accounts with 25+ locations in Q1 (we land ~2 per quarter today).

## My pod
Mission: *make shift changes painless and trustworthy for workers and managers.*
Owns: worker mobile app, shift changes (edits, swaps, open shifts), notifications.
Does **not** own: auth/SSO (Platform team), billing, payroll export (Integrations team).

People: see `company/team.md`. Metric definitions: see `company/metrics.md`.

## Where things live
| Folder | What it is |
|---|---|
| `company/` | Stable context: strategy, personas, team, metric definitions. Trust these. |
| `inbox/` | **Raw, messy inputs** (interviews, tickets, surveys, Slack, metrics). May contain errors, duplicates, mis-tags and loud-but-unrepresentative voices — like real life. |
| `templates/` | Team templates for PRDs, tickets, decision records. |
| `work/` | The PM's outputs. Save every deliverable here, in the sub-folder the exercise names. |
| `exercises/` | Practice tasks with rubrics. `exercises/README.md` is the index; `exercises/openspec/` is the OpenSpec track (OS1–OS8, deliverables in `work/openspec/`). `exercises/coach-notes/` = answer keys: only read them when running the `coach` skill. |
| `app/` | A tiny slice of the ShiftNest codebase (Node.js, no dependencies) used in build exercises. |
| `openspec/` | System behavior in OpenSpec format. `specs/` = how the system behaves today (practice baselines, partly mocked); `changes/` = proposed changes (proposal, design, tasks, spec deltas). Check with `openspec validate --all --strict`. |
| `.claude/skills/` | Workflow skills: `coach`, `spec-review`, `spec-to-tickets`, `roleplay`, `release-notes`. Policy skills (org rules every spec must follow): `policy-compliance`, `policy-privacy`, `policy-ux-writing`. OpenSpec skills (installed by `openspec init`, linked from `.agents/skills/`): `openspec-propose`, `-explore`, `-apply-change`, `-update-change`, `-sync-specs`, `-archive-change`. |
| `.claude/hooks/` | `protect-evidence.js` blocks Claude from modifying `inbox/`. |

## Artifact chain (AI-native SDLC)
`work/intents/*.md` (Plan) → `work/specs/*.md` (Design, product side: why, metrics, rollout, legal; Claude drafts, PM reviews)
+ `openspec/changes/<change>/` (Design, system behavior: requirements and scenarios) → `work/tickets/` →
`work/plans/*.md` (Build; plan mode, approved before code) → PR with tests (Test/Deploy) →
`work/research/*metrics*` (Maintain) → new intent. Always link back to the previous artifact.

## Working agreements (follow these every time)
1. **Cite evidence.** Any customer quote must be verbatim and cite its file (and row/ID for CSVs).
   Never invent or "smooth" quotes. If evidence is thin, say so.
2. **Show the math.** When you compute a number from `inbox/` data, state the formula and inputs.
   Flag data-quality problems (duplicates, outages, tracking changes) instead of silently using them.
3. **Separate signal from volume.** One loud or large customer is not a trend; count accounts, segments and ARR.
4. **Draft, don't decide.** Recommend clearly, but the PM makes the call. Put open questions at the end.
5. **Ask before acting outside this repo** (Linear, GitHub issues, Slack, email, Drive).
6. **Keep artifacts in git.** Write deliverables as Markdown in `work/`, not just in chat.
7. When the PM asks for feedback, be direct — a senior PM mentor, not a cheerleader.

## Build conventions (for `app/`)
- Node 18+, no npm dependencies. Run tests with `cd app && npm test`, the app with `npm start`.
- Business rules live in `app/src/schedule.js`; every rule change needs a test in `app/test/`.
- For any feature work: propose a plan first, then implement on a branch, then summarize the diff
  against the ticket's acceptance criteria.
