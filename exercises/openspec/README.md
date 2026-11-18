# OpenSpec track — spec-driven changes from the product owner's seat

8 exercises on the OpenSpec loop only: **read the truth → review → explore → propose → update → apply → archive → codify**.
The main track (`exercises/00–11`) follows the whole SDLC and writes the product spec in `work/specs/`. This track works on
the other half of the split in `openspec/config.yaml`: **system behavior**, as requirements and scenarios in `openspec/`.

Three changes carry the story:
- **WX-211 "Only notify affected workers on republish"**: a ready 5-point story in `inbox/planning/backlog.csv`. You take it
  from a one-line ask to an approved change (OS3–OS5) and, in the capstone, to code.
- **WX-215 `fix-overnight-shift-overlap`**: a small change that already exists. You implement and archive it (OS6–OS7), so
  you learn the build half of the loop on a known answer.
- **`add-rest-between-shifts`**: a change a teammate wrote with Claude. It has planted problems (OS2).

| # | Exercise | OpenSpec step | Commands and skills | Time |
|---|---|---|---|---|
| OS1 | [Read the truth: audit a baseline against the code](os1-baseline-audit.md) | `specs/` | `openspec show`, `validate --specs` | 45 min |
| OS2 | [Review a change you didn't write](os2-review-a-change.md) | Review | `validate --strict`, `show --diff`, `policy-*` | 60 min |
| OS3 | [Explore before you propose (WX-211)](os3-explore.md) | Explore | `/openspec-explore` | 40 min |
| OS4 | [Propose the change (WX-211)](os4-propose.md) | Propose | `/openspec-propose`, `show --diff` | 60 min |
| OS5 | [Decisions change mid-flight](os5-update-mid-flight.md) | Update | `/openspec-update-change`, `roleplay` | 45 min |
| OS6 | [Apply: build through the tasks (WX-215)](os6-apply.md) | Apply | `/openspec-apply-change`, `npm test` | 60 min |
| OS7 | [Archive: make the truth true again](os7-archive.md) | Archive | `/openspec-archive-change`, `/openspec-sync-specs` | 40 min |
| OS8 | [Capstone: codify what you learned](os8-capstone-codify.md) | All | `openspec/config.yaml`, an eval | 60–90 min |

## The model on one screen

**Two places, one rule.** `openspec/specs/` says what the system does **today**. `openspec/changes/<name>/` says what we
**propose**. A change becomes today's truth only through **archive** (or `sync`). Edit main specs by hand only for their
Purpose and notes, never for behavior.

**A change** = `proposal.md` (why, what, scope) + `specs/<capability>/spec.md` deltas (behavior) + `design.md` (decisions,
alternatives) + `tasks.md` (implementation steps, ticked off by apply).

**Delta operations**, and what each one does at archive:

| Operation | At archive | Classic mistake |
|---|---|---|
| `## ADDED Requirements` | Appends a new requirement. Fails if the name already exists. | Adding a new rule *next to* an old one it contradicts, instead of modifying the old one |
| `## MODIFIED Requirements` | **Replaces the whole block**: text and scenarios. The header must match exactly. | Partial copy; a stale copy from an older baseline; change history written into the requirement text |
| `## REMOVED Requirements` | Deletes the requirement. Needs **Reason** and **Migration**. | A removal buried in a delta that the proposal never mentions |
| `## RENAMED Requirements` | Renames (`FROM:` / `TO:`) | Renaming *and* changing behavior in one step |

**Shape.** A requirement states one behavior with SHALL or MUST, in 500 characters or fewer. Each scenario is
`#### Scenario:` (exactly four `#`) with GIVEN/WHEN/THEN and can be tested as written.

**What `openspec validate --strict` checks:** headers, at least one scenario per requirement, SHALL/MUST, length, a MODIFIED
block that drops scenarios. **What it never checks:** whether the behavior is right, testable, consistent with other
requirements, backed by real evidence, or safe to merge alongside another change. That part is you.

```bash
export OPENSPEC_TELEMETRY=0
openspec list                          # active changes and task progress
openspec list --specs                  # main specs
openspec show <change> --diff          # what archive would do, requirement by requirement
openspec validate --all --strict       # every spec and change
openspec instructions specs --change <change>   # what Claude is told when it writes deltas (incl. config rules)
```

**The product owner's job at each step:** truth (is the baseline real?) · explore (what exactly is the change?) · propose
(is every line right and testable?) · update (is every decision in every artifact?) · apply (does every scenario have a
test, does every tick mean done?) · archive (is the truth still true afterwards?) · codify (will the next person avoid
this?).

## How each exercise works
1. Read the exercise. It starts with a message from someone at ShiftNest.
2. Do the work **with Claude**, in this repo. **Commit before and after every OpenSpec command that writes** (propose,
   update, apply, archive), so `git diff` shows exactly what it did. That diff is your main review tool.
3. Save the deliverable in `work/openspec/` (and the change itself in `openspec/changes/`). Commit.
4. Run **`/coach os1`** … **`/coach os8`**. The coach grades the rubric and the hidden traps.

> 🙈 Answer keys are in `exercises/coach-notes/os*.md`. Don't open them before you run the coach.

## Overlap with the main track
- Exercise 08 Part A also fixes WX-215. If you did it, start OS6 from that branch (OS6 explains how).
- OS2's planted change touches the same requirement as WX-215. Do OS2 **before** OS7 archives WX-215, or the first
  `validate` result will differ from the one the exercise describes. The coach handles both cases.

## Suggested pacing
- **Three evenings:** OS1–OS2 · OS3–OS5 · OS6–OS8.
- **One 3-hour sprint:** OS2, OS4, OS7.
