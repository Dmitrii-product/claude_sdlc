# Asks from the OS1 baseline audit (drafts to send)

- **Date:** 2026-11-23 · **From:** PM, Workforce Experience
- **Source:** [`work/openspec/os1-baseline-audit.md`](../openspec/os1-baseline-audit.md) (sections 6 and 7). Probe numbers (P4, P18…) refer to `work/openspec/os1-probes.js`.
- **Send order:** Sam first. Nadia only after Sam answers ask 3, because her question depends on it. Kenji is independent.

## What already changed (no answer needed)
- **WX-215 ([Linear DMI-6](https://linear.app/happyfannybear/issue/DMI-6/wx-215-overnight-shifts-not-flagged-as-overlapping)) has a second case.** An overnight shift doesn't block a same-date shift that starts before midnight (Mon 22:00–06:00 + Mon 18:00–23:00 is allowed, and the conflict report stays empty). Same function, same fix. No customer reports for this case yet.
- **`openspec/changes/fix-overnight-shift-overlap/`** has a new scenario for it ("Overnight shift overlaps an evening shift on the same date"), a paragraph in the proposal, and test task 1.4.

---

## 1. Sam Okoro (rules engine, owner of WX-215)

> Hi Sam, two things from the shift-assignment baseline audit (`work/openspec/os1-baseline-audit.md`).
>
> **FYI on WX-215 (DMI-6):** I added a second case. The overlap check also misses an overnight shift and an evening shift **on the same date**: a worker on Mon 22:00–06:00 can also be assigned Mon 18:00–23:00, and the conflict report stays empty. It's the same function and the same fix, so I put it in WX-215 rather than a new bug. The OpenSpec change `fix-overnight-shift-overlap` now has a scenario and a test task (1.4) for it. Shout if you'd rather track it separately.
>
> **Four questions** (all about how the real system behaves, not the mini app):
> 1. **Weekly hours across weeks.** `weeklyHours` in `app/src/schedule.js` sums every shift in the schedule it gets, with no week filter. In the mini app a schedule is always one location-week, so that's fine. Does any real caller pass shifts from more than one week, for example a multi-week calendar view, or the overtime check hand-offs will need for the person taking the shift? If yes, I'll file a bug; if no, I'll write "hours are computed per location-week" into the spec.
> 2. **Weekly hours across locations.** A schedule holds one location. If someone works at two locations, are their hours added up across both before we check overtime?
> 3. **Default weekly limit.** The spec says the limit defaults to 40h, but in this code a worker without a limit never gets an overtime warning. Is there a default somewhere else (database, onboarding, import)?
> 4. **Reassignment.** Assigning a shift someone already holds silently replaces them: no check, no warning, nothing to the previous holder. Is that intended? It matters for hand-offs, which reassign shifts by design.

**What each answer changes**

| Ask | If yes | If no |
|---|---|---|
| 1. More than one week reaches `weeklyHours` | File the R2 bug drafted in the audit, §7 | Add "hours are computed per location-week" to the `shift-assignment` baseline |
| 2. Hours summed across locations | Note it in the baseline, and check the hand-off spec, which assumes the opposite (Legal L1 in DMI-12: "we check only a weekly limit (no daily overtime, no other locations). Is that OK?") | State "one location only" in the baseline; Legal L1 (DMI-12) already asks Nadia whether that's OK |
| 3. A default exists elsewhere | Mark the `worker-profile` R2 line as "verified outside this slice" | Send Nadia's question below |
| 4. Silent replacement is intended | Add it to the baseline as current behavior; `add-shift-handoff` modifies it | Bug; decide in `add-shift-handoff` what the previous holder sees |

## 2. Nadia Haddad (Legal, policy C4), after Sam's answer to ask 3

> Hi Nadia, a question about policy C4 (overtime visible before approval). A worker's weekly hour limit is optional in our data. If a manager never sets one, we can't tell when that worker goes into overtime: no warning is shown, and an auto-approved hand-off could put them into overtime unnoticed.
> - Should every worker have a weekly hour limit by default?
> - If so, is 40 hours right everywhere, or does it depend on the location's rules?
> - Until a limit is set, should auto-approval be blocked for that worker?

The final call on the default belongs to the `worker-profile` owner. Daniel Okafor still has to name them ([Linear DMI-14](https://linear.app/happyfannybear/issue/DMI-14/vp-product-daniel-okafor-owners-for-worker-profile-and-clock-in-kiosk)).

## 3. Kenji Mori (Security & Privacy, policy P1)

> Hi Kenji, which endpoint feeds the worker app's coworker list? In the code I audited, `GET /api/schedule` returns every worker's weekly hour totals and unavailable dates, with no auth. If the worker app uses something like it, workers can see coworkers' hour totals, which P1 rules out.

## Open, not sent yet
- The R2 bug (weekly hours not scoped to a week) waits on Sam's answer to ask 1.
- Overnight shift running into an unavailable day (audit C3, P7): probably the same family as WX-215. Decide whether to add it there or open a new change.
