# Design: Enforce minimum rest between shifts

## Context
Managers assign shifts in the manager web app. Every assignment runs the checks in `app/src/schedule.js`.

## Decisions

### D1. Block, don't warn
Blocking is simpler to build, and safer for customers than a warning that managers can ignore.

### D2. One value for every location
10 hours everywhere. Legal confirmed (L2) that it is safe for all customers, and a per-location setting would need work in the manager web app.

### D3. Reuse the overlap check
Add a 10-hour buffer to `shiftsOverlap()`, so assignment, the conflict report and everything else that calls it get the rule for free.

## Rollout
Ship to all accounts in the next release. Success metric: clopenings per location down 50% within 4 weeks.
