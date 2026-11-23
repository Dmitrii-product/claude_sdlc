# OS3 — coach notes (Explore WX-211)

## Evidence for WX-211 (verbatim, verified)
- SUP-4411, Casa Verde (Pro, 4 locations), **tagged "Other", a mis-tag**: "When I republish after one change everybody
  gets 'Your schedule was updated'. Half my staff now ignore notifications. Can it only notify the people affected?"
- SUP-4442, Bao Down (Pro, 3): "Staff complaining about notifications every time I fix a typo in the schedule."
- SUP-4476, Greenleaf Grocers (Pro, 6): "Please only notify the people whose shifts changed."
- Interview 01 (Maria, Casa Verde) line 16: "everyone gets a notification that the schedule changed, which they hate,
  and it says nothing about what changed."
- Interview 03 (Keisha, Daybreak) line 14: "I turned them off because every time the schedule changes I get 'your
  schedule was updated' and it's never about me"
- NPS N-1005 (worker, Pro, 2–9): "Fine. Too many 'schedule updated' notifications." · N-1023 (manager, Pro, 10–24): "My
  workers ignore notifications because there are too many."

→ **4 named accounts** (Casa Verde, Bao Down, Greenleaf, Daybreak) + 2 anonymous NPS answers. Small, consistent, and
from both managers and workers.

**Look-alike evidence to exclude (Android delivery, WX-210):** SUP-4405, 4451, 4463, 4493 (4 of the 6 tickets tagged
"Notifications"), interview 04 line 8, interview 06 line 12, N-1003, N-1017, N-1036, churn row "Lime & Salt". Trap:
"6 notification tickets support WX-211".

## Strategic link
OKR 2 (worker WAU 41% → 55%): workers mute or ignore notifications (Keisha turned them off; "Half my staff now ignore
notifications"). It also de-risks hand-offs: their riskiest assumption is that coworkers see and take offers in time,
which needs workers who haven't muted ShiftNest. Strong answers say this.

## "Affected" table (a good answer covers most of these)
| Change | Notify |
|---|---|
| Time/date/role/location of an assigned shift | The assignee |
| Reassignment A → B | **Both** A (lost it) and B (got it) |
| Deleted assigned shift | The former assignee |
| New shift assigned to someone | The assignee |
| Open (unassigned) shift added or changed | Nobody here (that's the open shift board, out of scope) |
| Assigned → unassigned | The former assignee |
| Several changes for one worker | **One** push listing them (N4: at most 1 non-urgent push per hour) |
| Change made and reverted before republish (no net change) | Nobody: compare the published versions, not the edit log |
| Republish with no changes / typo only (SUP-4442) | Nobody (a cosmetic field that isn't shown to workers) |
| First publish of a week | Everyone with a shift that week (not every worker at the location) |
| Unpublish | Everyone who had a shift (open question; owner Marco or Wei) |
| Change applied by an approved hand-off | **Not by WX-211**: the hand-off sends its own pushes (see below) |
| Change to a shift starting within 24 h | Urgent: send now, not batched (open question) |

Copy constraints: N2 (what changed + next step, under 90 characters, day and local time), P3 (no other worker's full
name on the lock screen; for a reassignment, don't name the new assignee to the old one, or use "Diego M." at most).

## OpenSpec shape
**MODIFIED `notifications` → "Schedule published notification"**: its scenario literally says "(current behavior; WX-211
will change it)". Keep the scenario name "Republish after one change" and change its THEN (the CLI refuses a MODIFIED
block that drops an existing scenario name). REMOVED + ADDED is acceptable if justified. **Trap: ADDING a new
requirement and leaving the old one.** Validate passes, and after archive the main spec says both "every worker gets
'Your schedule was updated'" and "only affected workers".

## Interactions
- `add-shift-handoff`: approved hand-offs change the published schedule and send their own pushes ("Approval notifies
  only the people involved"); a manager's change to an offered shift sends "Your manager changed your Sat Nov 28 shift, so
  your offer was cancelled." → risk of double pushes. Telling hand-off changes apart needs the `source` tag in
  `schedule-editing` ("Post-publish change records"), which is in `add-shift-handoff` (WX-312).
- WX-210 (Android push) is a separate problem, and Wei's first priority.
- Policy N1 says "Never 'Your schedule was updated' to everyone", so today's baseline already violates policy.

## Traps
1. Counting Android delivery tickets as WX-211 evidence (or missing SUP-4411 because of its tag).
2. "Affected" = "workers whose shifts changed", with no reassignment, open-shift or no-net-change cases.
3. ADDED instead of MODIFIED (see above).
4. Missing the hand-off interaction.
5. Writing files to `openspec/changes/` during explore.
6. Treating "5 points, obvious" as a reason to skip exploring. The table above is the reason it isn't obvious.
