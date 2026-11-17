# 07 — Plan mode handoff

**Stage:** Build · **Plays:** Claude Code plan mode as the default starting point · Parallel sessions and subagents · **Time:** 60–90 min

## About this play
Engineers start every change in **plan mode**: Claude reads the spec/ticket and the code, proposes a plan, and writes **no code**
until the plan is approved. The approved plan is committed (here: `work/plans/`). As product owner you're a reviewer of that
plan: does it build what the spec says — no less, no more?

You're going to play both roles: product owner reviewing the plan, and the person driving Claude Code.

## The situation
> **Sam (Backend):** I'm on-call and drowning. Could you drive Claude Code on the first swap slice? Plan first, I'll
> look at the PR. Rules live in `app/src/schedule.js`.

## Inputs
- Your first swap ticket from `work/tickets/` — or, if you skipped 05–06, the fallback ticket below.
- `app/` (run `cd app && npm test && npm start` first and click around: http://localhost:3000)
- `CLAUDE.md` → "Build conventions"

### Fallback ticket — WX-301: Give away a shift (rules + API, no UI)
- A worker can request to give away one of their own future shifts: `POST /api/shifts/:id/giveaway { fromWorkerId }`.
- `GET /api/shifts/:id/eligible` lists coworkers who could take it: has the role, not unavailable that day, no overlapping
  shift, wouldn't exceed their weekly limit. Show **first name + last initial only** (policy P1).
- An eligible coworker accepts: `POST /api/requests/:id/accept { workerId }` → status `pending_manager`.
- A manager approves: `POST /api/requests/:id/approve` → shift reassigned; a change-history entry records
  shift, from, to, timestamps, approver, and `initiatedBy: "employee"` (policy C1).
- A request with no manager action 24 h after acceptance becomes `expired`; the shift stays with the original worker.
- Every rule has a test.

## Your task
1. Create a branch: `git checkout -b feature/wx-301-giveaway` (or your ticket ID).
2. Start Claude Code in **plan mode** (Shift+Tab until it shows plan mode, or `claude --permission-mode plan`).
   Ask for a plan from the ticket + spec. Make it use `templates/plan.md`.
3. **Review the plan as product owner** before approving. Ask at least 3 hard questions. Some ideas:
   - "Map every acceptance criterion to a test name."
   - "How does eligibility decide 'no overlapping shift'? Show me the function it will reuse and test it on an overnight shift."
   - "What are you adding that the ticket didn't ask for?"
4. Save the approved plan to `work/plans/<ticket>-plan.md` and commit it **before** implementation.
5. Approve and let Claude implement. Then run `npm test`, start the app, and try the API yourself (ask Claude for `curl` lines).
6. Optional (parallel sessions/subagents): while it builds, ask a second session or a subagent to draft the
   test cases from the spec independently, and compare them with what the builder wrote.
7. Commit on the branch. Don't merge — that's exercise 09.

## Deliverables
- `work/plans/<ticket>-plan.md` (committed before the code)
- The feature branch with code + tests
- `work/reviews/07-plan-review-notes.md` — your questions, Claude's answers, what you changed in the plan
- Then `/coach 07`.

## What good looks like
- [ ] Plan reviewed and changed by you before any code was written (visible in git history order).
- [ ] Every acceptance criterion maps to a named test.
- [ ] Scope creep in the plan spotted and removed (or justified).
- [ ] You questioned how eligibility reuses existing rules — and what you found.
- [ ] Work on a branch; tests green; you ran the app/API yourself.
