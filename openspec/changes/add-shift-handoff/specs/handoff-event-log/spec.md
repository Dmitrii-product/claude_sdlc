## Purpose
A trustworthy, append-only record of every hand-off step and every hand-off settings change. It proves who initiated each change (policies C1, C2) and can be exported later (policy C6). IDs in brackets trace back to spec v0.5 (NFR = non-functional requirement).

## ADDED Requirements

### Requirement: One event per state change
Every offer status change, every reminder or digest entry, and every location hand-off settings change SHALL write exactly one event to the hand-off event log. [NFR-1]

#### Scenario: Full lifecycle (AC 13)
- **GIVEN** an offer that goes OFFERED → TAKEN → APPROVED in manual mode
- **WHEN** the log is queried by `handoff_id`
- **THEN** it holds exactly three events: `handoff.offered`, `handoff.taken` and `handoff.approved`

### Requirement: Events are written with the change
Each event MUST be written in the same transaction as the change it records: no change without an event, and no event without a change. In automatic mode, the take, the reassignment and both events (`taken`, `approved`) MUST be one transaction. [NFR-2]

#### Scenario: Write fails
- **GIVEN** an eligible coworker taking a shift in automatic mode
- **WHEN** writing the events fails
- **THEN** the shift isn't reassigned and the status stays OFFERED

### Requirement: Append-only
The application MUST NOT update or delete events. [NFR-3]

#### Scenario: Correction after a mistake
- **GIVEN** an approved hand-off that a manager later reverses by editing the schedule
- **WHEN** the change is saved
- **THEN** the original `handoff.approved` event is unchanged
- **AND** the manager's edit is recorded as a normal schedule change with `source = manager_edit`

### Requirement: Retention
Events SHALL be kept for at least 3 years. [NFR-4, policy C6, Legal L7]

#### Scenario: Two-year-old event
- **GIVEN** a hand-off approved two years ago
- **WHEN** the log is queried for that worker and date
- **THEN** the event is returned

### Requirement: IDs only
Events MUST carry IDs only. They MUST NOT contain names, phone numbers, birth dates or free text (including the offerer's note). Names are joined in when the log is read or exported. [NFR-5, policies P4, P6]

#### Scenario: Offer with a note
- **GIVEN** an offer whose offerer wrote a note for the manager
- **WHEN** `handoff.offered` is written
- **THEN** the event contains no note text and no names

### Requirement: Event fields: event and scope
Each hand-off event SHALL include `event_id`, `event_type`, `occurred_at` (UTC), `handoff_id`, `account_id`, `location_id`, `location_timezone` and `schema_version`. [Spec v0.5 section 14, policy C1]

#### Scenario: Grouping one offer's events
- **GIVEN** an offer that was taken and approved
- **WHEN** its events are read
- **THEN** they share one `handoff_id`, and each has its own `event_id` and a UTC `occurred_at`

### Requirement: Event fields: shift and people
Each hand-off event SHALL include `shift_id`, `shift_start`, `shift_end`, `shift_role`, `from_worker_id`, `to_worker_id` (empty until taken), `actor_user_id` and `actor_type` (`worker`, `manager` or `system`). [Spec v0.5 section 14, policy C1]

#### Scenario: Offer before anyone takes it
- **GIVEN** a new offer
- **WHEN** `handoff.offered` is written
- **THEN** `to_worker_id` is empty, `actor_type = worker` and `actor_user_id` is the offerer

### Requirement: Event fields: decision and safeguards
Each hand-off event SHALL include `status_from`, `status_to`, `approval_mode` (`auto` or `manual`; empty before approval), `cancel_reason`, `reminder_type`, `to_worker_week_hours_after` and `client` (`ios`, `android`, `web` or `system`). [Spec v0.5 section 14, policies C1, C4]

#### Scenario: Automatic approval event
- **GIVEN** an automatic hand-off from Keisha T. to Diego M.
- **WHEN** `handoff.approved` is written
- **THEN** it has `approval_mode = auto` and `actor_type = system`
- **AND** `to_worker_week_hours_after` is at or under Diego M.'s weekly limit

### Requirement: Hand-offs are employee-initiated
Every hand-off event MUST have `initiated_by = employee`, because the offer and the take are explicit worker actions in the product. A manager editing the schedule directly stays employer-initiated, as today. [BR-12, policies C1, C2]

#### Scenario: Manual approval keeps the employee as initiator
- **GIVEN** a hand-off approved by a manager in manual mode
- **WHEN** `handoff.approved` is written
- **THEN** it has `initiated_by = employee` and `actor_type = manager`

### Requirement: Settings events
Every change to a location's hand-off settings SHALL write `location.handoff_settings_changed`. The event has `event_id`, `occurred_at`, `account_id`, `location_id` and `actor_user_id`. It also has `setting` (`enabled`, `approval_mode` or `minors_confirmed`), `old_value`, `new_value` and `schema_version`. [UC-7, NFR-1]

#### Scenario: Approval mode changed
- **GIVEN** a location in automatic mode
- **WHEN** a manager switches it to manual
- **THEN** one `location.handoff_settings_changed` event records `setting = approval_mode`, `old_value = auto`, `new_value = manual` and the manager's ID

### Requirement: Queryable and versioned
Each event MUST have a `schema_version`. The log SHALL be queryable by account, location, date range and worker. [NFR-6]

#### Scenario: Query by worker
- **GIVEN** a worker who offered two shifts and took one in November
- **WHEN** the log is queried for that worker and November
- **THEN** every event where they are `from_worker_id`, `to_worker_id` or `actor_user_id` is returned

### Requirement: Daily reconciliation
A daily job SHALL reconcile offer status changes against the event log. Any mismatch MUST alert engineering. A mismatch is a stop criterion for the rollout. [NFR-8, product spec 13.3]

#### Scenario: Missing event
- **GIVEN** an offer whose status is APPROVED but whose log has no `handoff.approved` event
- **WHEN** the daily reconciliation runs
- **THEN** engineering is alerted with the `handoff_id`
