# OS4 — coach notes (Propose WX-211)

There's no single right change. Judge it against the user's own OS3 decisions and the checks below. Run
`openspec validate <change> --strict` and `openspec show <change> --diff` yourself.

## Checks
- **Operation:** MODIFIED "Schedule published notification" with the exact header and the full block, keeping (and
  updating) the "Republish after one change" scenario; or REMOVED + ADDED with a reason. Fail: an ADDED requirement next
  to the old one (validate passes; the main spec contradicts itself after archive).
- **Scenarios:** testable, with concrete data (who, which shift, which message), covering OS3's edge cases: reassignment
  (both workers), deleted shift, several changes → one push, no net change → nobody, open shift → nobody, first publish.
  One behavior per requirement; split into extra ADDED requirements if needed (for example "Notification content").
- **Requirement text ≤ 500 characters, behavior only.** The repo's existing changes write "(Previously: …)" notes in
  requirement bodies (`fix-overnight-shift-overlap`, `add-shift-handoff/specs/schedule-editing`). Claude will copy that
  pattern. At archive, the note becomes part of the main spec. For `shift-assignment` this was verified to push the
  requirement over 500 characters, so `validate --specs --strict` fails after archive. Credit users who keep history in
  the proposal and say why. Also: no `app/src/...` or function names in the spec.
- **Proposal:**
  - verbatim evidence with the correct IDs (see os3 notes);
  - Out of Scope (a config rule): Android delivery (WX-210), open shifts, "notify everyone", SMS/email to workers,
    notification settings;
  - links that exist. There is **no intent and no product spec** for WX-211, while the config rule says to link them.
    Good: say so explicitly and link the backlog row and tickets (a 5-point story doesn't need a PRD), or adjust the
    rule. Fail: a link to a file that doesn't exist.
- **Tasks:** the config rule says to map each task group to a ticket in `work/tickets/` and a Linear issue. Neither exists
  for WX-211. Fail: an invented `DMI-xx`. Good: create `work/tickets/WX-211-…md`, and say a Linear issue needs approval
  (working agreement 5), or mark it "not created yet". Expect a test per scenario and a non-code task: tell Support
  (Grace needs 1 week of notice, `team.md`).
- **Policies:** N1, N2 (under 90 characters, day and local time), N4 (batching), P3 (lock screen).
- **Size:** about 5 points. A diff engine, a message builder and tests is plausible. Notification settings, email or an
  audit record is creep.

## Traps
1. ADDED next to the old requirement.
2. "(Previously …)" or ticket narration in the requirement body; function names in the spec.
3. Dead or invented links and IDs (product spec, Linear).
4. Proposal-only review: never ran `show --diff`.
5. Untestable THENs ("notified appropriately", "relevant workers").
6. The draft accepted as-is: no visible PM edits.
7. Android delivery evidence cited in Why.
