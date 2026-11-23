## Purpose
A worker who can't work a published shift offers it to eligible coworkers at the same location. The first eligible coworker to take it gets the shift. The hand-off is approved automatically or by a manager; each location's manager chooses which when switching hand-offs on.

The product name is "Give away a shift"; "hand-off" is the internal name. IDs in brackets trace back to spec v0.5 (`work/specs/hand-off-a-shift-spec.md`, git history): BR = business rule, UC = use case, AC = acceptance criterion.

## ADDED Requirements

### Requirement: Account feature flag and kill switch
Hand-offs SHALL be available only for accounts whose `handoff.enabled` flag is on. The mobile apps MUST read the flag from the server, without a new release. Turning the flag off MUST hide every hand-off entry point, and MUST cancel open offers with `cancel_reason = feature_disabled`. [Spec 13.1, BR-14]

#### Scenario: Kill switch with open offers (AC 25)
- **GIVEN** an account with open offers and one already approved hand-off
- **WHEN** ShiftNest staff turn `handoff.enabled` off
- **THEN** the open offers are CANCELLED with `cancel_reason = feature_disabled`
- **AND** each offerer is told their shift is still theirs
- **AND** the approved hand-off is not changed

### Requirement: Minimum app version
Coworkers on app versions without hand-offs MUST NOT be notified of offers or counted as eligible. Offering a shift SHALL require a supported app version. [Spec 13.1]

#### Scenario: Coworker on an old app
- **GIVEN** an eligible coworker whose app version predates hand-offs
- **WHEN** a shift is offered at their location
- **THEN** they aren't notified and aren't counted in the offerer's "who can take it" list

### Requirement: Location activation
Hand-offs SHALL be off at every location by default. A manager or account admin turns them on or off per location, in the manager web app. Before turning hand-offs on, the manager MUST confirm "Every worker under 18 at this location has a birth date entered", and the system MUST store who confirmed and when. [UC-7, BR-16]

#### Scenario: Off by default
- **GIVEN** an account whose `handoff.enabled` flag was just turned on
- **WHEN** a worker at any of its locations opens one of their shifts
- **THEN** "Give away this shift" isn't available until a manager turns hand-offs on for that location

#### Scenario: Activation needs the minors confirmation (AC 20)
- **GIVEN** a location without the minors confirmation
- **WHEN** a manager tries to turn hand-offs on
- **THEN** they must confirm first
- **AND** a `location.handoff_settings_changed` event records who confirmed and when

### Requirement: Approval mode per location
Each location SHALL have an approval mode, **automatic** or **manual**, with no default. The manager MUST choose one when turning hand-offs on for the location, and can change it later. A change of mode MUST apply only to new takes; requests already TAKEN MUST keep the mode they started with. [BR-4, UC-7]

#### Scenario: Mode chosen when switching on
- **GIVEN** a location with hand-offs off
- **WHEN** a manager turns hand-offs on
- **THEN** they must choose "Approve hand-offs automatically" or "I approve each hand-off" before saving; neither option is preselected

#### Scenario: Mode change with a pending request (AC 17)
- **GIVEN** a request TAKEN under manual mode
- **WHEN** the manager switches the location to automatic
- **THEN** that request still waits for a manager
- **AND** the next take at the location is approved automatically

### Requirement: Offering a shift
A worker SHALL be able to offer one of their shifts only if all of these are true:
- hand-offs are on for the location;
- the shift is published and assigned to them;
- the shift starts at least 4 hours from now (PROPOSED);
- the shift has no open offer (OFFERED or TAKEN);
- at least one coworker is eligible.

Creating an offer MUST set its status to OFFERED and set its expiry time. [BR-1, UC-1]

#### Scenario: Offer created
- **GIVEN** a published shift assigned to Keisha T., starting in 2 days, with eligible coworkers
- **WHEN** she taps "Give away this shift" and confirms
- **THEN** an offer with status OFFERED is created
- **AND** in automatic mode she sees "Offered. Still your shift until someone takes it."; in manual mode, "Offered. Still your shift until your manager approves."

#### Scenario: Too late to offer (AC 11)
- **GIVEN** a shift starting in 3 hours
- **WHEN** its worker opens it
- **THEN** "Give away this shift" isn't available, and the app says "It's too close to your shift. Let your manager know."

#### Scenario: Nobody can take it
- **GIVEN** a shift with no eligible coworkers
- **WHEN** its worker tries to give it away
- **THEN** no offer is created, and the app says "Nobody can take this shift right now. Let your manager know."

#### Scenario: One open offer per shift
- **GIVEN** a shift that already has an OFFERED offer
- **WHEN** anyone tries to create a second offer for it
- **THEN** the second offer is refused

### Requirement: Offerer sees who can take the shift
Before confirming an offer, the offerer SHALL see how many coworkers can take the shift right now, each shown as first name, last initial and role. [UC-1, BR-9]

#### Scenario: Offerer sees who can take it
- **GIVEN** a shift that Diego M. and Sofia R. are eligible to take
- **WHEN** its worker taps "Give away this shift"
- **THEN** the app shows "2 coworkers can take this shift" with "Diego M. · barista" and "Sofia R. · barista", and no hours or contact details

### Requirement: Optional note for the manager
The offerer MUST NOT be required to give a reason. They MAY add a note, which SHALL be visible to managers only and deleted 90 days after the offer reaches a final state (PROPOSED; Kenji Mori to confirm). [BR-8, policies P2, P6]

#### Scenario: Offer without a note
- **GIVEN** a worker offering a shift
- **WHEN** they leave the note empty
- **THEN** the offer is created normally

### Requirement: Basic eligibility
A coworker SHALL be eligible to take an offered shift only if all of these are true:
- they work at the shift's location;
- they have the shift's role;
- they aren't marked unavailable that day;
- they aren't the offerer.

The overlap, weekly-limit and age rules below also apply. [BR-2a, BR-2b, BR-2c, BR-2f]

#### Scenario: Role (AC 4)
- **GIVEN** an offered shift with role "baker"
- **WHEN** coworkers' lists are built
- **THEN** coworkers without the baker role aren't shown the offer

#### Scenario: Unavailable that day
- **GIVEN** a coworker marked unavailable on the shift's date
- **WHEN** offers are listed
- **THEN** they aren't shown the offer

### Requirement: No overlapping shifts for takers
A coworker MUST NOT be eligible if the offered shift overlaps any shift already assigned to them, by the `shift-assignment` overlap rule, including shifts that cross midnight. [BR-2d; depends on change `fix-overnight-shift-overlap`]

#### Scenario: Overnight overlap (AC 3)
- **GIVEN** a coworker working 22:00–06:00 starting Wednesday
- **WHEN** a Thursday 05:00–11:00 shift is offered
- **THEN** they aren't eligible
- **AND** when a Thursday 06:00–14:00 shift is offered, they are eligible, because touching times don't overlap

### Requirement: Eligibility is re-checked
Eligibility MUST be recalculated each time the list of offers is shown, when a coworker takes, and at approval. A coworker who no longer qualifies MUST be refused, with the reason. [BR-2, UC-2]

#### Scenario: Re-check at take (AC 5)
- **GIVEN** an OFFERED shift and a coworker who has since picked up an overlapping shift
- **WHEN** that coworker taps "Take this shift"
- **THEN** the take is refused with the reason
- **AND** the status stays OFFERED

### Requirement: Weekly hour limit for hand-offs
A coworker MUST NOT be eligible if taking the shift would put them over their weekly hour limit (40 hours unless a lower limit is set). There is no overtime approval path for hand-offs, unlike direct manager assignment, where going over is only a warning. Hours are counted as described in "How hours are counted for hand-offs". [BR-2e, policy C4, Legal L1]

#### Scenario: Close to the limit (AC 1)
- **GIVEN** a coworker scheduled for 36 hours with a 40-hour limit
- **WHEN** a 6-hour shift is offered
- **THEN** they aren't shown as eligible and can't take it

#### Scenario: Lower personal limit (AC 2)
- **GIVEN** a coworker with a 24-hour limit who is scheduled for 16 hours
- **WHEN** an 8-hour shift is offered
- **THEN** they are eligible
- **AND** when a 9-hour shift is offered, they aren't

#### Scenario: Automatic approval never goes over the limit (AC 15)
- **GIVEN** automatic mode and a coworker whose hours would go over their limit
- **WHEN** they tap "Take this shift"
- **THEN** the take is refused and nothing is approved

### Requirement: How hours are counted for hand-offs
Hours SHALL count toward the week the shift starts in, so an overnight shift counts in full in its start day's week. In v1, hours at the account's other locations and daily overtime are not counted. This is an accepted limitation. [BR-11, Legal L1]

#### Scenario: Overnight shift at the end of the week
- **GIVEN** a coworker with 34 hours this week and a 40-hour limit
- **WHEN** an 8-hour shift from Sunday 22:00 to Monday 06:00 is offered
- **THEN** all 8 hours count toward this week, so they aren't eligible

### Requirement: Minors can't take hand-offs
A worker who is under 18 on the shift date, by their birth date, MUST NOT be eligible to take a hand-off. So MUST a worker with neither a birth date nor the "18 or older" tick (`worker-profile`). A minor SHALL still be able to give away their own shifts, and managers SHALL still assign minors directly under the `shift-assignment` rules, as today. [BR-2h, BR-16, policy C7, Legal L5]

#### Scenario: 17 on the shift date (AC 18)
- **GIVEN** a worker who is 17 on the shift date
- **WHEN** offers are listed
- **THEN** they aren't shown as eligible and can't take
- **AND** a worker who turns 18 before the shift date is eligible

#### Scenario: Minor gives away a shift (AC 19)
- **GIVEN** a 17-year-old worker
- **WHEN** they offer their own shift
- **THEN** the offer is created normally

#### Scenario: Manager still assigns a minor directly
- **GIVEN** a 17-year-old barista with no conflicting shift
- **WHEN** a manager assigns them a barista shift in the schedule
- **THEN** the assignment follows the `shift-assignment` rules, as today

#### Scenario: No age information (AC 27)
- **GIVEN** an existing worker with neither a birth date nor the "18 or older" tick (e.g. imported)
- **WHEN** offers are listed
- **THEN** that worker isn't shown as eligible and can't take

### Requirement: Taking an offered shift
An eligible coworker SHALL take an offer by an explicit action ("Take this shift"); nobody is ever reassigned silently. Before taking, the coworker SHALL see the shift's day, time, role and location, and whose shift it is (first name + last initial). The take MUST set the status to TAKEN and remove the offer from other coworkers' lists. The first valid take MUST win. [UC-2, BR-3, policy C3]

#### Scenario: What the coworker sees
- **GIVEN** Keisha T.'s offered barista shift on Sat Nov 28, 1:00–9:00 PM at Harbor St
- **WHEN** an eligible coworker opens the offer
- **THEN** they see "Sat Nov 28, 1:00–9:00 PM · barista · Harbor St · Keisha T.'s shift" and a "Take this shift" button

#### Scenario: Two coworkers take at once (AC 6)
- **GIVEN** two eligible coworkers
- **WHEN** both tap "Take this shift" at the same moment
- **THEN** exactly one becomes the taker
- **AND** the other sees "This offer is no longer available"
- **AND** exactly one `handoff.taken` event is logged

### Requirement: Offerer stays responsible until approval
Until a hand-off is APPROVED, the shift SHALL stay assigned to the offerer, and the schedule MUST NOT change. [BR-5]

#### Scenario: Pending manual approval (AC 7)
- **GIVEN** manual mode and status TAKEN
- **WHEN** the schedule is viewed or a clock-in report runs
- **THEN** the shift is still assigned to the offerer

### Requirement: Automatic approval
In automatic mode, a take that passes eligibility SHALL be approved by the system in the same transaction as the take. The shift MUST move from offerer to taker in one step, and the status MUST become APPROVED. [UC-3A, BR-4, BR-6]

#### Scenario: Eligible coworker takes (AC 14)
- **GIVEN** automatic mode and an eligible coworker
- **WHEN** they tap "Take this shift"
- **THEN** the shift is assigned to them immediately, with status APPROVED
- **AND** `handoff.taken` and `handoff.approved` (`approval_mode = auto`, `actor_type = system`) are written in one transaction
- **AND** the offerer, the taker and the location's managers are notified

### Requirement: Manual approval
In manual mode, a TAKEN request SHALL wait for a manager's or account admin's decision in the manager mobile app's approval list (the list built for time-off requests, WX-212). The approver MUST see the shift, the offerer, the taker, the taker's role, and the taker's weekly hours after the change. Approve MUST re-check eligibility and move the shift in one step. Decline MUST set the status to DECLINED and leave the shift with the offerer. [UC-3B, BR-6, policy C4]

#### Scenario: Approve moves the shift (AC 8)
- **GIVEN** manual mode, status TAKEN, and a taker who is still eligible
- **WHEN** a manager approves in the manager mobile app
- **THEN** the shift is assigned to the taker
- **AND** `handoff.approved` is logged with `initiated_by = employee` and `approval_mode = manual`

#### Scenario: Approve blocked (AC 9)
- **GIVEN** manual mode, status TAKEN, and a taker who is now over their weekly limit
- **WHEN** the manager opens the request
- **THEN** "Approve" is disabled, the reason is shown, and only "Decline" is possible

#### Scenario: Decline
- **GIVEN** manual mode and status TAKEN
- **WHEN** a manager declines
- **THEN** the status becomes DECLINED and the offerer keeps the shift
- **AND** the offerer and taker are told "Not approved. Your Sat Nov 28 shift is still yours."
- **AND** the offerer can offer the shift again, which creates a new offer

### Requirement: No self-approval
Nobody SHALL approve or decline a hand-off they offered or took. In manual mode, the request MUST go to the location's other managers and to account admins. If nobody else can approve, the offerer MUST be warned when offering, and an unapproved request expires normally. Automatic mode is unaffected. [BR-17, policies C1, C2]

#### Scenario: Shift lead took the shift (AC 30)
- **GIVEN** manual mode and a shift lead with manager rights who took a shift
- **WHEN** they open the request
- **THEN** "Approve" and "Decline" are disabled, with "Someone else has to approve this"
- **AND** the request is sent to the location's other managers and to account admins
- **AND** no approval event ever has `actor_user_id` equal to `from_worker_id` or `to_worker_id`

#### Scenario: Nobody else can approve (AC 31)
- **GIVEN** manual mode, an offerer who is the location's only manager, and no other account admin
- **WHEN** they offer a shift
- **THEN** they see "Nobody else can approve this. Ask an admin."
- **AND** if it's taken and nobody approves, it expires at the normal time

### Requirement: Offer expiry
An offer still OFFERED, or still TAKEN in manual mode, SHALL expire 2 hours before the shift starts (PROPOSED). Expiry MUST set the status to EXPIRED. It MUST tell the offerer that the shift is still theirs, and tell the location's managers (push) and any taker. [BR-7, UC-4]

#### Scenario: Nobody took it in time (AC 10)
- **GIVEN** a shift starting at 15:00 with an open offer
- **WHEN** 13:00 arrives without approval
- **THEN** the status is EXPIRED
- **AND** the offerer is told "Nobody could take your Sat Nov 28 shift in time. It's still yours."
- **AND** the managers, and the taker if someone took it in manual mode, are told the offer expired
- **AND** `handoff.expired` is logged

### Requirement: Offerer cancels
The offerer SHALL be able to cancel an offer that is OFFERED, or TAKEN and not yet approved. Cancelling MUST set the status to CANCELLED with `cancel_reason = by_offerer`. Any taker and the managers MUST be told. [UC-5]

#### Scenario: Cancel after someone took it
- **GIVEN** manual mode and status TAKEN
- **WHEN** the offerer cancels
- **THEN** the status is CANCELLED (`by_offerer`)
- **AND** the taker and the managers are notified

### Requirement: A manager's change cancels the open offer
When a manager edits a shift's time, role or location, deletes it, assigns it to someone else, or unpublishes the schedule while its offer is open, the offer MUST be cancelled with `cancel_reason = shift_changed`. The manager's change MUST be saved as usual. After approval, a manager's change is a normal employer-initiated edit. The offerer MUST get exactly one push about the change and the cancellation. [BR-14, UC-8, Legal L4, WX-211]

#### Scenario: Manager changes the shift (AC 21)
- **GIVEN** an OFFERED or TAKEN shift
- **WHEN** a manager changes its start time
- **THEN** the offer is CANCELLED with `cancel_reason = shift_changed`
- **AND** the schedule shows the manager's change
- **AND** any taker is told "Your manager changed the Sat Nov 28 shift you took, so the offer was cancelled."
- **AND** exactly one `handoff.cancelled` event is logged
- **AND** the same holds for delete, reassign and unpublish

#### Scenario: Cancellation push before WX-211
- **GIVEN** per-worker schedule pushes (WX-211) are not live yet
- **AND** a manager's change to Keisha T.'s Sat Nov 28 shift cancelled her open offer
- **WHEN** notifications are sent
- **THEN** Keisha T. gets the hand-off push "Your manager changed your Sat Nov 28 shift, so your offer was cancelled."

#### Scenario: One push for the change and the cancellation
- **GIVEN** per-worker schedule pushes (WX-211) are live
- **AND** a manager's change to Keisha T.'s Sat Nov 28 shift cancelled her open offer
- **WHEN** the manager republishes the schedule
- **THEN** Keisha T. gets exactly one push, and it says both the new time and that the offer was cancelled, e.g. "Your Sat Nov 28 shift is now 2:00–10:00 PM, so your offer was cancelled."

### Requirement: Turning a location off cancels its open offers
When hand-offs are turned off for a location, every open offer there MUST be cancelled with `cancel_reason = location_disabled`, and offerers and takers MUST be told their shifts are unchanged. [BR-14, UC-7]

#### Scenario: Location turned off (AC 28)
- **GIVEN** open offers at a location
- **WHEN** a manager turns hand-offs off there
- **THEN** every open offer at that location is CANCELLED with `cancel_reason = location_disabled`
- **AND** offerers and takers are notified
- **AND** offers at the account's other locations are not affected

### Requirement: Offer status and simultaneous actions
Each offer SHALL be in exactly one status. OFFERED MAY become TAKEN, CANCELLED or EXPIRED; TAKEN MAY become APPROVED, DECLINED, CANCELLED or EXPIRED. APPROVED, DECLINED, CANCELLED and EXPIRED are final. When two actions race (e.g. cancel and approve, or take and expiry), the first committed change MUST win. The other action MUST get "This offer is no longer available", and MUST change and log nothing. [Spec v0.5 section 5, BR-3]

#### Scenario: No change after a final state
- **GIVEN** an EXPIRED offer
- **WHEN** a coworker tries to take it
- **THEN** they see "This offer is no longer available" and nothing changes

#### Scenario: Cancel and approve at the same moment (AC 26)
- **GIVEN** a TAKEN request in manual mode
- **WHEN** the offerer cancels and a manager approves at the same moment
- **THEN** only the first committed change applies
- **AND** exactly one event is logged

### Requirement: Coworker privacy
In any screen or notification shown to a worker, other workers SHALL appear only as first name + last initial and role. Phone numbers, hours, birth dates and notes MUST NOT be shown. Lock-screen notifications MUST NOT show full names or reasons. [BR-9, policies P1, P3]

#### Scenario: Worker-facing screens (AC 12)
- **GIVEN** any hand-off screen or notification shown to a worker
- **WHEN** it is displayed
- **THEN** no other worker's phone number, hours, birth date or note is visible

### Requirement: Hand-off notifications
The system SHALL notify only the people each step affects, as in the scenarios here and in each step's requirement. Example copy is in `design.md` (D7) and is not binding. Every push MUST say what changed and what to do next, in under 90 characters, with the day and the location's local time. Non-urgent pushes MUST be batched, at most 1 per worker per hour. Offers for shifts starting within 24 hours count as urgent and MUST be sent at once. [Spec v0.5 section 7, BR-10, policies N1, N2, N4]

#### Scenario: Approval notifies only the people involved
- **GIVEN** a hand-off from Keisha T. to Diego M.
- **WHEN** it is approved
- **THEN** only Keisha T., Diego M. and, in automatic mode, the location's managers are notified

#### Scenario: Offer created
- **GIVEN** a new offer
- **WHEN** it is created
- **THEN** only eligible coworkers on a supported app version are notified, by push and in their in-app list

#### Scenario: Taken in manual mode
- **GIVEN** a location in manual mode
- **WHEN** a coworker takes an offer
- **THEN** the people who can approve, never the offerer or taker, get a push and an email
- **AND** the offerer gets a push saying it's waiting for the manager

#### Scenario: Urgent offer
- **GIVEN** an offer for a shift starting in 20 hours
- **WHEN** it is created
- **THEN** eligible coworkers get a push at once, not in a batch

### Requirement: Hand-off changes aren't announced twice
A schedule change made by an approved hand-off SHALL count as already notified to the offerer and the taker, because the approval push told them. A later publish or republish of the schedule MUST NOT notify them about it again. The record of what each worker was told is WX-211's; until WX-211 is live, there is no per-shift republish push to repeat. [WX-211 interaction, `work/decisions/04-wx-211-notification-scope.md`, policies N1, N4]

#### Scenario: Republish after an approved hand-off
- **GIVEN** per-worker schedule pushes (WX-211) are live
- **AND** a hand-off of Keisha T.'s Sat Nov 28 shift to Diego M. was approved, and both got the approval push
- **WHEN** the manager later republishes the schedule with no other change to their shifts
- **THEN** neither Keisha T. nor Diego M. gets a second push about that shift
- **AND** workers whose own shifts changed in that republish are notified as the `notifications` spec says

### Requirement: Manager alerts for automatic approvals
Every automatic approval SHALL notify the location's managers by mobile push. Several approvals within an hour MUST be batched: the first is sent at once, and later ones within that hour go into a single follow-up. All of them MUST also appear in the evening digest. [BR-13, policy N4]

#### Scenario: Three approvals in an hour (AC 16)
- **GIVEN** automatic mode and three hand-offs approved at one location within an hour
- **WHEN** notifications are sent
- **THEN** the first push goes out at once, and the next two are combined into one follow-up
- **AND** all three are listed in that evening's digest

### Requirement: Evening digest and short-notice alerts
Managers SHALL be told about untaken offers in advance, by push and email (`notifications`):
- **Evening digest:** daily at 19:00 location time (PROPOSED). It lists untaken offers for shifts in the next 36 hours, requests waiting for approval, and automatic approvals since the last digest. It MUST NOT be sent when the list is empty.
- **Short-notice alert:** an untaken offer that wasn't in any digest, with expiry under 4 hours away, MUST trigger an immediate alert.

[BR-15, UC-6, policy N3]

#### Scenario: Digest with two untaken offers (AC 22)
- **GIVEN** two untaken offers at a location for shifts starting tomorrow
- **WHEN** it is 19:00 location time
- **THEN** the managers get one push and one email listing both
- **AND** on a day with nothing to report, no digest is sent

#### Scenario: Same-day offer (AC 23)
- **GIVEN** an offer made at 11:00 for a 16:00 shift (expiry 14:00)
- **WHEN** the offer is created
- **THEN** the managers get a push and an email at once

### Requirement: Reminders before expiry
The system SHALL remind the offerer 2 hours before expiry if the offer is still OFFERED: "Nobody has taken your shift yet." In manual mode, it SHALL remind the people who can approve a TAKEN request, 2 hours before expiry, by push and email: "Approve or decline before [time]." [UC-6, policy N3]

#### Scenario: Offerer reminder
- **GIVEN** an OFFERED shift whose offer expires at 13:00
- **WHEN** it is 11:00 and nobody has taken it
- **THEN** the offerer gets "Nobody has taken your Sat Nov 28 shift yet. It's still yours."

### Requirement: Copy is safe for sick leave
Hand-off copy, help text and empty states MUST NOT present giving away a shift as the way to call in sick. They MUST NOT say or imply that a worker has to find their own cover. When nobody can take a shift, the copy SHALL say "Let your manager know", not "Find someone". Any "can't come / sick" path, if one is added, MUST stay separate from giving a shift away. [Spec v0.5 section 7 copy note, Legal L6]

#### Scenario: No eligible coworkers
- **GIVEN** a worker whose shift nobody can take
- **WHEN** the app explains why the offer can't be made
- **THEN** the message says "Let your manager know" and doesn't ask them to find a replacement
