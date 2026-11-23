# Tasks: Fix overlap checks for overnight shifts

## 1. Tests first
- [ ] 1.1 Add a failing test: 22:00–06:00 on day 1 overlaps 05:00–11:00 on day 2
- [ ] 1.2 Add a failing test: 22:00–06:00 on day 1 doesn't overlap 06:00–14:00 on day 2 (touching times)
- [ ] 1.3 Add a failing test: with `app/data/seed.json`, `allConflicts` lists s201 + s301, and assigning Ben to s403 is blocked
- [ ] 1.4 Add a failing test: 22:00–06:00 on day 1 overlaps 18:00–23:00 on the same day 1 (assignment blocked, `allConflicts` lists the pair)

## 2. Fix
- [ ] 2.1 Compare shifts on absolute start and end times, adding a day to the end of overnight shifts, in `app/src/schedule.js`
- [ ] 2.2 Run `cd app && npm test`; all existing tests still pass

## 3. Release
- [ ] 3.1 Tell Support (Grace Liu) that new conflict warnings may appear for existing double bookings
- [ ] 3.2 Archive this change, so the `shift-assignment` spec gets the modified requirement
