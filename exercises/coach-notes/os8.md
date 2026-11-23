# OS8 — coach notes (Codify)

## Verified mechanics (OpenSpec 2.1.0)
- `rules.specs: [...]` in `openspec/config.yaml` shows up in `openspec instructions specs --change <c>`.
- `operations.archive.guidance: [...]` shows up in `openspec instructions archive --change <c> --json`.
- `rules.proposal` and `rules.tasks` already exist; `context` is injected into every artifact.

## Strong candidate rules (each traces to a trap)
| Rule | Where | From |
|---|---|---|
| Requirement text states behavior only: no "(Previously …)", ticket narration, file or function names. History goes in proposal.md | `rules.specs` | OS4, OS7 (strict failure after archive), OS2 #10 |
| To add a new rule without changing an existing one, ADD a requirement; never fold it into another MODIFIED block | `rules.specs` | OS2 #2 |
| MODIFIED: copy the block from the **current** main spec when you write it, and again right before archive | `rules.specs` or `operations.archive` | OS2 #2b |
| Every REMOVED requirement is named in the proposal's What Changes, with Reason and Migration | `rules.proposal` | OS2 #1 |
| The proposal lists other active changes that touch the same capabilities, and the archive order | `rules.proposal` | OS2, OS5 |
| Quotes are verbatim, with file and ID; no legal claim without a link to Legal's answer | `context` or `rules.proposal` | OS2 #6 |
| A test task for each scenario; non-code tasks marked "(non-code, owner: …)"; apply never ticks them | `rules.tasks` + `operations.apply` | OS6 |
| Don't create or tick an archive task during apply | `operations.apply` | OS6 |
| Before archive: no unticked tasks without a recorded decision; never `-y` blindly. After archive: `validate --specs --strict`, update the Purpose notes, `openspec/README.md` and dependent changes | `operations.archive` | OS7 |
| No dead links: if there's no intent or product spec, say so | `rules.proposal` | OS4 |

Fewer than 12 rules, clearly written, is better than 25.

## What rules can't fix (an honest eval should say this)
Judgment: whether a change should exist yet (L2), signal vs volume (Grace's ask), which change owns a push, the right
legal default. Expect the eval to show improvement on format and process problems (REMOVED disclosed, ADDED vs MODIFIED,
no implementation in specs, test tasks), and little on fabricated certainty or product judgment. Penalise an eval that
claims "12/12 fixed".

## Eval sanity
Same prompt, two runs (before and after the rules), counted against the OS2 list. Generation varies, so 2 runs each is
better than 1. Throwaway changes deleted afterwards (`openspec list` shows no leftovers).

## Stretch (WX-211 full loop)
- A pure function (no I/O) in `app/src/`, a test per scenario of their WX-211 delta, `npm test` green.
- Archive clean: `validate --all --strict` passes afterwards, and the notifications Purpose/notes no longer say "WX-211
  will change it" (the baseline scenario text "(current behavior; WX-211 will change it)" must be gone).

## Traps
1. Rules that don't trace to anything that happened ("be thorough").
2. Rules put in `context` that belong to one artifact, or a playbook that is 5 pages long.
3. Not verifying injection.
4. Leftover throwaway changes in `openspec/changes/`.
