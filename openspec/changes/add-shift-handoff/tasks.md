# Tasks: Add shift hand-offs

Each group maps to a ticket in `work/tickets/` and a Linear issue. The prerequisites outside this change are:
- change `fix-overnight-shift-overlap` (WX-215, DMI-6);
- WX-212 (DMI-5) and WX-210 (DMI-7);
- WX-211 (DMI-38): per-worker "already notified" record and the republish push (needed by task 3.4);
- Platform asks DMI-8, DMI-9 and DMI-10.

## 1. Foundation
- [ ] 1.1 Event log storage, writer and daily reconciliation (WX-301, DMI-19) → `handoff-event-log`
- [ ] 1.2 Manager notification email: templates, local-time sending, unsubscribe (WX-311, DMI-21) → `notifications`
- [ ] 1.3 Design: flows, copy, empty and error states; validate the placeholder timings with 3–5 managers (WX-315, DMI-20) → `shift-handoff` copy requirements, `design.md` D7 and D9
- [ ] 1.4 Feature flag, kill switch and minimum app version (WX-313, DMI-25) → `shift-handoff`: account feature flag, minimum app version

## 2. Core slice (tests the riskiest assumption)
- [ ] 2.1 Worker offers a shift; eligibility API (WX-302, DMI-22) → `shift-handoff`: offering, eligibility, weekly limit, minors, note
- [ ] 2.2 Coworker takes; automatic approval in one transaction; first take wins (WX-303, DMI-26) → `shift-handoff`: taking, automatic approval, offerer stays responsible, status and simultaneous actions

## 3. Offer lifecycle
- [ ] 3.1 Worker notifications, and manager push on automatic approval (WX-304, DMI-28) → `shift-handoff`: hand-off notifications, manager alerts
- [ ] 3.2 Expiry, cancel by offerer, offerer reminder (WX-305, DMI-29) → `shift-handoff`: expiry, offerer cancels, reminders
- [ ] 3.3 A manager's change cancels the open offer (WX-306, DMI-27) → `shift-handoff`: open offers are cancelled
- [ ] 3.4 Use WX-211's per-worker record: mark approved hand-off changes as already notified to the offerer and taker, and add "so your offer was cancelled" to the offerer's republish push when a manager's change cancelled the offer (needs WX-211; extends WX-304 and WX-306; tickets and Linear issues still to be updated; owner Wei Zhang) → `shift-handoff`: hand-off changes aren't announced twice, a manager's change cancels the open offer

## 4. Manager controls
- [ ] 4.1 Location settings: on/off, approval mode, minors confirmation (WX-307, DMI-23) → `shift-handoff`: location activation, approval mode
- [ ] 4.2 Birth date and "18 or older" on worker profiles (WX-308, DMI-24) → `worker-profile`
- [ ] 4.3 Manual approval in the manager mobile app; no self-approval (WX-309, DMI-30) → `shift-handoff`: manual approval, no self-approval
- [ ] 4.4 Evening digest and short-notice alerts (WX-310, DMI-32) → `shift-handoff`: evening digest and short-notice alerts

## 5. Measurement
- [ ] 5.1 Source tag on every published-schedule change (WX-312, DMI-31) → `schedule-editing`
- [ ] 5.2 Beta dashboard, analytics events and matched control group (WX-316, DMI-33) → product spec section 12

## 6. Other teams (tracked outside this change)
- [ ] 6.1 Clock-in owner confirms no-show attribution follows the assignee at shift start (DMI-15) → `attendance`
- [ ] 6.2 Integrations confirms payroll export after a hand-off (DMI-11)

## 7. Close-out
- [ ] 7.1 Every scenario in this change's specs has an automated test, or a recorded manual check in staging
- [ ] 7.2 `openspec validate add-shift-handoff --strict` passes
- [ ] 7.3 After GA, `openspec archive add-shift-handoff`, so the main specs include these requirements
