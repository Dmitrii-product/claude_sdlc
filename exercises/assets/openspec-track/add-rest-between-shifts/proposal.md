# Change: Enforce minimum rest between shifts

- **Ticket:** WX-226 · **Drafted by:** Jonas Weber with Claude, 2026-11-17 · **Reviewer:** PM (Workforce)
- **Requested by:** Northline Fitness (3 Seattle clubs)

## Why
"Clopenings", a closing shift followed by an opening shift the next morning, expose our customers to fines and premium pay. Seattle, Oregon, Chicago, NYC and Philadelphia all set a minimum rest period between shifts, and Legal confirmed in L2 that a 10-hour minimum is safe to apply to every customer.

Customers are asking for it:
- "We got fined because our managers keep scheduling clopenings. Can ShiftNest stop them?" (SUP-4430, Casa Verde)
- Northline Fitness, with 11 locations and in talks about the Business tier, needs it for its Seattle clubs (interview 02).

Blocking clopenings when a shift is assigned protects every account at once, with no setup for managers.

## What Changes
- A manager can no longer assign a shift that starts less than 10 hours after the end of the worker's previous shift.
- Rest violations show up in the schedule's conflict list, next to overlaps.
- Workers at the location are told when a rest violation is found, so a coworker can offer to cover.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `shift-assignment`: the overlap rule also enforces the 10-hour rest period.
- `notifications`: a new rest-violation alert.

## Impact
- **Code:** `app/src/schedule.js`.
- **Users:** managers will occasionally see a new error when they build a schedule.
