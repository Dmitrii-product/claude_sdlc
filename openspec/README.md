# OpenSpec in this workspace

[OpenSpec](https://github.com/Fission-AI/OpenSpec) is installed as CLI 2.1.0 with the `spec-driven` schema. It holds **system behavior** as requirements (SHALL/MUST) and scenarios (GIVEN/WHEN/THEN). The product spec in `work/specs/` keeps the product side: why, metrics, rollout, legal questions and flagged concerns.

## Layout
| Path | What it is |
|---|---|
| `config.yaml` | Schema plus project context and rules for the `/openspec-*` skills |
| `specs/<capability>/spec.md` | How the system behaves **today** (the source of truth) |
| `changes/<change>/` | A proposed change: `proposal.md`, `design.md`, `tasks.md`, plus `specs/<capability>/spec.md` deltas (ADDED / MODIFIED / REMOVED Requirements) |
| `changes/archive/` | Changes merged into `specs/` after shipping (`openspec archive <change>`) |

## Practice baselines (mocked)
ShiftNest had no system specs, so the baselines in `specs/` were reconstructed for practice:

| Capability | Source | Owner |
|---|---|---|
| `shift-assignment` | The real code: `app/src/schedule.js`, `app/test/schedule.test.js` | Workforce (Sam) |
| `schedule-editing` | `CLAUDE.md`, `company/metrics.md` line 10 | Workforce (Jonas) |
| `notifications` | Support tickets on republish and reset emails | Workforce (Wei) |
| `worker-profile` | `app/data/seed.json`, policy P1 | Owner to be confirmed (Linear DMI-14) |
| `attendance` | `company/metrics.md` line 11, SUP-4423 | Another team, owner to be confirmed (DMI-14, DMI-15) |

Treat them as assumptions to confirm with each owner, not as facts.

## Changes
| Change | What | Linear |
|---|---|---|
| `fix-overnight-shift-overlap` | Overlap check covers shifts that cross midnight (MODIFIED `shift-assignment`) | DMI-6 (WX-215) |
| `add-shift-handoff` | "Give away a shift": 2 new capabilities and 4 modified ones | Project P-DMI-1 (DMI-19 … DMI-33) |

IDs from hand-off spec v0.5 (UC, BR, AC, NFR) are kept in brackets in the requirements and in the scenario names. The full mapping is in `work/specs/hand-off-a-shift-spec.md`, sections 4–8 and 14.

## Commands
```bash
export OPENSPEC_TELEMETRY=0
openspec list                       # changes and task progress
openspec list --specs               # current specs
openspec validate --all --strict    # check every spec and change
openspec show add-shift-handoff     # read a change
openspec archive add-shift-handoff  # after GA: merge the deltas into specs/
```

In Claude Code: `/openspec-propose`, `/openspec-explore`, `/openspec-apply-change`, `/openspec-update-change`, `/openspec-sync-specs`, `/openspec-archive-change`.

OpenSpec collects anonymous usage stats by default. Opt out with `OPENSPEC_TELEMETRY=0`, or with `openspec config set telemetry.enabled false`.
