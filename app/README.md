# ShiftNest mini

A deliberately tiny slice of the fictional ShiftNest codebase, so you can practice the **Build → Test → Deploy**
part of the SDLC as a PM: hand a ticket to Claude Code, review its plan, review the PR, check it against the spec.

```bash
cd app
npm test        # runs the rules tests (Node's built-in test runner, no install needed)
npm start       # http://localhost:3000 — weekly schedule for one Daybreak Coffee store
```

## What's here
| File | What it does |
|---|---|
| `src/schedule.js` | Business rules: hours, overlaps, role/availability checks, overtime warnings. |
| `src/server.js` | Tiny HTTP server: `GET /api/schedule`, `POST /api/shifts/:id/assign`. In-memory state. |
| `public/index.html` | The manager's weekly grid. Pick a worker for an open shift to assign it. |
| `data/seed.json` | One store, 6 workers, the week of Nov 23, 2026. |
| `test/schedule.test.js` | Tests for the rules. |

## What's *not* here (yet)
- Shift swaps / give-aways, open-shift claiming by workers, approvals, notifications, audit history.
  These are what you'll spec and have Claude build in the exercises.

## Known issues
Check `inbox/research/support-tickets-oct-nov-2026.csv` — customers have reported things engineering hasn't looked at yet.
