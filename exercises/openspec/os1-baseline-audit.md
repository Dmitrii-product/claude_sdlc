# OS1 — Read the truth: audit a baseline against the code

**OpenSpec step:** `specs/` (before any change) · **Commands:** `openspec list --specs`, `openspec show`, `openspec validate --specs`
· **Skills:** `/openspec-explore` (optional) · **Time:** 45 min

## About this step
In OpenSpec, `specs/` is the contract every change is measured against. Every MODIFIED delta starts as a copy of a
requirement from it, and every reviewer assumes it's true. If the baseline is wrong, every change built on it is wrong in
the same way, and `validate` will never notice.

In a product that existed before its specs, the first specs are reconstructed from code, tickets, policy and memory.
Some lines are facts, some are guesses, and some describe what someone *wished* the system did. Your job is to know which
is which before you build on them.

## The situation
> **Sam (Backend):** Before you start proposing changes on top of `shift-assignment` and `worker-profile`, can you check
> they're actually true? They were put together in a hurry. Last quarter we built a feature against a wiki page that
> described what we *wished* the code did. And please don't fix my code while you're at it 🙂

## Inputs
- `openspec/specs/shift-assignment/spec.md`, `openspec/specs/worker-profile/spec.md` (and a quick look at the other three)
- `app/src/schedule.js`, `app/test/schedule.test.js`, `app/data/seed.json`, `app/src/server.js`
- `openspec/README.md` → "Practice baselines"

## Your task
1. Run `openspec list --specs` and `openspec show shift-assignment`. Read both specs yourself first, and note which
   requirements you'd bet on.
2. Ask Claude to audit **every requirement and every scenario** of the two specs against the code and the tests. For
   each one, record what the code does (file and line), which test covers the scenario (test name, or none), and a status:
   - ✅ **matches**: the code does what the spec says;
   - ⚠️ **drift**: the code does something else;
   - 🕳 **gap**: the spec is silent or ambiguous about a case that the code decides;
   - ❓ **unverifiable here**: there's no code for it in this slice, and the source is a ticket, a policy or a doc.
3. **Make Claude prove behavior by running code** (a test or a `node -e` one-liner), not by reading it. Check at least
   two of its claims yourself.
4. For each ⚠️ and 🕳, choose a route and write it down:
   - *the spec is wrong about today*: fix the baseline, and name the owner who confirms it;
   - *the code is wrong*: it's a bug, so it needs a change proposal, not a spec edit;
   - *ask the owner*: you can't tell from here.
5. Look at `schedule-editing`, `notifications` and `attendance`. What is the evidence level of each?
6. Don't edit `app/`. Edit `openspec/specs/` only for a fix you'd defend to the owner, in its own commit, with the reason
   in the commit message.

## Suggested way to work with Claude
- "Audit openspec/specs/shift-assignment against app/src/schedule.js and the tests. One row per scenario. For every claim
  about behavior, run it and show me the output."
- "Which scenarios have no test at all?"
- "Find inputs that the spec doesn't decide but the code does. Show what the code does with them."
- "Which requirements were written from a policy or a ticket rather than from code?"

## Deliverable
`work/openspec/os1-baseline-audit.md`: the audit table, the route for each finding, and up to 3 questions for owners
(with the owner's name). Any baseline edit goes in a separate commit. Then `/coach os1`.

## What good looks like
- [ ] Every requirement and scenario of the two specs has a status, with code or test evidence.
- [ ] Behavior claims were run, not only read (outputs pasted or referenced).
- [ ] The real contradiction between a spec and the code was found and routed to an owner, not silently "fixed".
- [ ] Gaps the spec doesn't decide are listed, with what the code does today.
- [ ] Scenario-to-test coverage checked; untested scenarios named.
- [ ] Requirements built from a policy or tickets are labelled as unverified, not presented as facts.
- [ ] No behavior change smuggled into `specs/`, and no code changes.
