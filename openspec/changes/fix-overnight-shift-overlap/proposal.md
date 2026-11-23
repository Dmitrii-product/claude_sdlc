# Change: Fix overlap checks for overnight shifts

- **Ticket:** WX-215 · Linear [DMI-6](https://linear.app/happyfannybear/issue/DMI-6/wx-215-overnight-shifts-not-flagged-as-overlapping) · **Owner:** Sam Okoro
- **Blocks:** `add-shift-handoff`, because hand-off eligibility uses the same overlap check.

## Why
Workers on overnight shifts get double-booked. The overlap check only compares shifts that start on the same date, so a 22:00–06:00 shift isn't checked against a shift starting at 05:00 or 05:30 the next morning:
- "Scheduled a baker 22:00-06:00 Tue and the 05:30 opening Wed. ShiftNest didn't warn about the overlap." (SUP-4445, Daybreak Coffee)
- "Our baker worked 22:00-06:00 then was also on 05:00-11:00." (SUP-4480, Rise & Grind Bakery)
- The same problem is reported in SUP-4455 and SUP-4471.

It reproduces with `app/data/seed.json`:
- Amara's s201 (Tue 22:00–06:00) and s301 (Wed 05:00–11:00) overlap but aren't flagged.
- Ben, who holds s305 (Wed 22:00–06:00), can be assigned open shift s403 (Thu 05:00–11:00).

The same check also misses overlaps **on the same date**, because it reads an overnight shift's end (06:00) as that same morning: a worker holding Mon 22:00–06:00 can also be assigned Mon 18:00–23:00, and the conflict report stays empty. No customer has reported this case yet. Found in the OS1 baseline audit (`work/openspec/os1-baseline-audit.md`, section 7) and added to WX-215 on 2026-11-23.

## What Changes
- The overlap check compares real start and end times, so a shift that runs past midnight overlaps a next-day shift that starts before it ends, and a same-date shift that starts before midnight.
- Shifts that only touch (one ends when the next starts) still don't overlap.
- The schedule conflict report uses the same check, so existing double bookings show up.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `shift-assignment`: the "Overlapping shifts" requirement now covers shifts that cross midnight. Previously there was no rule for shifts that cross midnight, and the implementation compared shifts on the same date only, so overnight double bookings were missed (WX-215).

## Impact
- **Code:** `app/src/schedule.js` (`shiftsOverlap`, used by `findConflicts`, `validateAssignment` and `allConflicts`), plus new tests in `app/test/schedule.test.js`.
- **Users:** managers may see new conflict warnings for double bookings that already exist. Support should know before release (SUP-4445, SUP-4455, SUP-4471, SUP-4480).
