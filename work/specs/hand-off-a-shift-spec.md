# Spec: Hand off a shift (v1)

- **Intent:** [`work/intents/hand-off-a-shift-intent.md`](../intents/hand-off-a-shift-intent.md) · **Product owner:** PM, Workforce Experience · **Version:** v0.5 · **Status:** draft
- **Reviews:** [v0.2 review](../reviews/hand-off-a-shift-spec-review.md) · [v0.3 review](../reviews/hand-off-a-shift-spec-v0.3-review.md) · [v0.4 review](../reviews/hand-off-a-shift-spec-v0.4-review.md)
- **Linear (epic):** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7) · **Tickets:** [`work/tickets/README.md`](../tickets/README.md), which maps every Linear issue to its ticket file
- **Policy owners consulted:** compliance ☐ · privacy ☐ · UX writing ☐. Legal questions are collected in section 10.
- **Name in the product:** "Give away a shift". "Hand off" is the internal name (`policy-ux-writing`).
- **Change log:**
  - **v0.2:** automatic approval when the taker is eligible; manager notified.
  - **v0.3:**
    - legal section;
    - simple overtime rule;
    - sick-leave copy note;
    - minors (`birth_date`);
    - a manager's change cancels the open offer;
    - evening digest;
    - metrics and rollout plan.
  - **v0.4 — PM decisions, 2026-11-17, after the v0.3 review:**
    - workers added after the minors confirmation need a birth date or an "18 or older" tick;
    - the outcome metric counts only manager-made edits, and every schedule change records its source;
    - turning hand-offs off for a location cancels its open offers;
    - no web inbox: managers get push + email, and manual approvals reuse the manager-mobile approval screen from WX-212;
    - minimum rest is removed from v1;
    - manual mode and `birth_date` are kept.
  - **v0.5 (PM decision, 2026-11-17):** nobody can approve a hand-off they offered or took (BR-17).

## 1. Summary
A worker who can't work a shift offers it to eligible coworkers at the same location. The first eligible coworker to take it gets it:
- **Automatically**, by default. The manager is notified.
- **After the manager approves**, if the location has chosen to approve each hand-off.

**Rules that keep it safe:**
- nobody can take a shift that would put them over their weekly hour limit;
- workers under 18 can't take hand-offs.

**What managers get:** push and email alerts, including an evening digest of offers nobody has taken yet. Manual approvals happen in the manager mobile app.

Until approval, the original worker keeps the shift and stays responsible for it. Every step is written to an event log, so we can prove who initiated each change and add an export later.

## 2. Scope
| In v1 | Not in v1 |
|---|---|
| Offer a shift to all eligible coworkers at the same location | Two-way swaps |
| Coworker takes it; approved automatically if eligible (default) or by the manager (location setting) | Open shifts posted by the manager |
| Weekly-limit check: going over the limit means not eligible | Any overtime logic beyond that: daily overtime, splitting overnight hours across workweeks, counting hours at other locations (L1) |
| Minors safeguard: birth date or "18 or older" tick on workers; under-18s can't take hand-offs | Age-band rules for minors (v2, after Legal) |
| Manager alerts by **push and email**: evening digest, short-notice alerts, approval requests | **Minimum rest between shifts.** Locations under rest rules stay out of the rollout until Legal answers L2 and a later version adds the rule. |
| Manual approvals in the **manager mobile app**, reusing the time-off approval screen (WX-212) | A manager **web inbox**; approving in the web app |
| A manager's change to a shift, or switching hand-offs off, cancels open offers | Pickup across locations; custom auto-approve conditions; SMS |
| Event log of every step and settings change; source tag on every schedule change | The history screen and CSV export (the log is designed for them) |
| Feature flag, location activation and kill switch (section 13) | The predictive-scheduling premium flag (policy C5) |

## 3. Actors
| Actor | Who | Uses |
|---|---|---|
| **Offerer** | The worker assigned to the shift | Worker mobile app |
| **Taker** | An eligible coworker at the same location | Worker mobile app |
| **Manager** | Every manager of the shift's location | **Manager mobile app** (approvals, reusing WX-212), **push and email** (alerts and digest), **manager web app** (location settings, worker birth dates) |
| **System** | Automatic approval, expiry, reminders, digests, eligibility checks | — |
| **ShiftNest staff** | PM / engineering | Feature flag (section 13) |

## 4. Use cases

### UC-1: Worker offers a shift
- **Actor:** Offerer. **Trigger:** they can't work one of their shifts.
- **Preconditions:**
  - hand-offs are on for the location (UC-7);
  - the shift is published, assigned to the offerer, and starts at least 4 h from now (BR-1);
  - there's no open offer for this shift yet.
- **Main flow:**
  1. The worker opens the shift and taps "Give away this shift".
  2. The app shows how many coworkers can take it right now (BR-2). For each one it shows first name, last initial and role (BR-9).
  3. The worker can add a note for the manager (optional; BR-8) and confirms.
  4. The offer is created with status **OFFERED** and its expiry time is set (BR-7).
  5. Eligible coworkers are notified (section 7).
  6. The offerer sees a message that depends on the approval mode:
     - automatic: "Offered. Still your shift until someone takes it."
     - manual: "Offered. Still your shift until your manager approves."
  7. `handoff.offered` is logged (NFR-1).
- **Alternative flows:**
  - **No eligible coworkers.** "Nobody can take this shift right now. Let your manager know." No offer is created. (Wording: see the sick-leave note in section 7.)
  - **Under 4 h to shift start.** The action isn't available: "It's too close to your shift. Let your manager know."
  - **Manual mode, and nobody else can approve** (e.g. the offerer is the location's only manager and there's no other admin). The app warns: "Nobody else can approve this. Ask an admin." The offer can still be made, but it expires if nobody approves it (BR-17).

### UC-2: Coworker takes an offered shift
- **Actor:** Taker. **Trigger:** a notification, or the list of shifts offered to them.
- **Preconditions:** the offer is OFFERED. The coworker's eligibility is **recalculated every time** the list is shown, when they take, and at approval (BR-2).
- **Main flow:**
  1. The coworker sees the shift (day, time, role, location) and whose it is (first name + last initial; P1). They tap "Take this shift".
  2. Eligibility is checked again at this moment (BR-2).
  3. Status becomes **TAKEN** and `handoff.taken` is logged.
  4. The offer disappears from the other coworkers' lists.
  5. Approval follows the location's setting (BR-4): **automatic** (UC-3A, the default) or **by the manager** (UC-3B).
- **Alternative flows:**
  - **Someone else took it first, or another change won the race (BR-3).** "This offer is no longer available." Nothing changes.
  - **No longer eligible.** The take is refused with the reason, e.g. "You'd be over your weekly hours."

### UC-3: Hand-off is approved
Two branches, chosen by the location's approval setting (BR-4, UC-7).

#### UC-3A: Automatic approval (default)
- **Actor:** System. **Trigger:** a take that passed the eligibility check (UC-2).
- **Main flow** (in the same transaction as the take; NFR-2):
  1. The shift moves from the offerer to the taker, and status becomes **APPROVED**.
  2. The offerer and the taker are notified (section 7).
  3. The location's managers get a mobile push (batched; BR-13). The approval is also listed in that evening's digest (UC-6).
  4. `handoff.approved` is logged with `approval_mode = auto` and `actor_type = system`.
- **Why it's safe:** BR-2 (including the weekly limit and the under-18 rule) is checked at the moment of the take. Automatic approval can't put anyone over their limit or approve a minor (policies C4, C7).

#### UC-3B: Manager approves or declines (location setting: manual)
- **Actor:** Any manager of the location, or an account admin, **who is neither the offerer nor the taker** (BR-17). **Where:** the manager mobile app, in the same approval list as time-off requests (reusing WX-212).
- **Trigger:** a push and an email: "Diego M. wants to take Keisha T.'s Sat Nov 28 shift. Approve or decline."
- **Preconditions:** status is TAKEN.
- **Main flow:**
  1. The manager sees the shift, the offerer, the taker, the taker's role, and the taker's hours this week **after** the change (policy C4).
  2. **Approve:** eligibility is checked again (BR-6). The shift moves to the taker in one step, and status becomes **APPROVED**.
  3. The offerer and taker are notified. Nobody else is (N1).
  4. `handoff.approved` is logged with `approval_mode = manual`.
- **Alternative flows:**
  - **Decline.** Status becomes **DECLINED**. The offerer keeps the shift and can offer it again as a new offer. The offerer and taker are notified. `handoff.declined` is logged.
  - **The taker is no longer eligible at approval.** Approve is blocked and the reason is shown. The manager can only decline.
  - **The manager is the offerer or the taker** (e.g. a shift lead with manager rights). They can see the request, but Approve and Decline are disabled: "Someone else has to approve this." The request goes to the other approvers (BR-17).

### UC-4: Offer expires
- **Actor:** System. **Trigger:** the expiry time arrives (BR-7) while the status is OFFERED, or TAKEN in manual mode.
- **Main flow:**
  1. Status becomes **EXPIRED**.
  2. The offerer is told "Nobody could take your shift in time. It's still yours." The managers (push) and any taker are told too.
  3. `handoff.expired` is logged.

### UC-5: Offerer cancels the offer
- **Actor:** Offerer. **Preconditions:** status is OFFERED, or TAKEN in manual mode (not yet approved).
- **Main flow:**
  1. Status becomes **CANCELLED** (`cancel_reason = by_offerer`). The offer disappears.
  2. If someone had taken it, the taker and the managers are notified.
  3. `handoff.cancelled` is logged.

### UC-6: Reminders, evening digest and short-notice alerts (BR-15)
- **Actor:** System. **Manager channels:** mobile push **and** email. The email repeats the push text and adds the full list.
- **Offerer reminder:** 2 h before expiry, if the shift is still OFFERED: "Nobody has taken your shift yet."
- **Manager evening digest:**
  - sent daily at **19:00 location time** (PROPOSED), by push + email;
  - lists:
    - every untaken offer for shifts starting in the next **36 h**;
    - requests waiting for approval (manual mode);
    - hand-offs approved automatically since the last digest;
  - sent only if the list isn't empty.
- **Short-notice alert:** an untaken offer that hasn't appeared in any digest, and whose expiry is less than **4 h** away, triggers an immediate push + email to the managers. This covers same-day offers made after the evening digest.
- **Manual-mode reminder:** 2 h before expiry, a TAKEN request reminds the managers by push + email: "Approve or decline before [time]."
- **Logging:** each of these writes `handoff.reminder_sent` per offer, with `reminder_type` set to `offerer`, `digest`, `short_notice` or `approval`.

### UC-7: Manager sets up hand-offs for a location
- **Actor:** Manager or account admin. **Where:** location settings in the manager web app. **Precondition:** the account's feature flag is on (section 13).
- **Settings:**
  1. **Turn hand-offs on.** The manager must first confirm "Every worker under 18 at this location has a birth date entered" (BR-16). The confirmation is stored with who confirmed and when.
  2. **Approval mode:** "Approve hand-offs automatically" (default) or "I approve each hand-off". A change applies to new takes; requests already TAKEN keep the mode they started with.
  3. **Turn hand-offs off.** Every open offer at the location is cancelled (`cancel_reason = location_disabled`, BR-14). Offerers and any takers are told their shifts are unchanged.
- **While hand-offs are on, adding a worker to the location** requires either a birth date or an explicit "18 or older" tick (BR-16).
- **Logging:** every settings change writes `location.handoff_settings_changed` (NFR-1).

### UC-8: Manager changes a shift that has an open offer (BR-14)
- **Actor:** Manager.
- **Trigger:** the manager edits the shift's time, role or location, deletes it, assigns it to someone else, or unpublishes the schedule, while the offer is OFFERED or TAKEN.
- **Main flow:**
  1. The manager's change is saved as usual.
  2. The open offer is **cancelled automatically** (`cancel_reason = shift_changed`, actor = the manager).
  3. Nothing else needs rolling back, because the schedule doesn't change until a hand-off is approved (BR-5).
  4. The offerer and any taker are told: "Your manager changed this shift, so the offer was cancelled."
  5. `handoff.cancelled` is logged.
- **After APPROVED:** a manager's change is a normal schedule edit, employer-initiated, as today (L4).

## 5. State model
| From | Event | To | Who |
|---|---|---|---|
| — | offer | OFFERED | Offerer |
| OFFERED | take | TAKEN | Taker |
| TAKEN | auto-approve (same transaction as the take) | APPROVED | System (automatic mode) |
| TAKEN | approve | APPROVED | Manager (manual mode) |
| TAKEN | decline | DECLINED | Manager (manual mode) |
| OFFERED, TAKEN | cancel by offerer | CANCELLED (`by_offerer`) | Offerer |
| OFFERED, TAKEN | manager changes the shift | CANCELLED (`shift_changed`) | Manager (applied by the system) |
| OFFERED, TAKEN | hand-offs turned off for the location | CANCELLED (`location_disabled`) | Manager (applied by the system) |
| OFFERED, TAKEN | feature turned off for the account | CANCELLED (`feature_disabled`) | System |
| OFFERED, TAKEN | expire | EXPIRED | System |

- **Final states:** APPROVED, DECLINED, CANCELLED and EXPIRED.
- **One open offer per shift:** a shift can have at most one offer in OFFERED or TAKEN at a time.
- **Automatic mode:** two events are still written (`taken`, `approved`), so takes are counted the same way in both modes.
- **Simultaneous actions** (e.g. cancel and approve, or take and expiry): the first change committed wins. The other gets "This offer is no longer available" and is not logged.

## 6. Business rules
| ID | Rule | Source |
|---|---|---|
| **BR-1** | A worker can offer a shift only if hand-offs are on for the location, and the shift is published, assigned to them, and starts **at least 4 h from now** (PROPOSED). Only one open offer per shift. | Section 9 |
| **BR-2** | **Eligibility.** A coworker is eligible only if **all** of these are true. It's recalculated whenever the list is shown, at the take, and at approval. | `app/src/schedule.js` lines 59–73; policies C4, C7 |
| | **a.** Works at the same location. | |
| | **b.** Has the shift's role. | |
| | **c.** Is not marked unavailable that day. | |
| | **d.** Has no overlapping shift, including shifts that cross midnight. Depends on the bug fix WX-215. | |
| | **e.** Taking the shift keeps them **at or under their weekly hour limit** (40 h unless a lower limit is set, e.g. 24 h in `app/data/seed.json` line 13). If it wouldn't, they are **not eligible**. There is no overtime approval path in v1 (PM decision). | PM decision 2026-11-17 |
| | **f.** Is not the offerer. | |
| | **g.** *(Removed in v0.4: minimum rest between shifts is out of scope; see section 2.)* | PM decision 2026-11-17 |
| | **h.** Is **18 or older on the shift date**, from their birth date or "18 or older" tick (BR-16). A worker with neither is **not eligible**. | Policy C7; L5 |
| **BR-3** | First valid take wins. Later attempts, and any action that loses a race (section 5), get "This offer is no longer available" and change nothing. | — |
| **BR-4** | **Approval mode is a location setting** (UC-7). **Automatic** (default): a take that passes BR-2 is approved immediately by the system. **Manual:** the manager approves or declines in the manager mobile app (UC-3B). | PM decisions 2026-11-17 |
| **BR-5** | Until approval, the offerer stays assigned and responsible. The schedule does not change. | Interview 03 line 9 |
| **BR-6** | On approval, automatic or manual, the shift moves from offerer to taker in a single step. If the taker no longer passes BR-2, approval is blocked. | Policy C4 |
| **BR-7** | An offer still OFFERED, or TAKEN under manual approval, expires **2 h before shift start** (PROPOSED). | Section 9; policy N3 |
| **BR-8** | A note from the offerer is optional and visible only to managers. It is deleted 90 days after the offer reaches a final state (PROPOSED; Kenji Mori to confirm, P6). | Policies P2, P6 |
| **BR-9** | Coworkers see each other only as first name + last initial and role. Never phone numbers, hours, birth dates or notes. | Policy P1 |
| **BR-10** | Only the people affected by a step are notified. Non-urgent pushes are batched, at most 1 per worker per hour. Offers for shifts starting within 24 h count as urgent and are sent at once. | Policies N1, N4 |
| **BR-11** | Hours count toward the week the shift starts in (Mon–Sun, the schedule's `weekStart`). An overnight shift counts its full length in its start day's week. **Known limitation accepted for v1** (PM decision): no split at the workweek boundary, no hours from other locations, no daily overtime (L1). | `app/src/schedule.js` (`shiftDurationHours`, `weeklyHours`) |
| **BR-12** | A hand-off is always recorded as **employee-initiated**. A manager editing the schedule directly stays employer-initiated, as today. | Policies C1, C2 |
| **BR-13** | Every automatic approval notifies the location's managers by mobile push. Several within an hour are batched: the first is sent at once, and later ones within the hour go into a single follow-up. All of them are also listed in the evening digest (push + email). | PM decisions 2026-11-17; policy N4 |
| **BR-14** | Open offers are cancelled automatically when:<br>• a manager edits, deletes, reassigns or unpublishes the shift (UC-8, `shift_changed`);<br>• hand-offs are turned off for the location (UC-7, `location_disabled`);<br>• the account's feature flag is turned off (section 13, `feature_disabled`).<br>Offerers and any takers are told their shifts are unchanged. | PM decisions 2026-11-17 |
| **BR-15** | Managers are told in advance about offers nobody has taken, by **push and email**: a daily digest at 19:00 location time covering the next 36 h, plus an immediate alert for offers under 4 h from expiry that weren't in a digest (UC-6). Times are PROPOSED. | PM decisions 2026-11-17; interview 01 lines 10 and 20; policy N3 |
| **BR-16** | **Minors.** Workers get a new optional `birth_date` and an "18 or older" tick, both visible to managers and admins only (section 14).<br>• A worker under 18 on the shift date can **give away** their shifts but can't **take** hand-offs (BR-2h); managers keep assigning them directly, as today.<br>• **Turning a location on:** a manager must confirm that every worker under 18 has a birth date entered (UC-7). That covers existing staff.<br>• **Adding a worker while hand-offs are on:** the manager must enter a birth date or tick "18 or older". A worker with neither is not eligible to take (BR-2h). | Policy C7; L5 |
| **BR-17** | **No self-approval.** Nobody can approve or decline a hand-off they offered or took.<br>• In manual mode, the approval request goes to the location's other managers and to account admins.<br>• If nobody else can approve, the offerer is warned when making the offer (UC-1), and an unapproved request expires (BR-7).<br>• Automatic mode is unaffected, because the system approves. | PM decision 2026-11-17; policies C1, C2; v0.4 review R3 |

**Difference from today's app:** when a manager assigns a shift directly, going over the weekly limit is only a **warning** (`app/src/schedule.js` lines 71–73). For hand-offs it makes the coworker ineligible. That's intentional: interview 01 line 20 ("it should stop them going into overtime"), SUP-4465, and policy C4.

## 7. Notifications
Managers get alerts by **mobile push and email**; there is no web inbox in v1. Emails repeat the push text and add the full details or list. ShiftNest already sends transactional email: password-reset emails are the subject of SUP-4418 and SUP-4491.

| When | Who | Channel | Example text (≤ 90 chars, local time with day) |
|---|---|---|---|
| Offer created | Eligible coworkers | Push (urgent if the shift starts within 24 h, otherwise batched) + in-app list | "A Sat Nov 28, 1:00–9:00 PM barista shift is up for grabs. Tap to take it." |
| Approved automatically | Managers | Push (batched) + listed in the evening digest | "Diego M. now works Keisha T.'s Sat Nov 28, 1:00–9:00 PM shift. Approved automatically." |
| Taken (manual mode) | Managers and admins who can approve (not the offerer or taker; BR-17) | Push + email; approve in the manager mobile app | "Diego M. wants to take Keisha T.'s Sat Nov 28 shift. Approve or decline." |
| Taken (manual mode) | Offerer | Push | "Diego M. took your Sat Nov 28 shift. Waiting for your manager." |
| Approved | Offerer + taker | Push | "Approved: your Sat Nov 28 shift is now Diego M.'s." / "You're on Sat Nov 28, 1:00–9:00 PM." |
| Declined | Offerer + taker | Push | "Not approved. Your Sat Nov 28 shift is still yours." |
| Evening digest | Managers | Push + email (full list) | "2 offered shifts in the next 36 hours have no taker yet. Tap to review." |
| Short-notice alert | Managers | Push + email | "Nobody has taken Keisha T.'s Sat 1:00 PM shift. The offer ends at 11:00 AM." |
| Approval reminder (manual mode) | Managers and admins who can approve (BR-17) | Push + email | "Approve or decline Diego M.'s request before 11:00 AM." |
| Offerer reminder | Offerer | Push | "Nobody has taken your Sat Nov 28 shift yet. It's still yours." |
| Expired | Offerer (+ managers, taker) | Push | "Nobody could take your Sat Nov 28 shift in time. It's still yours." |
| Shift changed by manager | Offerer + taker | Push | "Your manager changed your Sat Nov 28 shift, so your offer was cancelled." |
| Hand-offs turned off at the location | Offerer + taker | Push | "Giving away shifts was turned off at your store. Your Sat shift is still yours." |
| Feature turned off | Offerer (+ taker) | Push | "Giving away shifts is paused. Your Sat Nov 28 shift is still yours." |

Names use first name + last initial (policies P1, P3). Wording follows `policy-ux-writing`: "give away" and "take", never "transfer" or "marketplace".

**Copy note: sick leave (legal; review by Nadia Haddad and Marco Rossi before beta).** Many paid-sick-leave laws bar employers from requiring a worker to find their own replacement. Copy, help text and empty states must:
- never present "Give away a shift" as the way to call in sick;
- never say or imply that the worker has to find cover;
- when nobody can take a shift, say "Let your manager know", not "Find someone";
- if a "can't come / sick" path exists or is added, keep it separate from giving a shift away.

## 8. Acceptance criteria (Given / When / Then)
1. **Weekly limit (BR-2e).** Given a coworker scheduled for 36 h with a 40 h limit, when a 6 h shift is offered, then they are not shown as eligible and can't take it.
2. **Lower personal limit (BR-2e).** Given a coworker with a 24 h limit scheduled for 16 h, when an 8 h shift is offered, then they are eligible. When a 9 h shift is offered, they are not.
3. **Overnight overlap (BR-2d).** Given a coworker working 22:00–06:00 starting Wednesday:
   - when a Thursday 05:00–11:00 shift is offered, they are not eligible;
   - when a Thursday 06:00–14:00 shift is offered, they are eligible (touching times don't overlap).
4. **Role (BR-2b).** Given a shift with role "baker", then coworkers without the baker role are not shown.
5. **Re-check at take (UC-2).** Given an OFFERED shift, when a coworker who has since picked up an overlapping shift taps "Take", then the take is refused with the reason, and the status stays OFFERED.
6. **First take wins (BR-3).** Given two eligible coworkers tap "Take" at the same moment, then exactly one ends up as taker. The other sees "This offer is no longer available", and exactly one `handoff.taken` event is logged.
7. **Offerer stays responsible (BR-5, manual mode).** Given status TAKEN, when the schedule is viewed or a clock-in report runs, then the shift is still assigned to the offerer.
8. **Manual approval moves the shift (BR-6).** Given manual mode, status TAKEN and the taker still eligible, when the manager approves in the manager mobile app, then the shift is assigned to the taker, and `handoff.approved` is logged with `initiated_by = employee` and `approval_mode = manual`.
9. **Manual approval blocked (BR-6).** Given manual mode, status TAKEN and the taker now over their weekly limit, when the manager opens the request, then "Approve" is disabled and the reason is shown.
10. **Expiry (BR-7).** Given a shift starting at 15:00 with an open offer, when it reaches 13:00 without approval, then:
    - the status is EXPIRED;
    - the offerer is told the shift is still theirs;
    - `handoff.expired` is logged.
11. **Too late to offer (BR-1).** Given a shift starting in 3 h, then "Give away this shift" isn't available.
12. **Privacy (BR-9).** Given any screen or notification shown to a worker, then no other worker's phone number, hours, birth date or note is visible.
13. **Event log (NFR-1, NFR-2).** For every state change in section 5 and every settings change in UC-7, exactly one event is written, in the same transaction as the change.
14. **Automatic approval (UC-3A).** Given automatic mode and an eligible coworker, when they tap "Take", then:
    - the shift is assigned to them immediately and the status is APPROVED;
    - `handoff.taken` and `handoff.approved` (`approval_mode = auto`, `actor_type = system`) are written in one transaction;
    - the offerer, the taker and the managers are notified.
15. **Automatic approval never over the limit (BR-2e).** Given automatic mode and a coworker whose hours would go over their limit, when they tap "Take", then the take is refused and nothing is approved.
16. **Manager notification batching (BR-13).** Given automatic mode and three hand-offs approved at one location within an hour, then the first push is sent at once, the next two are combined into one follow-up, and all three are listed in that evening's digest.
17. **Mode change (UC-7).** Given a request TAKEN under manual mode, when the manager switches the location to automatic, then that request still waits for the manager, and the next take is approved automatically.
18. **Minor can't take (BR-2h).** Given a worker who is 17 on the shift date, then they are not shown as eligible and can't take. Given a worker who turns 18 before the shift date, then they are eligible.
19. **Minor can still give away (BR-16).** Given a 17-year-old worker, when they offer their own shift, then the offer is created normally.
20. **Activation needs the minors confirmation (BR-16, UC-7).** Given a location without the confirmation, when a manager tries to turn hand-offs on, then they must confirm first, and `location.handoff_settings_changed` records who confirmed and when.
21. **Manager change cancels the offer (BR-14).** Given an OFFERED or TAKEN shift, when the manager changes its start time, then:
    - the offer is CANCELLED with `cancel_reason = shift_changed`;
    - the schedule shows the manager's change;
    - the offerer and any taker are notified;
    - exactly one `handoff.cancelled` event is logged.

    The same holds for delete, reassign and unpublish.
22. **Evening digest (BR-15).** Given two untaken offers at a location for shifts starting tomorrow, when it's 19:00 location time, then the managers get one push and one email listing both. Given nothing to report, no digest is sent.
23. **Short-notice alert (BR-15).** Given an offer made at 11:00 for a 16:00 shift (expiry 14:00), then the managers get a push and an email at once, because expiry is under 4 h away and the offer wasn't in a digest.
24. *(Removed in v0.4: minimum rest.)*
25. **Kill switch (section 13).** Given open offers in an account, when `handoff.enabled` is turned off, then:
    - open offers are CANCELLED with `cancel_reason = feature_disabled`;
    - offerers are told their shifts are still theirs;
    - approved hand-offs are not changed.
26. **Race (section 5).** Given a TAKEN request in manual mode, when the offerer cancels and the manager approves at the same moment, then only the first committed change applies, and exactly one event is logged.
27. **New worker without age info (BR-16).** Given a location with hand-offs on, when a manager adds a worker, then they can't save without a birth date or the "18 or older" tick. Given an existing worker with neither (e.g. imported), then that worker is not shown as eligible and can't take.
28. **Location turned off (BR-14, UC-7).** Given open offers at a location, when a manager turns hand-offs off there, then:
    - every open offer at that location is CANCELLED with `cancel_reason = location_disabled`;
    - offerers and takers are notified;
    - offers at the account's other locations are not affected.
29. **Source of every schedule change (NFR-9).** Given an approved hand-off and a manager's edit of another shift after publishing, then the warehouse shows the first change with `source = handoff` and the second with `source = manager_edit`.
30. **No self-approval (BR-17).** Given manual mode and a shift lead with manager rights who took a shift, when they open the request, then:
    - Approve and Decline are disabled, with "Someone else has to approve this";
    - the request is sent to the location's other managers and to account admins;
    - no approval event ever has `actor_user_id` equal to `from_worker_id` or `to_worker_id`.
31. **Nobody else can approve (BR-17).** Given manual mode, an offerer who is the location's only manager, and no other account admin, when they offer a shift, then they see "Nobody else can approve this. Ask an admin." If it's taken and nobody approves, it expires at the normal time (BR-7).

## 9. Decisions and proposed defaults
| Topic | v0.4 position | Status | Evidence for the exact value? |
|---|---|---|---|
| Approval | Automatic when eligible, manager notified; manual mode as a location setting | **PM decided** (both modes kept) | Mixed. Customers asked for approval (churn lines 5 and 13; SUP-4453, SUP-4465). "Or at least see it" (interview 01 line 20) supports notify-only. CrewCal offers both modes (`crewcal.md` line 13). |
| Overtime | Over the weekly limit = not eligible; no further overtime logic | **PM decided** | Yes: interview 01 line 20; SUP-4465 |
| Manager channels | Push + email; manual approvals in the manager mobile app (reusing WX-212); no web inbox | **PM decided** | WX-212 is 60% done (`backlog.csv` line 6); transactional email exists (SUP-4418, SUP-4491) |
| Minimum rest | Removed from v1; affected locations excluded from the rollout | **PM decided** | — |
| Minors | `birth_date` + "18 or older" tick; under-18s can't take; activation confirmation; new workers need one or the other | **PM decided**; Legal to confirm (L5) | The data model has no such field today (`app/src/schedule.js` line 6; `app/data/seed.json` workers) |
| Shift changed or location switched off | Cancel open offers | **PM decided** | — |
| Self-approval | Not allowed; manual-mode requests go to other managers and admins (BR-17) | **PM decided** | — |
| Outcome metric | Count manager-made after-publish edits only; tag every change with its source | **PM asked for a proposal**; this is it (section 12) | Definition in `company/metrics.md` line 10 |
| Offer and expiry timing | Offers until 4 h before start; expiry 2 h before start | Proposed | **No.** Placeholders; validate with Marco and 3–5 managers |
| Manager digest | Evening (**PM decided**); 19:00 / 36 h window / 4 h short-notice: proposed | Partly | Evenings are when managers sort out coverage ("Sunday nights are my coverage night", interview 01 line 10); the exact hour isn't evidenced |
| Offerer note retention | 90 days after the final state | Proposed | No; Kenji to confirm |

**Minors: options considered for the new field**

| Option | Pros | Cons | Choice |
|---|---|---|---|
| **`birth_date`, plus an "18 or older" tick for adults** | Correct on any shift date, and supports v2 age bands. The tick spares managers from entering adults' birth dates. | Sensitive personal data; needs privacy review (P6) | **Chosen** |
| Yes/no `is_minor` flag only | Simplest | Goes stale on the 18th birthday; can't support age bands | Not chosen |
| Age band (under 16 / 16–17 / 18+) | Supports v2 rules | Also goes stale | Not chosen |
| Import from the payroll provider | No manual entry | Depends on Integrations and each provider | Later |

## 10. Legal and regulatory review
ShiftNest and its customers are fictional, but these are real US legal areas. This is not legal advice. Each row is a question for **Nadia Haddad (Legal)**, or Kenji Mori where noted.

| # | Area | v0.4 position | Question for Legal | Needed before |
|---|---|---|---|---|
| **L1** | Overtime (federal weekly overtime; some states, e.g. California, also have daily overtime) | BR-2e: over the weekly limit = not eligible. Accepted for v1: no workweek-boundary split, no hours from other locations, no daily overtime (BR-11). | Is that acceptable for beta and GA? Is a ShiftNest account always one employer (e.g. franchises)? | GA |
| **L2** | Rest between shifts ("clopening"; e.g. Seattle, Oregon, Chicago, NYC, Philadelphia set minimum rest, often with consent and premium pay) | **Not in v1.** Locations under such rules stay out of the rollout (section 13). | Which of our customers' locations are affected and which values apply? Is "not eligible" enough, or do we need consent + premium? Do rest rules count shifts at other locations of the same employer? | Enabling those locations (needs a later version) |
| **L3** | Predictive scheduling: the voluntary-swap exemption | Explicit offer and take, timestamps and `initiated_by = employee` are logged | Is the in-app record enough written documentation? Does automatic approval, with no explicit employer approval, change that? | Enabling predictive-scheduling locations |
| **L4** | Manager changes after approval | A normal employer-initiated edit, as today; before approval it cancels the offer (BR-14) | Confirm premium-pay treatment of a manager change made after approval. Must we show anything to the manager? | GA |
| **L5** | Child labour (federal rules for 14–15-year-olds; state rules for 16–17-year-olds) | BR-16: birth date or "18 or older" tick; under-18s can't take; activation confirmation; new workers must have one of the two | Is that enough for v1? Which age-band rules for v2? | Beta |
| **L6** | Paid sick leave (no requirement to find a replacement) | Copy note, section 7 | Review copy, help text and empty states | Beta |
| **L7** | Record keeping | Events kept ≥ 3 years, append-only (NFR-3, NFR-4) | Is 3 years enough everywhere we operate? Is the admin export (policy C6) required at GA? | GA |
| **L8** | Employee privacy (e.g. California's privacy law covers employee data) | IDs only in events; birth date and age tick visible to managers and admins only | (Kenji) Legal-retention basis for deletion requests; handling and retention of birth dates; names in the 3-year log after a worker is deleted | Beta |

## 11. Policy check
| Policy | How this spec complies | Concern |
|---|---|---|
| C1 Record every change | NFR-1: shift, from, to, time, actor, `initiated_by`, `approval_mode`, `cancel_reason` | — |
| C2 Voluntary means documented | BR-12; the offer and the take are explicit actions in the product; BR-17 keeps the approver separate from the people involved | L3 |
| C3 Both workers consent | The taker must tap "Take" (UC-2) | — |
| C4 Overtime visible before approval | BR-2e makes over-limit coworkers ineligible, checked at the take, so no approval, automatic or manual, can go over the limit | L1 (known limitations) |
| C5 Notice windows | Hand-offs are employee-initiated; manager changes after approval are employer edits, as today | Harbor Foods needs premium help later (Slack line 13); L4 |
| C6 Retention and export | NFR-4: 3 years; export later | L7 |
| C7 Minors | BR-2h, BR-16 (including workers added later) | L5 |
| P1, P3 Coworker visibility | BR-9; notifications use first name + last initial | — |
| P2 No reason required | BR-8 | — |
| P4 Analytics events | IDs only (NFR-5) | — |
| P6 New data fields | `birth_date`, the "18 or older" tick and the offerer note have a stated purpose and retention (section 14, BR-8) | Kenji to confirm (L8) |
| N1, N3, N4 Notifications | BR-10, BR-13, BR-15: managers are told by push **and** email before anything expires | Depends on the Android push fix WX-210; managers who only use the web can't approve in manual mode (section 16) |

## 12. Success metrics
**Why the outcome metric changed in v0.4.** Today every change to a published schedule is made by a manager by hand. That's the coverage-chaos number: about 5.2 edits per location per week. With this feature, an approved hand-off also changes the published schedule. If the warehouse counted hand-offs as "edits", a feature that works would make the number go **up**, and the beta would look like a failure. So:
- **Outcome metric:** count only edits made by managers. This should go **down**.
- **Watch metric:** the total of manager edits plus hand-offs, to see whether changes moved into the app or simply grew.

Every schedule change now records its source (NFR-9).

There's no evidence yet to set numeric targets. **Phase 1 of the rollout sets the baselines.** Until then, "success" means beating matched control accounts while every guardrail holds.

**Riskiest assumption** (with automatic approval as the default): *coworkers take offered shifts before they expire, and managers trust automatic approvals.* Phase 1 is judged mainly on **fill rate, expiry rate and switches to manual mode**.

| Metric | Definition (source) | Baseline | Target | Type |
|---|---|---|---|---|
| **Manager-made after-publish edits per location per week** | Schedule changes after publishing with `source = manager_edit` ÷ active locations (warehouse) | ≈ 5.2. Today every after-publish edit is manager-made (`weekly-metrics.csv`, weeks of Oct 19 – Nov 9: 5.16–5.25). | Lower than matched control | **Outcome** |
| Total after-publish changes per location per week | Manager edits + approved hand-offs (warehouse) | ≈ 5.2 (same) | Watch: flat means changes moved into the app; a rise means people change more | Watch |
| Share of after-publish changes made by hand-off | approved hand-offs ÷ total after-publish changes | 0 | Grows | Leading |
| Fill rate | approved ÷ offered (events) | New | Set after phase 1 | **Phase-1 decision metric** |
| Expiry rate | expired ÷ offered (events) | New | Set after phase 1 | **Phase-1 decision metric** |
| Switches to manual mode | Locations changing to manual (settings events) | — | Watch | **Phase-1 decision metric** (trust) |
| Time to fill | Median of `approved.occurred_at − offered.occurred_at` (events) | Not measurable today (`company/metrics.md`) | Set after phase 1 | Leading |
| Adoption | % of activated locations with ≥ 1 offer per week (events) | New | Set after phase 1 | Leading |
| **Guardrail:** no-show rate | Warehouse | ≈ 3.1% (same weeks: 2.97–3.23%) | Not worse than control | Guardrail |
| **Guardrail:** hand-offs approved over the limit | `to_worker_week_hours_after` > limit (events) | — | **0** | Guardrail |
| **Guardrail:** minors taking hand-offs | Events joined with `birth_date` | — | **0** | Guardrail |
| **Guardrail:** self-approvals | Approval events whose `actor_user_id` equals `from_worker_id` or `to_worker_id` (events) | — | **0** | Guardrail |
| **Guardrail:** event integrity | State changes reconciled daily against events (NFR-8) | — | **100%** | Guardrail |
| Support load | Tickets tagged hand-off (Support) | — | Watch | Signal |
| Lagging | Monthly logo churn 2.6% → 2.0% (Q1 OKR, `company/strategy.md`); worker WAU rate ≈ 41%, excluding the week of Oct 12 (analytics outage, Slack line 71) | — | Not provable in a beta | Lagging |

Events, source tagging and dashboards: Lena Fischer (section 16).

## 13. Rollout plan
How ShiftNest rolls out features to part of the customer base isn't documented in this repo. The only guidance is the spec template: "Flag, beta cohort, events to instrument, kill switch, success/stop criteria" (`templates/spec.md` line 42). **This plan is a proposal. Confirm the flag tooling and the mobile release process with Priya and Raj.**

**13.1 Controls**
| Control | Level | Who changes it | What it does |
|---|---|---|---|
| `handoff.enabled` feature flag | Account | ShiftNest staff | Turns the feature on for an account. It's server-side, so the mobile apps react without a new release. **Turning it off is the kill switch:** entry points are hidden and open offers are cancelled (`feature_disabled`, AC 25). |
| Location activation | Location | Manager or admin (UC-7) | Turns hand-offs on per location, after the minors confirmation. Lets us include some of an account's locations but not others, e.g. leave out a Seattle store. Turning it off cancels the location's open offers (AC 28). |
| Approval mode | Location | Manager or admin (UC-7) | Automatic (default) or manual |
| Minimum app version | Global | Engineering | Coworkers on app versions without the feature aren't notified or counted as eligible. Offering also needs the new version. |

**13.2 Phases**
| Phase | Who | Length | Entry criteria | Exit criteria |
|---|---|---|---|---|
| **0. Internal** | ShiftNest test accounts | 1 week | WX-215 fixed; WX-212 approval screen finished; manager email works; all acceptance criteria pass in staging | Event integrity 100%; no S1/S2 bugs open |
| **1. Closed beta** | About 20 Pro accounts with 3–12 locations (PROPOSED size), hand-picked, plus matched control accounts. Start with current customers who asked for this: Casa Verde, Bao Down, Tandoor Express, Greenleaf Grocers, FitHub Studios (support tickets), and Daybreak Coffee's non-Seattle locations. Mix of automatic and manual mode. | 3–4 weeks | Phase 0 passed. WX-210 shipped and Android push delivery back to ≈ 97% (its August level, Slack line 54). Minors confirmation done per location. Source tagging live in the warehouse (NFR-9). Support briefed ≥ 1 week ahead (`team.md` line 27). L5, L6 and L8 answered. **No locations under rest or predictive-scheduling rules.** | All guardrails held. Fill rate, expiry rate, time to fill and switches to manual measured, and GA targets set from them. |
| **2. Open beta** | Any Pro or Business account with 2+ locations can opt in through Customer Success. Predictive-scheduling locations join once L3 is answered. Locations under rest rules stay out (L2; minimum rest isn't in v1). | 4 weeks | Phase 1 exit met; targets set | Beta beats matched control on manager-made edits per location; guardrails held; targets met |
| **3. GA** | All Pro and Business accounts, except locations under rest rules. Starter is opt-in (off by default), because single-location owners don't need it (interview 04 line 9). | — | Phase 2 exit met; L1, L4 and L7 answered; Legal and Privacy sign-off | — |

**13.3 Stop criteria**
- **Kill switch, any phase:**
  - any hand-off approved over a worker's limit;
  - any minor taking a hand-off;
  - any hand-off approved by its own offerer or taker;
  - events missing or duplicated in the daily reconciliation;
  - a security or privacy incident.
- **Pause (no new accounts):**
  - no-show rate in beta accounts rises above control;
  - expiry rate stays high, meaning coworkers aren't taking offers. The threshold is set after phase 1.

**13.4 Communications**
- **Support (Grace Liu):** help article, macros and known limitations, at least 1 week before each phase.
- **Product Marketing (Owen Murphy):** launch tier; the name "Give away a shift".
- **Sales (Tom Reyes):** talk track that doesn't promise cross-location pickup, swaps, reversal or an audit export.
- **Managers of activated locations:** in-app announcement and email.

## 14. Non-functional requirements: event log and data
The goal is a trustworthy record of every hand-off step and settings change, stored now and exportable later (policy C6). No export UI in v1.

| ID | Requirement |
|---|---|
| **NFR-1** | Every state change in section 5, every reminder or digest entry (UC-6), and every settings change (UC-7) writes **one** event to an append-only log. |
| **NFR-2** | The event is written in the **same transaction** as the change: no change without an event, and no event without a change. In automatic mode, the take, the reassignment and both events are one transaction. |
| **NFR-3** | Events are never updated or deleted by the application. |
| **NFR-4** | Events are kept for at least **3 years** (C6; L7). |
| **NFR-5** | Events carry **IDs only**: no names, phone numbers, birth dates or free text (P4, P6). Names are joined in at export time. |
| **NFR-6** | Each event has a `schema_version`. Events can be queried by account, location, date range and worker. |
| **NFR-7** | Storage: write to Platform's shared `audit_events` table if it's ready (Slack line 20). If not, use a Workforce table with the same fields and migrate later. |
| **NFR-8** | A daily job reconciles state changes against events. Any mismatch alerts engineering; it's a stop criterion (13.3). |
| **NFR-9** | **Every change to a published schedule records its source:** `manager_edit` or `handoff`, plus the `handoff_id` for hand-offs. The warehouse exposes the source, so the outcome metric can count manager-made edits only (section 12). |

**Hand-off event fields**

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
| `to_worker_id` | ID; empty until taken | New worker (C1) |
| `actor_user_id`, `actor_type` | ID; `worker` / `manager` / `system` | Who did it (C1) |
| `initiated_by` | `employee` | Voluntary change, documented (C2) |
| `approval_mode` | `auto` / `manual`; empty before approval | Whether a person or the system approved (C1) |
| `cancel_reason` | `by_offerer` / `shift_changed` / `location_disabled` / `feature_disabled` | Why an offer was cancelled |
| `reminder_type` | `offerer` / `digest` / `short_notice` / `approval` | Which reminder was sent (UC-6) |
| `status_from`, `status_to` | `OFFERED` → `TAKEN` | The state transition |
| `to_worker_week_hours_after` | `38.0` | Proves the limit was respected (C4) |
| `client` | `ios` / `android` / `web` / `system` | Diagnoses platform problems |
| `schema_version` | `1` | Lets the schema change safely later |

**Settings events** (`location.handoff_settings_changed`): `event_id`, `occurred_at`, `account_id`, `location_id`, `actor_user_id`, `setting` (`enabled`, `approval_mode`, `minors_confirmed`), `old_value`, `new_value`, `schema_version`.

**New data fields (policy P6)**

| Field | Where | Purpose | Who can see it | Retention |
|---|---|---|---|---|
| `birth_date` | Worker profile | Age on a shift date, for child-labour eligibility (BR-16) | Managers and admins of the account; never coworkers | While the worker is on the account; deleted when they're removed, unless Legal says longer (L8) |
| `is_18_or_older` (tick) | Worker profile | Lets a manager confirm an adult without entering a birth date (BR-16) | Managers and admins | Same as `birth_date` |
| `minors_confirmed_by`, `minors_confirmed_at` | Location settings | Shows a manager confirmed that birth dates were entered for workers under 18 | Managers and admins | As long as the location exists; changes are logged |
| Schedule-change `source` | Schedule change records | Separates manager edits from hand-offs (NFR-9) | Internal analytics | Same as schedule history |
| Offerer note | Offer record | Context for the manager | Managers only | 90 days after the final state (BR-8, PROPOSED) |

Analytics events for the success metrics are a separate stream, IDs only (P4). `company/metrics.md` reserves `shift_swap_*` names; confirm the naming with Lena.

## 15. Flagged concerns
| # | Concern | Raised by | Owner | Resolution | Status |
|---|---|---|---|---|---|
| 1 | Minors couldn't be checked (C7) | policy-compliance | Nadia Haddad | `birth_date` / "18 or older" tick; under-18s can't take (BR-16) | Proposed; L5 |
| 2 | No minimum rest between shifts | spec-review v0.2 (legal) | Nadia Haddad | Out of v1; locations under rest rules excluded from the rollout | PM decision; L2 |
| 3 | Weekly hours counted by start week and per location; no daily overtime | spec-review v0.2 (legal) | Nadia Haddad + Sam Okoro | Accepted known limitation (PM decision) | Accepted risk; L1 |
| 4 | The feature must not read as "find your own replacement" when sick | spec-review v0.2 (legal) | Nadia Haddad + Marco Rossi | Copy note (section 7) | Open until the copy review; L6 |
| 5 | Change-history export (C6) isn't in v1 | policy-compliance | Nadia Haddad | Deferred | Open; L7 |
| 6 | No retention period for the offerer's note (P6) | policy-privacy | Kenji Mori | 90 days after the final state (BR-8) | Proposed |
| 7 | Managers weren't warned before an untaken offer expired (N3) | policy-ux-writing | Marco Rossi | Evening digest + short-notice alert, push + email (BR-15) | Resolved; timings to confirm |
| 8 | Shift changed while an offer was open was undefined | spec-review v0.2 | Sam Okoro | Offer cancelled (BR-14, UC-8) | Resolved |
| 9 | No metrics or rollout plan | spec-review v0.2 | PM + Lena Fischer | Sections 12 and 13 | Resolved; numeric targets after phase 1 |
| 10 | Workers added after the minors confirmation were treated as 18+ | spec-review v0.3 | PM | Birth date or "18 or older" tick required when adding; neither = not eligible (BR-16, AC 27) | Resolved |
| 11 | Outcome metric could count hand-offs as edits | spec-review v0.3 | Lena Fischer | Count manager-made edits only; source tag on every change (section 12, NFR-9) | Resolved; Lena to implement |
| 12 | Switching a location off left open offers undefined | spec-review v0.3 | Sam Okoro | Cancel with `location_disabled` (BR-14, AC 28) | Resolved |
| 13 | Manager web inbox assumed but not documented | spec-review v0.3 | Priya Nair | No web inbox: push + email; approvals in the manager mobile app, reusing WX-212 | Resolved (PM decision) |
| 14 | Names unavailable in the 3-year log after a worker is deleted | spec-review v0.3 | Kenji Mori + Raj Patel | Keep minimal identity for the retention period (proposed) | Open; L8 |
| 15 | Approval and settings permissions undefined (incl. shift leads) | spec-review v0.3 | Raj Patel + PM | Define roles; enforce on the server | Open |
| 16 | A shift lead could approve a hand-off they offered or took | spec-review v0.4 | PM | Nobody can approve their own hand-off (BR-17, AC 30–31) | Resolved |

## 16. Open questions and dependencies on other teams
| Question / ask | Who | Blocks |
|---|---|---|
| Legal questions L1–L7 (section 10) | Nadia Haddad | See the "Needed before" column |
| L8: retention basis for employee data, birth dates, names in the 3-year log | Kenji Mori | Beta |
| Managers who use only the web app can't approve in manual mode (approval is on mobile). Is that acceptable for v1, or should the email link to a simple approve page? | PM + Marco | Phase 1 |
| Can WX-212 (time-off approvals, 60% done) take a second request type, and when does it finish? | Ana Lima + Priya Nair | Phase 0 |
| Can our email channel (used today for password resets) send notification emails to managers, with unsubscribe and per-location time zones? | Wei Zhang | Phase 0 |
| Source tag on schedule changes (NFR-9) and the warehouse field; analytics event names; beta dashboard; matched control; sample size | Lena Fischer | Phase 1 |
| Confirm the 4 h / 2 h / 19:00 / 36 h timings | PM + Marco + 3–5 managers | Beta |
| Who owns the worker profile (`birth_date`, "18 or older" tick) and the clock-in kiosk / attendance? | Daniel Okafor | Beta |
| Feature-flag tooling; `audit_events` date and schema fit; permissions (who approves, who changes settings, incl. shift leads) | Raj Patel + Priya Nair | Phase 0 |
| Does payroll export show the new assignee after a hand-off? Plans for Fair Workweek premium tooling | Integrations pod | Phase 1 |
| Beta account list; what may be promised to prospects, incl. Harbor Foods | Aisha Karim + Tom Reyes | Phase 1 |
| Effort and dates | Priya Nair | Planning |
