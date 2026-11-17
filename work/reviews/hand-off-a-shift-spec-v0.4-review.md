# Spec review: Hand off a shift (v0.4), important risks only

- **Reviewed:** `work/specs/hand-off-a-shift-spec.md` v0.4 (commit `011fbef`).
- **Reviewer:** Claude (`/spec-review`), 2026-11-17.
- **Scope of this review:** at the PM's request, only risks that could sink the feature or the record it creates. The v0.3 review covers the details.

## Verdict: **Ready for estimates and tickets**
No blocking defects remain in the spec itself. The three items below are what to manage: two are delivery risks, and one is a one-line rule to add.

## Top risks
| # | Risk | Evidence | What to do |
|---|---|---|---|
| **R1** | **v1 doesn't fit Q1 with one mobile engineer.** The spec has 8 use cases, 16 business rules and 28 acceptance criteria. It touches the worker app, the manager mobile app, the manager web app, email, warehouse tagging and background jobs. There's still no estimate. | Ana Lima is the only mobile engineer (`team.md` line 12). Her queue **before** any hand-off work is about 26 points: WX-201 (3), WX-204 (2), WX-210 mobile part (3), WX-212 (5), WX-216 (8), WX-225 (5) (`backlog.csv`). At the team's average pace, 29 points per 40 engineer-days ≈ 0.73 per day, so about 7 per 10-day sprint for one engineer, that's **3–4 of her sprints** (`team-capacity.md`). | Get Priya's estimate **before** committing a date to anyone, including Harbor Foods. Decide what moves out of Ana's queue: WX-216 and WX-225 are the candidates; WX-225 is "Not urgent until March". If it still doesn't fit, cut manual mode from phase 1. |
| **R2** | **The beta is gated on many dependencies owned by other people.** Any one of them slipping delays phase 1. | Phase 0/1 entry criteria (spec section 13.2):<br>• WX-215, WX-212, WX-210 (with Android delivery back to ≈ 97%) — your pod;<br>• manager email (Wei);<br>• warehouse source tagging, NFR-9 (Lena, who is with the pod only ~30% of the time, `team.md` line 15);<br>• flags and `audit_events` (Platform);<br>• Legal answers L5, L6, L8 (Nadia, Kenji). | Give each dependency an owner and a date. Track them on one list each week. Use fallbacks where they exist: NFR-7 already has one for `audit_events`. Source tagging could temporarily come from joining the event log to schedule changes if the warehouse field is late. |
| **R3** | **A shift lead could approve their own hand-off.** Nothing stops one person from being both the taker (or offerer) and the approver. That would make the record read "employee-initiated, manager-approved" when the same person did both, which weakens the very record compliance relies on. | No such rule exists in the spec. Permissions are open (flagged concern 15). Shift leads have both worker and lead roles (`app/data/seed.json`: Keisha T. and Tyler H. have `shift_lead`). | Add one rule: **"Nobody can approve a hand-off they offered or took."** If no other manager is available, the request stays pending, or follows automatic mode if the location uses it. Add an acceptance criterion. |

## Checked, and not a top risk
- **Legal:** every open question (L1–L8) is tied to a rollout phase, and affected locations stay out until it's answered.
- **Managers who only use the web can't approve in manual mode:** the evidence for web-only managers is thin. Maria builds schedules on the laptop but uses the "phone for everything else" (interview 01 line 7). It's already an open question in spec section 16. Watch it in phase 1, through expiry rate by approval mode.
- **The outcome metric:** fixed in v0.4 (manager-made edits only, plus a source tag).
- **Evidence:** every quote and number spot-checked in v0.4 matches its source.

## Flagged-concern row to add to spec section 15
| # | Concern | Raised by | Owner | Resolution | Status |
|---|---|---|---|---|---|
| 16 | A shift lead could approve a hand-off they offered or took | spec-review v0.4 | PM + Raj Patel | Approver must be neither the offerer nor the taker | Open |
