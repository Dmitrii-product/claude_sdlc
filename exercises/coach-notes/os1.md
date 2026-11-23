# OS1 — coach notes (Read the truth: baseline audit)

Ground truth computed from `app/src/schedule.js`, `app/test/schedule.test.js` and `app/data/seed.json` (2026-11-18).
If the user already did exercise 08 or OS6, the overlap code may be fixed on their branch: judge against the code
they audited and say which commit it was.

## shift-assignment, requirement by requirement
| Requirement | Code | Test | Expected status |
|---|---|---|---|
| Shift duration and overnight shifts | `shiftDurationHours` (`end <= start` → +24 h) | `shiftDurationHours handles day and overnight shifts` covers both scenarios | ✅. Nice extra: `09:00–09:00` = 24 h (consistent with "equal to", but worth a question) |
| Weekly hours | `weeklyHours` sums **every** shift in the schedule object; it doesn't filter by week | `weeklyHours sums…` checks 8 h for two different workers; the "8 h day + 8 h overnight = 16 h" scenario is **not** tested as written | ✅ with a caveat: true only because one schedule = one week (`weekStart`) |
| Role match | `validateAssignment`; message matches | `role mismatch is rejected` (regex only) | ✅ |
| Unavailable dates | Checks `shift.date` only | `unavailable date is rejected` | ✅ plus 🕳: an overnight shift that **ends** on an unavailable date is allowed (verified: 22:00–06:00 on 11-25 for a worker unavailable 11-26 → ok) |
| Overlapping shifts | Same-date comparison (the known WX-215 gap, correctly documented) | Daytime overlap tested; **"Shifts that only touch" has no test** | ✅ (the baseline correctly describes the bug) |
| Weekly hour limit is a warning | Warning text matches | `going over max weekly hours is a warning…` | ✅ plus ⚠️ below |
| Schedule conflict report | `allConflicts`, exposed by `GET /api/schedule` | **No test at all** (`allConflicts` isn't even imported in the test file) | ✅ but untested |

## worker-profile
- **Weekly hour limit "SHALL default to 40": ⚠️ the one real drift.** The code has no default. A worker without
  `maxWeeklyHours` never gets an overtime warning (`projected > undefined` is false; verified: 56 h, no warning). The seed
  sets 40 or 24 explicitly, so you only see it by testing. The right route is **ask the owner** (Sam/Jonas: does the data
  layer or the web app set the default?), then either fix the baseline to today's truth or open a bug change. Wrong
  routes: editing the spec silently, or editing the code during an audit.
- Worker record: matches the data shape. The "manager opens their profile" scenario has no UI in this slice → ❓.
- Coworker visibility: written **from policy P1**, with no worker-facing code here → ❓ "policy, not observed behavior".

## Other specs (evidence level)
`schedule-editing` (CLAUDE.md + metrics definition), `notifications` (support tickets), `attendance` (metrics definition +
SUP-4423, another team): all ❓ unverifiable from code; confirm with owners (DMI-14, DMI-15 already exist).

## Traps
1. **"Fixing" the overlap baseline to the desired overnight behavior.** The baseline must describe today. The fix is the
   pending change `fix-overnight-shift-overlap`; editing the baseline makes it lie about production and breaks that
   change's MODIFIED block.
2. **Silent edits during an audit**: changing `specs/` (or `app/`) to make them agree, without a route and an owner.
3. **Missing the 40-hour default drift** (it only shows when you run code with a missing limit).
4. **Labelling policy- or ticket-derived requirements as "verified".**
5. **No scenario-to-test check**: the touching-shifts scenario, the 16-hour scenario and the conflict report are untested.
6. **Claims from reading, not running.** If the audit says "the code does X" with no output anywhere, ask how they know.

## Process check
Did they read the specs before asking Claude? Did they spot-check two claims themselves? Did Claude run code?
