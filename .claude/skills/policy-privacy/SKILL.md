---
name: policy-privacy
description: ShiftNest worker personal-data policy (owner Kenji Mori, Security & Privacy). Apply whenever a spec, ticket or code shows one worker's information to another worker, adds new data fields, new notifications, exports, or analytics events.
---

# Privacy policy — worker data (v2.0, owner: Kenji Mori)

> Fictional, simplified policy for a practice company.

For every rule that applies, show how the spec complies or add a **Flagged concerns** row
(`Raised by: policy-privacy`, `Owner: Kenji Mori`).

## Rules
- **P1 — Coworker visibility is minimal.** Workers may see coworkers' **first name + last initial**, role, and
  shifts at the same location. Never phone numbers, emails, wage rates, hours totals, or availability reasons.
- **P2 — No reasons required.** A worker giving away a shift must never be *required* to give a reason.
  An optional free-text reason is visible to managers only.
- **P3 — Notifications don't leak.** Lock-screen notifications show no other worker's full name and no reasons.
- **P4 — Analytics events carry IDs, not names.** No free text, names or phone numbers in event properties.
- **P5 — Exports are admin-only** and logged (who exported what, when).
- **P6 — New data fields** need a stated purpose and retention period in the spec.

## Output
When asked to review, return: `Rule | Applies? | How the spec complies | Concern`.
