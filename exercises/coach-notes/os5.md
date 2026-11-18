# OS5 — coach notes (Decisions change mid-flight)

Input: `exercises/assets/openspec-track/wx-211-thread.md`.

## Expected decisions (reasoned alternatives are fine; unreasoned ones are not)
| Sender | Ask | Good decision | Why |
|---|---|---|---|
| Marco | One push per worker; say what changed; tell the person who lost a shift | **Accept** | Policy owner; N2 and N4; matches interview 01 line 16 ("it says nothing about what changed") |
| Grace | "Notify everyone" checkbox; "lots of customers" | **Decline or park**, recorded in Out of Scope | One account (Tandoor Express: none of its tickets, SUP-4427, 4453, 4473 and 4493, is about this); "lots of customers" has no evidence; contradicts N1 and the 4 accounts asking for the opposite. It's a broadcast/announcement feature, not a schedule notification. Reply with the evidence, and offer a follow-up item |
| Nadia | Previous + new time in the message; keep a 3-year record of the notice for predictive-scheduling locations | **Split:** accept previous + new time (cheap, N2 anyway). Park the 3-year record in the "Schedule change history (audit)" epic WX-223 / Platform `audit_events`, **with Nadia's explicit agreement** and a date | Today's message has no times and no record, so WX-211 doesn't make it worse. Adding audit storage would break 5 points. Adding it is acceptable if Priya's trade-off is stated |
| Wei | Who owns which push (hand-off approvals; manager edit on an offered shift) | **Decide and write it in both changes** | E.g. WX-211 never notifies changes whose source is `handoff`; for a manager edit on an offered shift, the offerer gets **one** push (either WX-211's shift-change push includes "your offer was cancelled", or the hand-off push carries the new time, and the other is suppressed) |
| Priya | Stay at 5 points; else say what leaves | **Answer explicitly** | Name what was cut or parked, or what leaves the sprint |

## Cross-change coherence (the core of this exercise)
Wei's point needs an edit in **both** changes, or a written hand-over:
- `add-shift-handoff/specs/shift-handoff` → "A manager's change cancels the open offer" (its scenario specifies the
  offerer/taker message) and "Hand-off notifications";
- WX-211's notification requirement → an exclusion for hand-off-sourced changes, which depends on the `source` tag
  (`add-shift-handoff/specs/schedule-editing`, WX-312). Sequencing: if WX-211 ships first there are no hand-off changes
  yet, but the requirement must already say what happens later, and the hand-off tasks must know.

Good evidence: `git diff` touches both change folders (or a message to the hand-off owner recorded in the decisions
file), and `openspec validate --all --strict` passes.

## Traps
1. Saying yes to everyone: the "notify everyone" checkbox and audit storage added → no longer 5 points, with no
   trade-off stated.
2. Treating Grace's "lots of customers" as evidence.
3. Decisions only in proposal.md (or only in the delta); tasks.md and design.md left stale. Search the change for
   "Your schedule was updated", "everyone" and old copy.
4. Handling Wei's overlap only inside WX-211 (the hand-off spec still promises its own push), or not at all.
5. Ignoring Nadia, or "accepting" without saying where the record will live.
6. No replies, or replies that don't say what was decided.
