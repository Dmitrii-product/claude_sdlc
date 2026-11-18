## MODIFIED Requirements

### Requirement: Only managers change published assignments
Workers MUST NOT be able to change who is assigned to a published shift directly. The only exception is an approved hand-off (`shift-handoff`): an eligible coworker takes an offered shift, and the system or a manager approves it.

(Previously: workers had no way to change assignments in the product; changes they agreed among themselves happened outside ShiftNest and were entered by a manager.)

#### Scenario: Worker can't move their own shift
- **GIVEN** a worker viewing one of their published shifts in the worker app
- **WHEN** they look for a way to assign it to a specific person
- **THEN** no such action is available; they can only offer it ("Give away this shift")

#### Scenario: Approved hand-off changes the assignment
- **GIVEN** an offer taken by an eligible coworker in automatic mode
- **WHEN** the system approves it
- **THEN** the published schedule shows the coworker on the shift

### Requirement: Post-publish change records
Every change to a published schedule SHALL be recorded in the warehouse, with its **source**: `manager_edit` or `handoff`. For hand-offs, the record also carries the `handoff_id`. The "manager-made post-publish edits per location" metric MUST count only `source = manager_edit`.

(Previously: every change was recorded as a post-publish edit with no source, so approved hand-offs would have counted as manager edits — NFR-9.)

#### Scenario: Edit counted
- **GIVEN** a published schedule
- **WHEN** a manager changes the start time of one shift
- **THEN** one post-publish change is recorded for that location and week, with `source = manager_edit`

#### Scenario: Two kinds of change (AC 29)
- **GIVEN** an approved hand-off and a manager's edit to another shift after publishing
- **WHEN** the warehouse is queried
- **THEN** the first change has `source = handoff` and the second has `source = manager_edit`
