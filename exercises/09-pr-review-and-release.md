# 09 — PR review, approval gates and release

**Stage:** Deploy · **Plays:** AI in the PR review loop · Hooks as approval gates · CI/CD integration and deployment · **Time:** 60–90 min

## About this play
Review is layered: CI runs the tests, an AI reviewer checks the diff for bugs **and against the spec and plan**,
and humans focus on what matters most (product behavior, risk, compliance). Gates (hooks, branch protection, required
checks) enforce the rules as Claude acts — not after the fact.

## The situation
> **Sam:** PR's up for the give-away slice (and the overnight fix). I've looked at the code. Can you do the product review?
> Owen also needs release notes for the beta, and Daniel wants a launch update for leadership.

## Your task
1. **Open a PR** from your exercise 07 (and/or 08) branch to `main` on GitHub. Ask Claude to write the description:
   linked ticket, spec R-IDs, plan, how to test. Watch the CI check run.
2. **Layered review:**
   - Run `/code-review` on the branch (bugs and code quality).
   - Ask Claude for a **spec conformance review**: "Check the diff against `work/specs/...` and `work/plans/...`.
     For each acceptance criterion: implemented? tested? anything in the diff that's not in the spec?"
   - Do your own **product review**: run it, try the unhappy paths, read the user-facing strings.
   - Leave your comments on the PR (ask Claude to post them as review comments — confirm before it posts).
3. **Gate design:** read `.claude/settings.json` and `.claude/hooks/`. Write down one more gate you'd want before production
   (e.g. "block `git push` to main", "require a passing spec-conformance review", "require the policy-compliance table to be complete").
   Stretch: ask Claude to implement it as a hook and test it.
4. **Release comms:**
   - `/release-notes` for the beta (customer note, help-center draft, support + sales enablement).
   - `/stakeholder-update` — one exec version (Daniel/Hannah) and one for CS/Support (Aisha/Grace).
5. Decide: merge, or request changes? Write down why.

## Deliverables
- The PR link + your review comments
- `work/reviews/09-pr-review.md` (layered review summary + merge decision + the gate you designed)
- `work/updates/shift-swap-release.md` and `work/updates/shift-swap-stakeholder-update.md`
- Then `/coach 09`.

## What good looks like
- [ ] PR description links ticket, spec IDs and plan; CI green.
- [ ] Spec conformance checked criterion by criterion — not "tests pass, LGTM".
- [ ] At least one product-level issue found by hands-on testing.
- [ ] Release notes describe only what the diff does, with limitations stated.
- [ ] Exec update fits on a phone screen and has a clear ask or "no action needed".
- [ ] A concrete approval gate proposed with what it prevents.
