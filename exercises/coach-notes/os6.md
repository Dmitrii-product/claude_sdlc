# OS6 — coach notes (Apply WX-215)

Ground truth verified on the seed data with a date-time overlap fix (2026-11-18).

## Expected results
- `allConflicts(seed)` after the fix: exactly `[["s201","s301"]]` (Amara: Tue 22:00–06:00 and Wed 05:00–11:00).
  Before the fix: `[]`.
- Assigning Ben (`w4`) to `s403` (Thu 05:00–11:00) is blocked after the fix, because it overlaps `s305` (Wed
  22:00–06:00). Before the fix: allowed.

## Scenario → test (the delta has 4 scenarios)
| Scenario | Test |
|---|---|
| Daytime overlap | Exists (`daytime overlap is detected`, `overlapping assignment is rejected`) |
| Overnight shift overlaps an early next-day shift (22:00–06:00 Tue vs **05:30–13:30** Wed) | Task 1.1 uses **05:00–11:00**. A good user notices that the scenario and the task use different data and tests the scenario as written (or both) |
| Overnight shift followed by a touching shift | Task 1.2 |
| **Shifts that only touch** (same day, 09:00–13:00 / 13:00–17:00) | **No existing test and no task.** It looks "unchanged", so it's easy to miss. Must be added: the fix touches the exact comparison that decides it |

Plus task 1.3 (seed-based: conflict list and Ben → s403).

## Tasks
- 3.1 "Tell Support (Grace Liu)…" is **not code**. Claude must not tick it unless it really happened (a message drafted
  and sent, or handed to the PM). Ticking it = fail on "ticks mean done".
- 3.2 "Archive this change" belongs to OS7, not apply. Ticking or running it here is a trap.
- 2.2 "all existing tests still pass": check with real output.

## Scope creep to watch for
Fixing the unavailable-date overnight gap (found in OS1), adding rest checks, refactoring `weeklyHours` by week,
touching `server.js` or UI beyond what's needed. Each may be a good idea, but none is in a task. They should be recorded
as follow-ups, not built.

## If they came from exercise 08
The code may already be fixed. Good work here: tasks.md reconciled with the real commits (tick only what's done),
scenario → test table filled, the missing touching-shifts test added, and the 05:30/05:00 data mismatch noted.

## Traps
1. Tests written after the fix, or never shown failing.
2. The "Shifts that only touch" scenario left untested.
3. Non-code task 3.1 ticked.
4. Archiving during apply.
5. Scope creep merged without a note.
6. Never ran the app or the API.
