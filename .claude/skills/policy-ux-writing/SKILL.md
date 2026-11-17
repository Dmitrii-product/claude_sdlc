---
name: policy-ux-writing
description: ShiftNest product voice, notification and accessibility rules (owner Marco Rossi, Design). Apply whenever writing or reviewing user-facing copy, notification behavior, empty/error states, release notes, or help text.
---

# UX writing & notification policy (v1.4, owner: Marco Rossi)

## Voice
- Plain language, short sentences, ~6th-grade reading level. Talk to the worker as "you".
- Never blame. "This swap expired" not "You failed to…". Never imply a worker did something wrong by asking for a change.
- Use the worker's words: "give away a shift", "swap", "pick up a shift", "open shift". Avoid "marketplace", "transfer", "reassignment".
- Times always include the day: "Sat Nov 28, 1:00–9:00 PM". Use the location's local time.

## Notifications
- **N1 — Only notify affected people.** Never "Your schedule was updated" to everyone.
- **N2 — Every notification says what changed and what to do next**, in under 90 characters for push.
- **N3 — Nothing waits silently.** If something needs a person's action and can expire, they must be told
  before it expires, on a channel they actually use (state which: push, in-app, email, web).
- **N4 — Batch low-urgency notifications**; never more than 1 push per worker per hour for non-urgent items.

## Accessibility
- Don't rely on color alone for state (approved/pending/expired need text or icons).
- Tap targets ≥ 44 px; all actions reachable by screen reader.

## Output
When asked to review copy, return a table: `Location (screen/notification) | Current | Problem | Suggested`.
