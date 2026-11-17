# Spec: Hand off a shift (v1)

- **Intent:** [`work/intents/hand-off-a-shift-intent.md`](../intents/hand-off-a-shift-intent.md) · **Product owner:** PM, Workforce Experience · **Version:** v0.2 · **Status:** draft
- **Policy owners consulted:** compliance ☐ · privacy ☐ · UX writing ☐ (not yet; see section 10)
- **Note:** the intent is still a draft. Its three blocking questions are answered in section 9 as **PROPOSED** defaults for the PM to confirm.
- **Name in the product:** "Give away a shift". "Hand off" is the internal name (`policy-ux-writing`).
- **Changes in v0.2 (PM decision, 2026-11-17):** hand-offs are **approved automatically** when the taker is eligible, and the manager is notified. Manual approval remains available as a location setting.

## 1. Summary
A worker who can't work a shift offers it to eligible coworkers at the same location. The first eligible coworker to take it gets it:
- **Automatically**, by default. The manager is notified.
- **After the manager approves**, if the location has chosen to approve each hand-off.

Until approval, the original worker keeps the shift and stays responsible for it. Every step is written to an event log, so we can prove who initiated the change and add an export later.

## 2. Scope
| In v1 | Not in v1 |
|---|---|
| Offer a shift to all eligible coworkers at the same location | Two-way swaps |
| Coworker takes it; approved automatically if eligible (default) or by the manager (location setting) | Open shifts posted by the manager |
| Expiry and reminders | Pickup across locations |
| Notifications to the people affected, including the manager on every automatic approval | Custom auto-approve conditions (e.g. per role or time window) |
| Event log of every step | SMS notifications |
| | The history screen and CSV export (the log is designed for them) |
| | The predictive-scheduling premium flag (policy C5) |

## 3. Actors
| Actor | Who | Uses |
|---|---|---|
| **Offerer** | The worker assigned to the shift | Worker mobile app |
| **Taker** | An eligible coworker at the same location | Worker mobile app |
| **Manager** | A manager of the shift's location | Manager web app **and** manager mobile app |
| **System** | Automatic approval, expiry, reminders, eligibility checks | — |

## 4. Use cases

### UC-1: Worker offers a shift
- **Actor:** Offerer. **Trigger:** they can't work one of their shifts.
- **Preconditions:** the shift is published, assigned to the offerer, and starts at least 4 h from now (BR-1). There's no open offer for this shift yet.
- **Main flow:**
  1. The worker opens the shift and taps "Give away this shift".
  2. The app shows how many coworkers are eligible (BR-2). For each one it shows first name, last initial and role (BR-9).
  3. The worker can add a note for the manager (optional; BR-8) and confirms.
  4. The offer is created with status **OFFERED** and its expiry time is set (BR-7).
  5. Eligible coworkers are notified (section 7).
  6. The offerer sees "Offered. Still your shift until your manager approves."
  7. The event `handoff.offered` is logged (NFR-1).
- **Alternative flows:**
  - **No eligible coworkers.** The app says so and suggests contacting the manager. No offer is created.
  - **Under 4 h to shift start.** The action isn't available. The app tells the worker to contact their manager.

### UC-2: Coworker takes an offered shift
- **Actor:** Taker. **Trigger:** a notification, or the list of shifts offered to them.
- **Preconditions:** the offer is OFFERED and the coworker was eligible when it was created.
- **Main flow:**
  1. The coworker sees the shift (day, time, role, location) and taps "Take this shift".
  2. Eligibility is checked again at this moment (BR-2).
  3. Status becomes **TAKEN** and `handoff.taken` is logged.
  4. The offer disappears from the other coworkers' lists.
  5. Approval follows the location's setting (BR-4): **automatic** (UC-3A, the default) or **by the manager** (UC-3B).
- **Alternative flows:**
  - **Someone else took it first.** "This shift was already taken." Nothing changes (BR-3).
  - **No longer eligible** (for example, they picked up another shift since). The take is refused with the reason, such as "You'd be over your weekly hours."
  - **The offer expired or was cancelled.** "This offer is no longer available."

### UC-3: Hand-off is approved
Two branches, chosen by the location's approval setting (BR-4, UC-7).

#### UC-3A: Automatic approval (default)
- **Actor:** System. **Trigger:** a take that passed the eligibility check (UC-2).
- **Main flow** (in the same step as the take; NFR-2):
  1. The shift moves from the offerer to the taker, and status becomes **APPROVED**.
  2. The offerer and the taker are notified (section 7).
  3. The manager is notified that a hand-off was approved automatically, in the web inbox and by mobile push, batched if there are several (BR-13).
  4. `handoff.approved` is logged with `approval_mode = auto` and `actor_type = system`.
- **Why it's safe:** automatic approval can't put anyone over their weekly limit, because BR-2e is checked at the moment of the take (policy C4).

#### UC-3B: Manager approves or declines (location setting: manual)
- **Actor:** Manager. **Trigger:** a request waiting for approval, on the web inbox or mobile.
- **Preconditions:** status is TAKEN.
- **Main flow:**
  1. The manager sees the shift, offerer, taker, the taker's role, and the taker's hours this week **after** the change (policy C4).
  2. **Approve:** eligibility is checked again (BR-6). The shift moves to the taker in one step, and status becomes **APPROVED**.
  3. The offerer and taker are notified. Nobody else is (N1).
  4. `handoff.approved` is logged with `approval_mode = manual`.
- **Alternative flows:**
  - **Decline.** Status becomes **DECLINED**. The offerer keeps the shift and can offer it again as a new offer. Offerer and taker are notified. `handoff.declined` is logged.
  - **The taker is no longer eligible at approval.** Approve is blocked and the reason is shown. The manager can only decline.

### UC-4: Offer expires
- **Actor:** System. **Trigger:** the expiry time arrives (BR-7) while the status is OFFERED or TAKEN.
- **Main flow:**
  1. Status becomes **EXPIRED**.
  2. The offerer is told "Nobody could take your shift in time. It's still yours." The manager and any taker are told too.
  3. `handoff.expired` is logged.

### UC-5: Offerer cancels the offer
- **Actor:** Offerer. **Preconditions:** status is OFFERED or TAKEN (not yet approved).
- **Main flow:**
  1. Status becomes **CANCELLED**. The offer disappears.
  2. If someone had taken it, the taker and the manager are notified.
  3. `handoff.cancelled` is logged.

### UC-6: Reminder before expiry (supports UC-4)
- **Actor:** System. **Trigger:** 2 h before expiry (BR-7).
- **If the status is TAKEN** (manual approval only): the manager is reminded on web and mobile: "Approve or decline before [time]."
- **If the status is OFFERED:** the offerer is told: "Nobody has taken your shift yet."
- `handoff.reminder_sent` is logged.

### UC-7: Manager chooses how hand-offs are approved
- **Actor:** Manager or account admin. **Where:** location settings in the manager web app.
- **Flow:** choose "Approve hand-offs automatically" (default) or "I approve each hand-off".
- **Effect:** the setting applies to new takes. Requests already TAKEN keep the mode they started with.

## 5. State model
| From | Event | To | Who |
|---|---|---|---|
| — | offer | OFFERED | Offerer |
| OFFERED | take | TAKEN | Taker |
| TAKEN | auto-approve (same step as the take) | APPROVED | System (automatic mode) |
| TAKEN | approve | APPROVED | Manager (manual mode) |
| TAKEN | decline | DECLINED | Manager (manual mode) |
| OFFERED, TAKEN | cancel | CANCELLED | Offerer |
| OFFERED, TAKEN | expire | EXPIRED | System |

- **Final states:** APPROVED, DECLINED, CANCELLED and EXPIRED.
- **One open offer per shift:** a shift can have at most one offer in OFFERED or TAKEN at a time.
- **Automatic mode:** TAKEN passes straight to APPROVED in the same transaction. Two events are still written (`taken` and `approved`), so the metrics count takes the same way in both modes.

## 6. Business rules
| ID | Rule | Source |
|---|---|---|
| **BR-1** | A worker can offer a shift only if it is published, assigned to them, and starts **at least 4 h from now** (PROPOSED). Only one open offer per shift. | Section 9 |
| **BR-2** | **Eligibility.** A coworker is eligible only if **all** of these are true. It's checked when the list is shown, when they take the shift, and when the manager approves. | `app/src/schedule.js` lines 59–73 (existing rules); policy C4 |
| | **a.** Works at the same location. | |
| | **b.** Has the shift's role. | |
| | **c.** Is not marked unavailable that day. | |
| | **d.** Has no overlapping shift, **including shifts that cross midnight**. This depends on the bug fix WX-215. | |
| | **e.** Taking the shift keeps them **at or under their weekly hour limit** (40 h unless a lower limit is set for that worker, e.g. 24 h in `app/data/seed.json` line 13). | |
| | **f.** Is not the offerer. | |
| **BR-3** | First valid take wins. Later attempts get "already taken" and change nothing. | — |
| **BR-4** | **Approval mode is a location setting** (UC-7). **Automatic** (default): a take that passes BR-2 is approved immediately by the system. **Manual:** the manager approves or declines (UC-3B). In both modes, nobody can be approved into overtime (BR-2e). | PM decision 2026-11-17; section 9 |
| **BR-5** | Until approval, the offerer stays assigned and responsible. The schedule does not change. | Intent problem statement; interview 03 line 9 |
| **BR-6** | On approval, automatic or manual, the shift moves from offerer to taker in a single step. If the taker no longer passes BR-2, approval is blocked. | Policy C4 |
| **BR-7** | An offer still OFFERED, or TAKEN under manual approval, expires **2 h before shift start** (PROPOSED). A reminder goes out **2 h before expiry** (UC-6). | Section 9; policy N3 |
| **BR-8** | A note from the offerer is optional and visible only to the manager. | Policy P2 |
| **BR-9** | Coworkers see each other only as first name + last initial and role. Never phone numbers, hours or reasons. | Policy P1 |
| **BR-10** | Only the people affected by a step are notified. Non-urgent pushes are batched, at most 1 per worker per hour. | Policies N1, N4 |
| **BR-11** | Hours count toward the week the shift starts in (week = Mon–Sun, as the schedule's `weekStart`). An overnight shift counts its full length in its start day's week. | `app/src/schedule.js` (`shiftDurationHours`, `weeklyHours`) |
| **BR-12** | A hand-off is always recorded as **employee-initiated**. A manager editing the schedule directly stays employer-initiated, as today. | Policies C1, C2 |
| **BR-13** | Every automatic approval notifies the location's manager(s), in the web inbox and by mobile push. Several within an hour are batched into one push. | PM decision 2026-11-17; policies N1, N4 |

**Difference from today's app:** when a manager assigns a shift directly, going over the weekly limit is only a **warning** (`app/src/schedule.js` lines 71–73). For hand-offs, BR-2e makes it a **hard block**. That is intentional: interview 01 line 20 ("it should stop them going into overtime"), SUP-4465, and policy C4.

## 7. Notifications
| When | Who | Channel | Example text (≤ 90 chars, local time with day) |
|---|---|---|---|
| Offer created | Eligible coworkers | Push (batched) + in-app list | "A Sat Nov 28, 1:00–9:00 PM barista shift is up for grabs. Tap to take it." |
| Approved automatically | Manager | Web inbox + mobile push (batched) | "Diego M. now works Keisha T.'s Sat Nov 28, 1:00–9:00 PM shift. Approved automatically." |
| Taken (manual mode) | Manager | Web inbox + mobile push | "Diego M. wants to take Keisha T.'s Sat Nov 28 shift. Approve or decline." |
| Taken (manual mode) | Offerer | Push | "Diego M. took your Sat Nov 28 shift. Waiting for your manager." |
| Approved | Offerer + taker | Push | "Approved: your Sat Nov 28 shift is now Diego M.'s." / "You're on Sat Nov 28, 1:00–9:00 PM." |
| Declined | Offerer + taker | Push | "Not approved. Your Sat Nov 28 shift is still yours." |
| Reminder | Manager (TAKEN, manual mode) or offerer (OFFERED) | Web + push | "Approve or decline Diego M.'s request before 11:00 AM." |
| Expired | Offerer (+ manager, taker) | Push | "Nobody could take your Sat Nov 28 shift in time. It's still yours." |

Names use first name + last initial (policies P1, P3). Wording follows `policy-ux-writing`: "give away" and "take", never "transfer" or "marketplace".

## 8. Acceptance criteria (Given / When / Then)
1. **Weekly limit (BR-2e).** Given a coworker scheduled for 36 h with a 40 h limit, when a 6 h shift is offered, then they are **not** shown as eligible and cannot take it.
2. **Lower personal limit (BR-2e).** Given a coworker with a 24 h limit scheduled for 16 h, when an 8 h shift is offered, then they **are** eligible. When a 9 h shift is offered, they are not.
3. **Overnight overlap (BR-2d).** Given a coworker working 22:00–06:00 starting Wednesday, when a Thursday 05:00–11:00 shift is offered, then they are not eligible. When a Thursday 06:00–14:00 shift is offered, they **are** eligible, because touching end and start times don't overlap.
4. **Role (BR-2b).** Given a shift with role "baker", when it is offered, then coworkers without the baker role are not shown.
5. **Re-check at take (UC-2).** Given an OFFERED shift, when a coworker who has since picked up an overlapping shift taps "Take", then the take is refused with the reason, and the status stays OFFERED.
6. **First take wins (BR-3).** Given two eligible coworkers tap "Take" at the same moment, then exactly one ends up as taker. The other sees "already taken", and exactly one `handoff.taken` event is logged.
7. **Offerer stays responsible (BR-5, manual mode).** Given status TAKEN, when the schedule is viewed or a clock-in report runs, then the shift is still assigned to the offerer.
8. **Manual approval moves the shift (BR-6).** Given manual mode, status TAKEN and the taker still eligible, when the manager approves, then the shift is assigned to the taker. A `handoff.approved` event is logged with `initiated_by = employee` and `approval_mode = manual`.
9. **Manual approval blocked (BR-6).** Given manual mode, status TAKEN and the taker now over their weekly limit, when the manager opens the request, then "Approve" is disabled and the reason is shown.
10. **Expiry (BR-7).** Given a shift starting at 15:00 with an open offer, when it reaches 13:00 without approval, then the status is EXPIRED, the offerer is notified that the shift is still theirs, and `handoff.expired` is logged.
11. **Too late to offer (BR-1).** Given a shift starting in 3 h, when the worker opens it, then "Give away this shift" isn't available.
12. **Privacy (BR-9).** Given any screen or notification shown to a worker, then no other worker's phone number, hours or note is visible.
13. **Event log (NFR-1, NFR-2).** For every state change in section 5, exactly one event is written, in the same transaction as the change.
14. **Automatic approval (UC-3A, BR-4).** Given automatic mode and an eligible coworker, when they tap "Take", then:
    - the shift is assigned to them immediately and the status is APPROVED;
    - `handoff.taken` and `handoff.approved` (`approval_mode = auto`, `actor_type = system`) are written in one transaction;
    - the offerer, the taker and the manager are notified.
15. **Automatic approval never into overtime (BR-2e, policy C4).** Given automatic mode and a coworker whose hours would go over their limit, when they tap "Take", then the take is refused and nothing is approved or logged as approved.
16. **Manager notification is batched (BR-13).** Given automatic mode and three hand-offs approved at one location within an hour, then the manager gets one push listing all three, and all three appear in the web inbox.
17. **Mode change (UC-7).** Given a request TAKEN under manual mode, when the manager switches the location to automatic, then that request still waits for the manager. The next take is approved automatically.

## 9. Proposed answers to the intent's blocking questions (PM to confirm)
| Question | Proposed for v1 | Why | Evidence for the exact value? |
|---|---|---|---|
| Always require approval, or auto-approve? | **Decided by the PM (2026-11-17):** approve automatically when the taker is eligible, and notify the manager. **My addition, to confirm:** keep manual approval as a location setting (UC-7). | Evidence is mixed. Customers asked for approval (churn lines 5 and 13; SUP-4453, SUP-4465). But "or at least see it" (interview 01 line 20) supports notify-only, and CrewCal offers both modes (`crewcal.md` line 13). | Mixed; the setting covers both camps |
| When does an offer expire, and who is told? | Can offer until **4 h** before start; expires **2 h** before start; reminder **2 h before expiry** | The manager needs "enough time" (interview 01 line 20); nothing should wait silently (N3) | **No.** 4 h and 2 h are placeholders. Validate with Marco and 3–5 managers. |
| Minors (policy C7)? | Not checkable: there's no "minor" flag in the data model. Raised as a flagged concern. | Policy C7 | n/a |

## 10. Policy check
| Policy | How this spec complies | Concern |
|---|---|---|
| C1 Record every change | NFR-1 logs shift, from, to, time, actor, `initiated_by`, `approval_mode` | — |
| C2 Voluntary means documented | BR-12; the offer and the take are explicit actions in the product | — |
| C3 Both workers consent | The taker must tap "Take" (UC-2); no silent reassignment | — |
| C4 Overtime visible before approval | BR-2e blocks overtime outright, checked at the take. So automatic approval can never approve into overtime, which C4 requires explicitly. In manual mode the manager also sees hours after the change (UC-3B). | — |
| C5 Notice windows | Out of scope for v1 | Harbor Foods needs it later (Slack line 12) |
| C6 Retention and export | NFR-4 keeps events for 3 years; export comes later | The export is not in v1 |
| C7 Minors | **Not met** | **Flagged.** Owner: Nadia Haddad. No `minor` flag on workers. |
| P1, P3 Coworker visibility | BR-9; notifications use first name + last initial | — |
| P2 No reason required | BR-8 | — |
| P4, P6 Data | NFR-5, NFR-6 | — |
| N1, N3, N4 Notifications | BR-10, UC-6, section 7 | Depends on the Android push fix WX-210 |

## 11. Non-functional requirements: event log
The goal is a trustworthy record of every hand-off step, stored in a database now and exportable later (C6). No export UI in v1.

| ID | Requirement |
|---|---|
| **NFR-1** | Every state change in section 5, plus reminders, writes **one** event to an append-only log. |
| **NFR-2** | The event is written in the **same transaction** as the state change: no change without an event, and no event without a change. In automatic mode, the take, the reassignment and both events (`taken`, `approved`) are one transaction. |
| **NFR-3** | Events are never updated or deleted by the application. |
| **NFR-4** | Events are kept for at least **3 years** (C6). |
| **NFR-5** | Events carry **IDs only**: no names, phone numbers or free text (P4, P6). Names are joined in at export time. The offerer's note stays on the offer record, visible to managers only (BR-8). |
| **NFR-6** | Each event has a `schema_version`. It can be queried by account, location, date range and worker, which is what a future CSV export needs. |
| **NFR-7** | Storage: write to Platform's shared `audit_events` table if it's ready (Slack line 20). If not, use a Workforce table with the same fields and migrate later. |

**Event fields**

| Field | Example | Why it's needed |
|---|---|---|
| `event_id` | UUID | Unique, for deduplication |
| `event_type` | `handoff.offered`, `.taken`, `.approved`, `.declined`, `.cancelled`, `.expired`, `.reminder_sent` | What happened |
| `occurred_at` | `2026-11-28T18:05:12Z` (UTC) | When (C1) |
| `handoff_id` | UUID | Groups all events of one offer |
| `account_id`, `location_id` | IDs | Scope, for querying and export |
| `location_timezone` | `America/Los_Angeles` | Shows times in local time |
| `shift_id`, `shift_start`, `shift_end`, `shift_role` | ID, UTC times, `barista` | Which shift (C1) |
| `from_worker_id` | ID | Previous worker (C1) |
| `to_worker_id` | ID, empty until taken | New worker (C1) |
| `actor_user_id`, `actor_type` | ID, `worker` / `manager` / `system` | Who did it (C1) |
| `initiated_by` | `employee` | Voluntary change, documented (C2) |
| `approval_mode` | `auto` / `manual`; empty before approval | Shows whether a person or the system approved (C1) |
| `status_from`, `status_to` | `OFFERED` → `TAKEN` | The state transition |
| `to_worker_week_hours_after` | `38.0` | Proves the limit was respected (C4) |
| `client` | `ios` / `android` / `web` / `system` | Diagnoses platform problems |
| `schema_version` | `1` | Lets the schema change safely later |

Analytics events for the success metrics are a separate stream. `company/metrics.md` already reserves `shift_swap_*` names; confirm the naming with Lena (section 12).

## 12. Open questions
| Question | Who | Blocking? |
|---|---|---|
| Confirm the 4 h / 2 h / reminder defaults in section 9 | PM + Marco + 3–5 managers | Yes |
| Can a manager reverse an automatically approved hand-off? If yes, the reversal is an employer-initiated change (C2) and could trigger predictive-scheduling premiums (C5). | PM + Nadia | Yes, before GA |
| Is "automatic" the right default for every plan and location, including predictive-scheduling cities? | PM + Sales + Nadia | No |
| Can the taker withdraw after taking, before approval? (manual mode only; v1: no, they ask the manager to decline) | Design | No |
| Should a manual decline reopen the offer to others, or end it? (v1: ends it) | Design + managers | No |
| Which plans have the feature on by default? | PM + Sales | No |
| Minor workers (C7) | Nadia + Engineering | Yes, before GA |
| Rename the analytics events from `shift_swap_*` to `shift_handoff_*`? | Lena | No |
| Is Platform's `audit_events` table ready in time? | Raj | No (NFR-7 has a fallback) |
| Effort and dates | Priya | Yes, for planning |
