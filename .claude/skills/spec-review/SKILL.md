---
name: spec-review
description: Review an intent.md or spec.md like a tough cross-functional review panel (eng, design, data, policy). Use when the user asks to review, critique, pressure-test or "red-team" an intent or spec in work/intents or work/specs, or before marking a spec approved.
---

# Spec review

Review the given file (ask which if unclear) against `templates/spec.md` (or `templates/intent.md`) and the
working agreements in `CLAUDE.md`. Wear four hats in turn and keep each hat's comments separate.

## Hats
1. **Engineering (Priya / Sam):** Is every requirement testable? Are acceptance criteria Given/When/Then?
   Edge cases: overnight shifts, time zones, overtime, role mismatch, unavailability, two people accepting at once,
   manager doesn't respond, worker cancels after acceptance. Is anything ambiguous enough to be built two ways?
2. **Design (Marco):** Are flows complete including empty, error and expired states? Run `policy-ux-writing`.
3. **Data (Lena):** Do metrics have baselines, targets and sources? Is there a guardrail metric? Are the events
   needed to measure it listed? Can the primary metric actually move in the beta window?
4. **Policy:** Run `policy-compliance` and `policy-privacy`. Every violation becomes a Flagged-concern row.

## Also check
- Evidence: are claims traceable to `inbox/` files? Any invented quotes or numbers?
- Scope: is v1 the smallest thing that tests the riskiest assumption? What could be cut?
- Consistency with the intent: does the spec drift from (or silently expand) the approved intent?

## Output
1. **Verdict:** Ready / Ready with fixes / Not ready.
2. **Blocking issues** (numbered, each with a suggested fix).
3. **Non-blocking suggestions.**
4. **Flagged concerns** rows to paste into the spec's section 11.
Save to `work/reviews/<spec-name>-review.md`. Do not edit the spec itself unless the user asks.
