# WX-211 explore: only notify affected workers on republish

- **Date:** 2026-11-23 · **Step:** OpenSpec Explore (OS3) · **Author:** Workforce Experience PM, drafted with Claude
- **Ticket:** WX-211 / DMI-38 (`inbox/planning/backlog.csv` line 5: story, 5 points, ready, source Support, "SUP-4411, 4442, 4476")
- **Decisions:** [04-wx-211-notification-scope](../decisions/04-wx-211-notification-scope.md)
- **Reads:** baseline `openspec/specs/notifications`, `openspec/specs/schedule-editing`; change `openspec/changes/add-shift-handoff/`; policies `policy-ux-writing`, `policy-privacy`, `policy-compliance`
- **Status:** explore done. No WX-211 change exists yet; `/openspec-propose` (OS4) comes next. The only edit under `openspec/changes/` is to the hand-off change (decision F6).

## 1. Summary
- **The problem is real but small in volume.** Managers and workers describe it in the same words, in 5 or more accounts. But only 3 accounts asked through Support (0.14% of ARR at list price), and no churned account names it.
- **Better reasons to do it:**
  - our own policy N1/N2 forbids today's behavior;
  - hand-off offers reach coworkers by push, so workers who muted push because of "schedule updated" noise won't see them.
- **The change** is a MODIFIED of one requirement: `notifications` / "Schedule published notification". Only workers whose own shifts changed get a push, and it says what changed. One push per worker per publish.
- **Biggest risks** (section 2.4):
  - we don't know whether workers see edits before republish;
  - Legal may treat the push as a predictive-scheduling notice;
  - "say what changed" may not fit 5 points;
  - the joining work with hand-offs can be forgotten if hand-offs ship first (R10).

## 2. Scope and risks

### 2.1 In scope (WX-211)
| # | What | Decision |
|---|---|---|
| S1 | On publish or republish, push **only** to workers whose own shifts changed (shift added or removed, or date, time, role or location changed) | F2 |
| S2 | The push **says what changed** for that worker, in under 90 characters, with the day and local time | F1 |
| S3 | **One push per worker per publish**; if 2+ changes, one summary push | F5 |
| S4 | A reassignment notifies **both** workers: the one who lost the shift and the one who got it. Neither push names the other | F2, P3 |
| S5 | Republish with **no net change** (edit then undo, typo fix) notifies nobody | F2 |
| S6 | **First publish** of the week notifies every worker at the location, as today, with per-worker text | F3 |
| S7 | **Unpublish** notifies everyone who had shifts in it | F4 |
| S8 | Spec: MODIFIED `notifications` / "Schedule published notification". No other main spec changes | Operation |
| S9 | A **per-worker record** of what each worker was last told; the comparison runs against it. Hand-offs mark their changes in it and add their line to the republish push | Review with Wei |

**Done in this PR but owned by `add-shift-handoff`, not WX-211 (F6, after the review with Wei):**
- **no hard dependency:** either can ship first. Before WX-211 there's no per-shift republish push to repeat, so nothing breaks; the joining (task 3.4) is done by whichever ships second, as a separate follow-up ticket if hand-offs ship first;
- new requirement `shift-handoff` / "Hand-off changes aren't announced twice" (approved hand-offs, once WX-211 is live);
- a manager's change that cancels an offer: the offerer gets **exactly one** push. With WX-211 live, it's WX-211's republish push with "so your offer was cancelled" added; before that, the hand-off push. The taker gets a hand-off cancellation push;
- `design.md` D7 copy, overlap note, new risk, open question 6 (when the offer is cancelled);
- task 3.4 for Wei.

### 2.2 Out of scope
| What | Why | Where it goes |
|---|---|---|
| Hourly batching across publishes (full N4) | Hand-offs are building the same mechanism (task 3.1, WX-304); building it twice wastes Wei's time | Follow-up ticket: route schedule-change pushes through WX-304's batching |
| Notifications about new open shifts | No worker is assigned, so nobody is affected | Open shift board (SUP-4460) |
| Hand-off pushes and the rules for not repeating them | WX-211 can't refer to hand-off terms before they're in the main spec. WX-211 only provides the record (S9) | `add-shift-handoff` (done in this PR) |
| Android delivery | A different problem: too few pushes, not too many | WX-210 |
| Manager-side notices, "premium may apply" flags (C5) | Not about the worker push | Hand-off / compliance work |
| Shift reminders (if they exist), email, SMS | Not the republish push | Unchanged |
| Changes to how managers edit or publish | Editing behavior stays the same | Unchanged (`schedule-editing`) |

### 2.3 Not decided yet: scope depends on answers
| Item | Depends on | If yes |
|---|---|---|
| Notice log for `predictive_scheduling` locations (who, what, when) | Nadia (F7, R2) | A second requirement (ADDED); scope grows |
| Deep link from the push to the changed shift | Wei, Ana (N2 "what to do next") | Mobile work for Ana, who is the mobile bottleneck; the roadmap says "backend only" |
| Measuring impact (push opt-out and open rate by type) | Lena, PM in OS4 | Small analytics work; without it we can't show an effect on WAU |

### 2.4 Risks
| # | Risk | Likelihood / impact | Mitigation | Owner |
|---|---|---|---|---|
| R1 | **We don't know whether workers see edits before republish.** It decides what "changed" means and when a manager's change cancels an open offer | Medium / High | Ask before OS4. Agreed with Wei: compare against the per-worker record (S9) | Jonas Weber, with Wei Zhang |
| R2 | **Legal treats the push as a predictive-scheduling notice** and wants a record and fixed content | Unknown / High | Question to Nadia (section 11) before OS4 | Nadia Haddad |
| R3 | **Doesn't fit 5 points.** Per-change copy (F1), unpublish (F4), the per-worker record (S9) and the comparison add work. Wei's first read in the review: "closer to 8" | High / Medium | Wei sizes it in OS4; the PM agrees with Priya what leaves the sprint | Priya Nair, Wei Zhang |
| R4 | **Wei is the only notifications engineer and WX-210 comes first.** WX-211 realistically starts in sprint 25 at the earliest | High / Medium | Don't promise a date to Support before Priya's plan | Priya Nair |
| R10 | **The joining work is forgotten** if hand-offs ship first: double pushes appear when WX-211 ships. (Replaces "WX-211 is a hand-off prerequisite": the PM removed the hard dependency) | Low / Medium | Task 3.4; a follow-up ticket linked from WX-211 in OS4 | PM, Wei Zhang |
| R5 | **Marco doesn't accept the N4 gap** (2+ publishes within an hour hitting the same worker) | Medium / Medium | Data on republish frequency; follow-up via WX-304 | Marco Rossi |
| R6 | **Double pushes come back with hand-offs** if task 3.4 isn't carried into WX-304 and WX-306 | Low / Medium (task 3.4 is now in the hand-off plan) | Update tickets WX-304, WX-306 and their Linear issues | PM, with Wei |
| R7 | **First publish to "everyone" may still read as an N1 breach** | Low / Low | Per-worker text; Marco to confirm | Marco Rossi |
| R8 | **Thin evidence; WAU effect not measured.** The case rests on policy and on hand-offs needing push that workers haven't muted, not volume | Certain / Medium | Present it honestly (3 tickets, not "lots"); decide on measurement in OS4 | PM |
| R9 | **The baseline is a mock.** Today's behavior is rebuilt from tickets, not code | Medium / Medium | Wei confirms current behavior (section 5) | Wei Zhang |

## 3. The case
When a manager edits a published schedule and republishes, every worker at the location gets "Your schedule was updated", whether or not their shifts changed. The push doesn't say what changed. A location has about 14 workers and about 5 post-publish edits a week, so most of these pushes go to people they don't concern. Workers learn to ignore or mute them.

What we want instead: workers hear only about changes to their own shifts, and the push tells them what changed.

## 4. Evidence

### 4.1 Who asked: counted by account, not by row
| # | Account | Plan, locations | ARR at list price* | Source | Verbatim |
|---|---|---|---|---|---|
| 1 | Casa Verde | Pro, 4 | $4,272 | SUP-4411 (`inbox/research/support-tickets-oct-nov-2026.csv` line 5, **category Other**) | "When I republish after one change everybody gets 'Your schedule was updated'. Half my staff now ignore notifications. Can it only notify the people affected?" |
| | (same account) | | | Interview 01 line 16 (Maria G., GM; notes "lightly cleaned") | "everyone gets a notification that the schedule changed, which they hate, and it says nothing about what changed." |
| 2 | Bao Down | Pro, 3 | $3,204 | SUP-4442 (line 17) | "Staff complaining about notifications every time I fix a typo in the schedule." |
| 3 | Greenleaf Grocers | Pro, 6 | $6,408 | SUP-4476 (line 32) | "Please only notify the people whose shifts changed." |
| 4 | Daybreak Coffee | Pro, 7 | $7,476 | Interview 03 line 14 (Keisha T., shift lead; raw notes) | "I turned them off because every time the schedule changes I get 'your schedule was updated' and it's never about me" |
| ? | anonymous: worker, Pro, 2–9 locations | | | NPS N-1005 (`nps-q3-2026.csv` line 6), score 7 | "Fine. Too many 'schedule updated' notifications." |
| ? | anonymous: manager, Pro, **10–24 locations** | | | NPS N-1023 (line 24), score 5 | "My workers ignore notifications because there are too many." |

\* There's no per-account ARR in the data. Estimate = Pro $89 × locations × 12.

**Math**
- Asked through Support: 3 accounts, 4 + 3 + 6 = 13 locations, $4,272 + $3,204 + $6,408 = **$13,884, 0.14%** of $9.6M ARR.
- With the interview: 4 named accounts, $21,360, 0.22% of ARR.
- N-1023 is in the 10–24 bucket, and none of the four named accounts has more than 7 locations, so it's a fifth account. **At least 5 accounts** out of about 1,876.
- NPS: 2 of 36 responses (5.6%).
- Churn Q3: 0 of 22 churned accounts name too many notifications (`churn-reasons-q3-2026.csv`).
- Segment: all Pro, 3–24 locations; none on Starter. The noise grows with workers per location.

**Data quality**
- The strongest ticket, SUP-4411, is tagged **Other**. Filtering by category Notifications misses it.
- Only 2 of the 7 tickets tagged Notifications are about this problem. The other 5 are Android delivery (see 4.2).
- `inbox/planning/roadmap-current.md` line 9 says "Lots of support tickets". There are 3.
- Casa Verde appears twice (ticket and interview); counted once.
- Interview 01 notes are "lightly cleaned" by Marco, so its quotes aren't strictly verbatim. Interview 03 notes are raw.
- SUP-4442 is borderline. It's about pushes after a typo fix, which is the "no net change" case (S5) more than the "wrong audience" case.

### 4.2 Look-alike evidence, excluded
| Problem | Evidence | Why it's not WX-211 |
|---|---|---|
| Android push late or missing (WX-210) | SUP-4405, SUP-4463 (Pierogi Place), SUP-4451 (Casa Verde), SUP-4493 (Tandoor Express), SUP-4502 (FitHub); NPS N-1003, N-1017, N-1036; interview 04 line 8, interview 06 line 12; churn line 8 (Lime & Salt) | The opposite problem: too *few* notifications. It's bigger in tickets (5 tickets, 4 accounts). Android delivery fell from 97.2% to 91.0% (`inbox/metrics/weekly-metrics.csv` lines 2 and 13). |
| Password-reset email | SUP-4418, SUP-4491 | Different channel (email) and recipient (manager). |

### 4.3 Scale: a model, not data
- Workers per active location = 98,334 / 6,964 = **14.1** (`weekly-metrics.csv`, week of Nov 9).
- Post-publish edits per location = 36,561 / 6,964 = **5.25 a week**.
- If one edit affects 1 worker (2 for a reassignment), 1–2 of about 14 recipients need the push. So **about 85–93%** of "Your schedule was updated" pushes reach people they don't concern.
- Upper bound: if every edit were its own republish, 36,561 × 14.1 ≈ 516K pushes a week. The real number is lower, because managers group edits before republishing.
- **Missing data:** republish count, pushes sent by type, push opt-out rate, open rate by push type.

### 4.4 Link to company OKRs
- **OKR 2, worker WAU rate 41% → 55%** (`company/strategy.md` line 28, Bet C): the roadmap links WX-211 here (`work/roadmap.md` line 29). The mechanism is plausible but not measured.
  - Keisha muted push (interview 03 line 14); SUP-4411 says "Half my staff now ignore notifications".
  - WAU rate is flat at 0.40–0.42 for 12 weeks. I exclude the week of Oct 12: an SDK outage undercounts it by about 25–30% (`inbox/slack/slack-export-nov-2026.md` line 71).
- **OKR 1, SMB churn**, indirectly: hand-off offers reach coworkers by push. Workers who muted "schedule updated" spam won't see offers. This is reasoning, not data.

## 5. How notifications work today
**Confidence: medium (R9).** `app/` has no publish or notification code. `app/src/server.js` lines 3–6 only list `GET /api/schedule` and `POST /api/shifts/:id/assign`. The `notifications` baseline is marked "Practice baseline (mock)", rebuilt from support tickets.

```
 Manager web app
   edit shift(s) --> Publish / Republish
                          |
                          v
                 Notification service
                          |
        EVERY worker of the location (~14)
        "Your schedule was updated"
              |                 |
           iOS ~99%       Android 91% (FCM legacy API, throttled)
```

| Trigger | Recipient | Channel | Text | Source |
|---|---|---|---|---|
| Publish or republish | every worker at the location | push | "Your schedule was updated" | `notifications` lines 18–24; SUP-4411 |
| Password reset | manager | email | n/a | `notifications`, "Transactional email" |
| "Shift reminders"? | worker | push? | unknown | Only SUP-4502 mentions them; not in the spec. Either a gap in the baseline or the customer's word for the schedule push. |
| Hand-off steps (not live) | per step | push; managers also email | `add-shift-handoff/design.md` D7 | change in flight |

**Unknown today (ask Wei):**
- Do workers see a manager's edit before republish? `schedule-editing` says managers edit the published shift, but `notifications` says "changes one shift and republishes".
- Are "the location's workers" everyone on the roster, or only those with shifts that week?
- Does a worker at two locations get two pushes?
- Does unpublish send anything?
- Do shift reminders exist?

## 6. Decisions
Full options and reasons: [decision 04](../decisions/04-wx-211-notification-scope.md).

| Fork | Decision |
|---|---|
| F1 Scope | **B**: only affected workers, **and** the push says what changed |
| F2 "Affected" | **A**: the worker's own set of shifts differs (shift added or removed, or date, time, role or location changed) |
| F3 First publish | **A**: every worker at the location, as today, with per-worker text |
| F4 Unpublish | **A**: everyone who had shifts in it |
| F5 Several changes or publishes | **B**: one push per worker per publish; a summary if 2+ changes. Known N4 gap, Marco to sign off |
| F6 Hand-off overlap | **B**: owned by `add-shift-handoff`; edits made in this PR |
| F7 Predictive-scheduling notice | **Open**: question to Nadia (section 11) |
| Operation | **MODIFIED** `notifications` / "Schedule published notification" |

## 7. "Affected": who gets what
Example copy is for Marco to finalize. It's under 90 characters, with day and local time.

| # | Change | Who gets a push | Example | Note |
|---|---|---|---|---|
| 1 | First publish of the week | every worker at the location | with shifts: "Your Nov 23–29 schedule is out: 4 shifts. Tap to see them." / none: "The Nov 23–29 schedule is out. You have no shifts this week." | F3: a deliberate exception to F2 |
| 2 | Time or date changed | the assigned worker | "Your Sat Nov 28 shift is now 1:00–9:00 PM." | |
| 3 | Role changed | the assigned worker | "Your Sat Nov 28 shift is now shift lead, 1:00–9:00 PM." | |
| 4 | Location changed | the assigned worker | "Your Sat Nov 28 shift moved to the Pier St store." | |
| 5 | Reassigned A → B | **both**: A lost the shift, B gained it | A: "You're no longer on Sat Nov 28, 1:00–9:00 PM." B: "You're now on Sat Nov 28, 1:00–9:00 PM." | Neither push names the other worker (P3) |
| 6 | Shift deleted | the assigned worker | "Your Sat Nov 28, 1:00–9:00 PM shift was removed." | |
| 7 | New assigned shift | the assignee | "You have a new shift: Sat Nov 28, 1:00–9:00 PM." | |
| 8 | New **open** (unassigned) shift | nobody | n/a | Open shift board is separate (SUP-4460) |
| 9 | Assigned shift made open | the former assignee | as row 6 | |
| 10 | Unpublish | everyone who had shifts in it | "The Nov 23–29 schedule was taken down for now. Your shifts may change." | F4 |
| 11 | Republish with no net change (edit then undo, typo) | nobody | n/a | F2; covers SUP-4442 |
| 12 | Several changes for one worker in one publish | that worker, **one** push | "3 of your shifts changed this week. Tap to see them." | F5 |
| 13 | Several publishes within an hour | one push per worker per publish | n/a | F5: known N4 gap (R5) |
| 14 | Change made by an approved hand-off | nobody again | n/a | F6: owned by `shift-handoff` |
| 15 | Manager's edit cancels an open offer | offerer: **one** push at republish (WX-211's push, with the cancellation added by hand-offs; before WX-211, the hand-off push); taker: hand-off cancellation push | "Your Sat Nov 28 shift is now 2:00–10:00 PM, so your offer was cancelled." | F6: rules owned by `shift-handoff` |
| 16 | A coworker's shift changed | nobody | n/a | |

## 8. OpenSpec shape (input for OS4)
- **Capability:** `notifications`. **Requirement:** "Schedule published notification" (`openspec/specs/notifications/spec.md` lines 18–24). **Operation:** MODIFIED. The name stays, so no RENAMED.
- **If we used ADDED instead:** after archive, the main spec would hold both "every worker at the location gets 'Your schedule was updated'" and "only affected workers get a push". Those contradict each other, and `validate` would not catch it.
- **Not changed:**
  - `notifications`: "Mobile push channel" and "Transactional email";
  - `schedule-editing` (editing itself doesn't change);
  - `shift-assignment`, `worker-profile`, `attendance`.
- **Possible second requirement (ADDED):** only if Nadia says the push is a legal notice (F7, section 2.3).
- **Draft requirement text** (to refine in OS4):
  > When a manager publishes or republishes a schedule, the system SHALL send a push only to workers whose own shifts differ from the version last notified to them (a shift added or removed, or its date, time, role or location changed). The push MUST say what changed for that worker. Each worker MUST get at most one push per publish. Workers with no changes MUST NOT be notified. A first publish notifies every worker at the location; an unpublish notifies everyone who had shifts in it.
- **Scenarios for OS4:**
  - one change → one worker;
  - reassignment → two workers;
  - no net change → nobody;
  - three changes for one worker → one summary;
  - open shift added → nobody;
  - first publish → everyone, with per-worker text;
  - unpublish → everyone who had shifts;
  - a coworker's change → nobody.

## 9. Interactions with changes in flight
| Change | Overlap | Resolution |
|---|---|---|
| `add-shift-handoff` | 1. After an approved hand-off, a later republish would push Keisha and Diego again. 2. A manager's edit to a shift with an open offer already sends "…so your offer was cancelled" (old AC 21), and WX-211 would send a second push. | **Done in this PR (F6), revised after Wei's review:** no hard dependency, either can ship first and the second does the joining; "Hand-off changes aren't announced twice" covers approved hand-offs; for a cancelled offer the offerer gets one push, WX-211's republish push with the cancellation added; open question 6 asks when the offer is cancelled; task 3.4 for Wei. `openspec validate add-shift-handoff --strict` passes. |
| `add-shift-handoff` | Both changes touch `notifications`: hand-off ADDs "Manager notification email", and WX-211 will MODIFY "Schedule published notification" | Different requirements, so no archive conflict. |
| `add-shift-handoff` | Its "Post-publish change records" adds `source = manager_edit | handoff` | Useful hook for WX-211's comparison; Wei to decide in design. |
| `add-shift-handoff` | Its task 3.1 (WX-304) builds 1-per-hour batching for workers | WX-211 reuses it later to close the N4 gap (follow-up ticket). |
| `fix-overnight-shift-overlap` | None: it changes `shift-assignment` only and has no notification behavior | n/a |

## 10. Policy map
| Rule | Applies? | How WX-211 complies | Concern |
|---|---|---|---|
| N1 Only notify affected people | yes | F2: only workers whose own shifts changed | F3 keeps "everyone" for first publish. Marco to confirm that per-worker text makes it fit N1 (R7). |
| N2 Say what changed and what to do, under 90 characters | yes | F1 = B; copy in section 7 | Does "Tap to see them" need a deep link? If yes, that's mobile work (section 2.3). |
| N3 Nothing waits silently | no | Schedule changes don't expire or need an action | n/a |
| N4 At most 1 non-urgent push per worker per hour | yes | Partly: one push per worker per publish | **Known gap (R5):** 2+ publishes within an hour hitting the same worker. Marco to sign off; closed later with WX-304's batching. |
| P1 Minimal coworker data | yes | Pushes are about the worker's own shifts | n/a |
| P3 No full names on the lock screen | yes | Reassignment pushes name nobody (row 5) | n/a |
| C1 Record every change | yes, already | `schedule-editing` records post-publish edits; WX-211 adds no edits | n/a |
| C5/C6 Predictive scheduling, retention | **unclear** | Not covered for the worker notice | F7, R2: question to Nadia |

## 11. Open questions by owner
**The 3 riskiest** (detail in section 2.4):

| # | Question | Owner |
|---|---|---|
| R1 | Do workers see a manager's edit before republish? So when should a manager's change cancel an open offer: at the edit or at republish? | Jonas Weber, with Wei Zhang |
| R2 | Is the push the legal notice for `predictive_scheduling` locations? Do we need a record of it? | Nadia Haddad |
| R3 | WX-211 grows (Wei: "closer to 8"). What leaves the sprint? (Hand-offs don't wait for it: no hard dependency.) Velocity is about 7 points per engineer per 10-day sprint (`team-capacity.md` lines 18–22); Wei's WX-210 share alone is 8–10 points (line 27). | Priya Nair (PM to raise) |

**Others:**

| Question | Owner |
|---|---|
| Sign off on the N4 gap (F5); confirm F3 fits N1; finalize copy for section 7 | Marco Rossi |
| How often do managers republish more than once an hour in a way that hits the same worker? Push opt-out and open rates by type? | Wei Zhang or Lena |
| Does a worker at two locations get one push or two? Do shift reminders exist (SUP-4502)? | Wei Zhang |
| Does the push need a deep link (mobile work for Ana)? The roadmap says "backend only, no mobile work" (`work/roadmap.md` line 29). | Wei Zhang, Ana Lima |
| Update tickets WX-304 and WX-306 and their Linear issues for hand-off task 3.4 (R6) | PM, with Wei |

### Question for Nadia (draft, not sent)
> Hi Nadia, a compliance question on WX-211 before we finalize the proposal.
>
> **What's changing:** on republish, only workers whose own shifts changed get a push, and it says what changed, e.g. "Your Sat Nov 28 shift is now 1:00–9:00 PM." Unpublishing a schedule will notify everyone who had shifts in it. Each worker gets one push per publish.
>
> `policy-compliance` C1–C6 cover the change record, but say nothing about the notice we send the worker. For locations with `predictive_scheduling: true` (we know of at least Northline's Seattle clubs and Daybreak's Seattle store: SUP-4414, SUP-4495):
> 1. Is this push the legally relevant notice of a schedule change, or is notice handled elsewhere (for example, by the published schedule itself)?
> 2. If it counts, what must it contain? Is "new time only" enough, or do we need the previous time too? A push has 90 characters; can the details live in the app behind the push?
> 3. Do we need a record that it was sent (to whom, what, when)? Is "sent" enough, or does it have to be "delivered"? Android delivery is at 91% today.
> 4. Later we may combine several non-urgent pushes and send them up to an hour later (policy N4). Is that OK, or do notice rules require sending at once?
> 5. If any of this is needed, does it have to ship with WX-211, or can it ship later? If later, where should it live?
>
> Thanks!

## 12. Next steps
1. Send the questions above: R1 to Jonas, the data question to Wei, R2 to Nadia, R3 to Priya, the sign-offs to Marco. Nothing has been sent yet.
2. Done: Wei approved the hand-off edits in PR #5 (practice roleplay; round 1 request changes, round 2 approve, round 3 approve after the hard dependency was removed).
3. Update tickets WX-304 and WX-306 for hand-off task 3.4.
4. Create the follow-up ticket: route schedule-change pushes through WX-304's shared batching.
5. OS4: `/openspec-propose` WX-211 from this doc and decision 04. Wei's conditions:
   - put the hook for the hand-off line in WX-211's design;
   - create the joining ticket (task 3.4) and link it from WX-211.
