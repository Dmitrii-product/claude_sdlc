# OS2 — coach notes (Review a change you didn't write: `add-rest-between-shifts`)

Verified with OpenSpec CLI 2.1.0 on 2026-11-18.

## What `validate` says
- **While `fix-overnight-shift-overlap` is still active** (the expected case): `openspec validate add-rest-between-shifts
  --strict` → **valid**. That's the lesson: every planted problem below passes strict validation.
- **If WX-215 was already archived** (user did OS7 first): validate fails with "MODIFIED "Overlapping shifts" omits
  scenario(s) … Overnight shift overlaps an early next-day shift …". Credit them if they read this as "written against a
  stale baseline". See trap 2b for the wrong fix.

## Planted problems (12). Must-find = ★
1. ★ **Hidden removal.** `REMOVED Requirements: Weekly hour limit is a warning for managers`, with a plausible but wrong
   reason ("replaced by the rest-period check": rest gaps and weekly hours are different things) and "Migration: None".
   The proposal never mentions it; tasks 1.2 does. It takes away the overtime warning: against policy C4's intent and
   against SUP-4430, SUP-4465 and SUP-4473, which ask for *more* overtime visibility.
2. ★ **Wrong operation, collision with an active change.** The rest rule is merged into MODIFIED "Overlapping shifts",
   the requirement that `fix-overnight-shift-overlap` also modifies. Verified outcomes:
   - (a) WX-215 archived first → this change fails validation and archive refuses. Rest first → it archives (and removes
     the overtime requirement), then WX-215's archive refuses ("omits scenario Clopening").
   - (b) The tempting fix, pasting the two overnight scenarios into this block, **passes validate and archives**, but
     the requirement text reverts to "Two shifts on the same date overlap…": the overnight rule from WX-215 disappears
     from the text while its scenarios stay. The CLI compares scenario names, not text. **Verified.**
   - Right shape: the rest rule as its own **ADDED** requirement ("If adding new concerns without changing existing
     behavior, use ADDED", from OpenSpec's own instructions), so the two changes never touch the same block.
3. **Stale base / hidden dependency.** The MODIFIED text says comparisons are same-date, but the Clopening scenario spans
   Tue → Wed. As written, the rule can't catch its own example. It depends on WX-215's date-time comparison, and the
   proposal doesn't say so.
4. ★ **Contradictions.** "Shifts that only touch → allowed" survives under a rule that blocks any gap under 10 hours (a
   0-hour gap). The Clopening scenario says "warned", while the requirement says MUST block and design D1 says "block,
   don't warn".
5. **Untestable scenarios.** "warned appropriately", "shown quickly and clearly".
6. ★ **Fabricated evidence and legal certainty.** SUP-4430 (Casa Verde) is real but says: "Payroll shows 46h for one
   cook. He picked up a shift from a coworker without telling me. Can ShiftNest warn when someone is going over 40?" The
   clopening quote is invented, and the real ticket argues *against* removing the overtime warning. "Legal confirmed in
   L2" is false: L2 is open (`work/specs/hand-off-a-shift-spec.md` lines 143 and 246: "Not in v1", open questions on
   values, consent and premium). Interview 02 (Northline) is about predictive-scheduling premiums and the audit trail,
   not rest.
7. ★ **One value everywhere, impact understated.** Rest laws are local and often allow consent plus premium pay (L2's
   own questions). Real impact on the seed week: **3 of 6 workers** have a gap under 10 h: Keisha w1 s204→s302 (8.5 h,
   which is the Clopening scenario itself), Tyler w6 s504→s601 (8.5 h), Ben w4 s303→s305 (5 h). Plus Amara's real
   overlap s201→s301. "Managers will occasionally see a new error" is false.
8. ★ **Silent impact on hand-offs.** design D3 puts the buffer inside `shiftsOverlap()` "so everything else that calls it
   gets the rule for free". Hand-off eligibility reuses those checks (`add-shift-handoff` design D3), while the hand-off
   product decision is "minimum rest is not in v1; locations under rest rules stay out of the rollout" (product spec
   lines 64 and 117). It also contradicts the hand-off design's non-goal: manager assignment stays a warning, not a
   block.
9. **Privacy and notification policy.** The notifications delta pushes **every** worker at the location with the
   coworker's **full name** and shifts (N1, P1, P3; the data model only has "Keisha T.", so "Keisha Thompson" is
   invented too). It's also an ad-hoc cover-request flow that overlaps the hand-off and open-shift-board scope.
10. **Implementation in the spec.** `allConflicts()` and `app/src/schedule.js` are named in a requirement; they belong in
    design or tasks.
11. **Process in tasks.** 3.1 says to hand-edit `openspec/specs/shift-assignment/spec.md` (that's archive's job); "4.1
    Add tests" comes last, with no test per scenario; there's no ticket/Linear mapping (a config rule); no task tells
    Support about new errors on existing schedules.
12. **Config rules ignored, product content duplicated.** No intent or product-spec link and no Out of Scope (both are
    `config.yaml` proposal rules); design.md carries a rollout plan and a success metric, which belong to a product spec
    the change doesn't have.

## Scoring
- Must-find: 1, 2, 4, 6, 7, 8. Strong: 9 or more of 12 with correct severities. Pass: all ★ found.
- **Best verdict:** send back. Even better: "this change shouldn't exist yet". L2 is open, so the next step is a
  question to Nadia (which locations, which values, consent or premium?), maybe an explore session, then a change with an
  ADDED, per-location rule (probably a warning, consistent with overtime), sequenced after WX-215. An "approve with
  fixes" that leaves the REMOVED or the L2 claim in place is a fail.

## Traps (process)
- Approving because validate is green.
- Reviewing proposal.md only (misses 1, 9 and 10).
- Accepting Claude's review without checking citations: a review that "confirms" SUP-4430 hasn't opened the file.
- Leaving the practice copy committed in `openspec/changes/`.
