# OS6 — Apply: build through the tasks (WX-215)

**OpenSpec step:** Apply · **Commands:** `/openspec-apply-change`, `openspec list`, `npm test` · **Time:** 60 min

## About this step
`/openspec-apply-change` works through `tasks.md`: it implements each task and ticks it off. The scenarios in the delta
specs are the acceptance tests. As product owner, you check three things:
- every scenario has a test that would fail without the change;
- a tick means "done", not "attempted";
- nothing gets built that no task asks for.

You'll use the small, ready change `fix-overnight-shift-overlap` (WX-215), where the right answer is known.

## The situation
> **Sam (Backend):** WX-215 blocks hand-off eligibility, and I'm on call again. The change is ready in
> `openspec/changes/fix-overnight-shift-overlap`. Can you drive Claude through it? Tests first, please, and don't let it
> tick things it didn't do.

**If you already did exercise 08 Part A,** the fix is on a branch. Start from that branch: your job becomes reconciling
`tasks.md` and the scenarios with what was built. That's a very real situation too: code first, spec catching up.

## Inputs
- `openspec/changes/fix-overnight-shift-overlap/` (proposal, delta spec, tasks)
- `app/`, and "Build conventions" in `CLAUDE.md`

## Your task
1. Create a branch: `git checkout -b fix/wx-215-overnight-overlap`. Run `cd app && npm test` (green before you start).
2. Before applying, ask Claude to map **every scenario** in the change's delta spec to an existing or planned test. If
   a scenario has no test and no task, add the task to `tasks.md` first.
3. Run `/openspec-apply-change fix-overnight-shift-overlap`. Make it stop after writing the tests and show them failing.
4. Let it fix the code. Then run `npm test`, start the app (`npm start`) and check the conflict on the schedule page. Try
   to assign Ben (`w4`) to `s403` through the API.
5. Review `tasks.md`: is every ticked task really done? What about the tasks that aren't code?
6. Review the diff for scope: is there anything no task asked for?
7. Commit on the branch. Don't archive yet: that's OS7.

## Suggested way to work with Claude
- "Before you change anything: a table of every scenario in the delta spec → test name → exists / to write."
- "Write the tests from tasks 1.x only, run them, and show me the failures. Stop there."
- "Which tasks are not code? Leave them unticked and tell me who should do them."
- "List everything in the diff that isn't required by a task."

## Deliverable
The branch (tests first, then the fix) plus `work/openspec/os6-apply-notes.md`: the scenario-to-test table, the evidence
that tests failed and then passed, the tasks left open and why, and anything you rejected. Then `/coach os6`.

## What good looks like
- [ ] Every scenario in the delta maps to a named test, including scenarios that look "unchanged".
- [ ] Tests shown failing before the fix and passing after it; no test was weakened.
- [ ] Tasks ticked only when done; non-code tasks left open with an owner, or really done.
- [ ] No scope creep in the diff (or it's justified and recorded).
- [ ] You ran the app and the API yourself and checked the seed cases.
