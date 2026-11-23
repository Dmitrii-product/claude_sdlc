# OS7 — Archive: make the truth true again

**OpenSpec step:** Archive · **Commands:** `/openspec-archive-change`, `openspec validate --all --strict`,
`/openspec-sync-specs` (to discuss) · **Time:** 40 min

## About this step
Archive merges a change's deltas into `openspec/specs/` and moves the change to `openspec/changes/archive/`. From then on,
the main specs are what every future change copies from.

Archive itself is mechanical. What it leaves behind is not: notes that only made sense inside the change, Purpose text
that is now false, other changes that still say "until X ships", a README that still lists X as active. The CLI checks
none of that.

## The situation
> **Sam (Backend):** WX-215 is merged and deployed 🎉 Can you archive the change, so the spec is right? Ana wants to start
> hand-off eligibility on top of it.

## Inputs
- Your branch from OS6
- `openspec/`, `openspec/README.md`, `openspec/changes/add-shift-handoff/`

## Your task
1. **Pre-flight:** run `openspec list`, `openspec show fix-overnight-shift-overlap --diff` and
   `openspec validate --all --strict`. Read what archive tells you before you confirm. Don't pass `-y` until you know
   what it would skip.
2. **Predict:** write down what `openspec/specs/shift-assignment/spec.md` will look like after archive. Then archive
   (`/openspec-archive-change`, or the CLI).
3. **After archive:** run `openspec validate --all --strict` and `git diff openspec/specs/`. Compare with your prediction.
4. Find everything that is now stale *outside* the merged requirement: the spec's own Purpose and notes,
   `openspec/README.md`, and other active changes that depended on this one.
5. Fix them. Behavior changes go through a change; Purpose and notes in main specs are edited by hand. Then ask yourself:
   what would you do differently *before* archiving next time?
6. **Reflect:** when would you use `/openspec-sync-specs` instead of archive? Think about the hand-off change, which ships
   in phases, behind a feature flag, with locations switched off by default.
7. Commit.

## Suggested way to work with Claude
- "Before archiving: what will the shift-assignment main spec look like afterwards? Show me the merged requirement."
- "After archive: grep the whole repo for fix-overnight-shift-overlap and WX-215. Which mentions are now stale?"
- "Which active changes say they depend on this one? Update them with /openspec-update-change."

## Deliverable
The archived change in `openspec/changes/archive/`, the updated main specs and README, and
`work/openspec/os7-archive-notes.md` (prediction vs result, what you fixed, your sync-vs-archive answer).
Then `/coach os7`.

## What good looks like
- [ ] Incomplete tasks found before archiving and handled on purpose (not skipped with `-y`).
- [ ] `validate --all --strict` passes after archive, and if it didn't at first, the cause was found and fixed at its root.
- [ ] The merged requirement reads as a behavior spec, with no change-history narration.
- [ ] Stale text outside the requirement fixed: the Purpose note, the README table, the dependent change.
- [ ] A reasoned answer on sync vs archive for a phased rollout behind a flag.
