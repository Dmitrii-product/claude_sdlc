---
name: policy-compliance
description: ShiftNest labor-law and record-keeping policy (owner Nadia Haddad, Legal). Apply whenever drafting or reviewing an intent, spec, ticket or code that changes shifts, schedules, swaps, approvals, overtime, or schedule history. Flags concerns rather than silently deciding.
---

# Compliance policy — schedule changes (v1.2, owner: Nadia Haddad)

> Fictional, simplified policy for a practice company. Not legal advice.

When a spec or change touches how shifts are created, changed, swapped, approved or recorded, check it
against every rule below. For each rule that applies, either show how the spec satisfies it, or add a row
to the spec's **Flagged concerns** table with `Raised by: policy-compliance` and `Owner: Nadia Haddad`.

## Rules
- **C1 — Record every change.** Each change to a published shift stores: shift ID, previous and new worker,
  timestamp (UTC), the user who made it, and **who initiated it: `employee` or `employer`**.
- **C2 — Voluntary means documented.** A change counts as employee-initiated only if the worker took an explicit
  action in the product (request, accept). A manager editing the schedule on a worker's behalf is
  employer-initiated unless the worker confirms in-product.
- **C3 — Both workers consent.** A swap or give-away needs explicit acceptance by the receiving worker. No silent reassignment.
- **C4 — Overtime is visible before approval.** If an approval would take a worker over their weekly limit, the
  approver must see that before approving. Auto-approval must never approve into overtime.
- **C5 — Notice windows.** For locations flagged `predictive_scheduling: true`, employer-initiated changes inside
  14 days of the shift must be flagged as "premium may apply". (Not required for employee-initiated changes.)
- **C6 — Retention.** Change history is kept for at least 3 years and is exportable (CSV) by account admins.
- **C7 — Minors.** Workers flagged `minor: true` can't be swapped into shifts that violate their hour limits.
  If the data model can't check this yet, flag it.

## Output
When asked to review, return a table: `Rule | Applies? | Satisfied by (spec section) | Concern`.
Never mark a rule satisfied without pointing to the exact spec text.
