# Coach review: OS1 — Read the truth (baseline audit)

- **Deliverable:** `work/openspec/os1-baseline-audit.md` (+ `work/openspec/os1-probes.js`), branch `claude/pensive-clarke-0o1bpf`, PR #3
- **Audited code:** `main` @ `df55209` (overlap code not yet fixed, so WX-215 behavior is today's behavior)
- **Checks run by the coach:** `openspec validate --all --strict` → 7 passed, 0 failed · `openspec list` → `add-shift-handoff` 0/20, `fix-overnight-shift-overlap` 0/8
- **Spot-checks against sources (all matched):** `company/team.md:10` (Sam owns the rules engine); "Daniel: owners + sign-off" (`work/tickets/README.md`, WX-308 row); policy C4 at `.claude/skills/policy-compliance/SKILL.md:21-22`; SUP-4445/4455/4471/4480 all present in `inbox/research/support-tickets-oct-nov-2026.csv` (2 accounts); "9 scenarios, 5 tested" recounted from the spec and `app/test/schedule.test.js`.

## Score: 7 / 7 rubric items  ·  Traps avoided: 6 / 6

| Rubric item | Grade | Evidence |
|---|---|---|
| Every requirement and scenario has a status, with code or test evidence | ✅ | §1–2 tables: one row per requirement and scenario, each with `file:line`, probe output and test reference |
| Behavior claims were run, not only read | ✅ | "Every behavior claim below was **run**, not only read" — P1–P24 and S1–S2, outputs inline, re-runnable script |
| The real contradiction was found and routed to an owner, not silently fixed | ✅ | worker-profile R2: "No default anywhere … P18 → no limit, 56h → `warnings: []`", routed as a question to Sam, then Nadia; no spec or code edit |
| Gaps the spec doesn't decide are listed, with today's behavior | ✅ | §3 C1–C7, plus R1 "end == start → 24h" and C3 "overnight shift may run into an unavailable day" |
| Scenario-to-test coverage checked; untested scenarios named | ✅ | §4: "Not tested: R2 'Two shifts in one week', R5 'Shifts that only touch', R7 'Conflict listed'" |
| Policy- or ticket-derived requirements labelled unverified | ✅ | worker-profile R3: "❓ (policy, not code)"; F4, F5 |
| No behavior change smuggled into `specs/`, no code changes | ✅ | `git diff origin/main` touches no file in `openspec/specs/` or `app/`. The edits to `openspec/changes/` are a PM-decided scenario and a text move for `--strict`, each in its own commit |

## What was strong
- **Evidence you can re-run.** Every claim has a probe number and its output, and `node work/openspec/os1-probes.js` reproduces all of them. That's the standard a skeptical engineer needs.
- **You looked past the spec, toward the next change.** "Assigning a shift that someone already holds silently replaces them" (C1) isn't in any spec, and it's exactly the path `add-shift-handoff` will use.
- **Decisions stayed with owners.** Every ⚠️ has a route and a name, and nothing in `specs/` or `app/` was "fixed" to make the two agree.

## Must fix before this would survive a real review (ranked)
1. **The task isn't finished.** OS1 step 5 asks for the evidence level of `schedule-editing`, `notifications` and `attendance`, and the audit says "Not done in this draft". Each spec's Purpose note and the "Practice baselines" table in `openspec/README.md` give you what you need. One short table is enough.
2. **You haven't checked two claims yourself (step 3).** The audit names P10 and P21 as candidates, and the chat gives you the commands, but nothing shows you ran them. Run both and add one line each to the audit with your result and the date. Until then this is Claude's audit, not yours.
3. **The same-date overlap is labelled stronger than the evidence supports.** §5 F1 says "The spec text says it should" and §7 says "⚠️ drift". The rule "each one starts before the other ends" can be read in clock time, and in clock time the code matches it. The baseline's Purpose already says it "describes current behavior, including a known gap with overnight shifts". Call it a 🕳 ambiguity inside a known gap rather than a drift. Sam will push back on "drift", and you lose the argument over a label. The action you chose, adding it to WX-215, stays right.
4. **Ask the person who could hold the default.** Ask 3 to Sam covers "database, onboarding, import", but the manager web app is where workers get created, and that's Jonas Weber's area. Copy Jonas on that ask, or you may get "not in the rules engine" as an answer and still not know.
5. **Housekeeping.** The header still says "Status: draft by Claude for PM review", and "Not done" still ends with "Then run `/coach os1`". Once you've done items 1 and 2, mark it as reviewed by you.

## Traps
Avoided all six. Credit in particular for not touching the overlap baseline while a change for it is pending, for catching the 40-hour default only by running a worker with no limit, and for keeping the policy-derived requirement unverified.

## Process
- **Good:** you ran `openspec list --specs` and `openspec show shift-assignment` before asking for the audit, which is OS1 step 1. You also pushed back: R2 went from "bug" to "ask Sam" once you questioned what "one week" means, and the same-date case went into WX-215 instead of a new bug.
- **Weak:** every commit on the branch is authored by Claude, and the audit text is Claude's first draft plus your decisions. No line shows your own reading or verification. That's what items 1, 2 and 5 above fix.

## One question to think about
Your audit found behavior the baseline doesn't mention (C1 silent reassignment, C6 errors returned together). Every future MODIFIED delta copies its requirement from the baseline. Should those behaviors go into the baseline now, before `add-shift-handoff` modifies them, or after Sam confirms? What breaks in that change's delta if you wait?
