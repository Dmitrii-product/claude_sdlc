# Schedule Editing Specification

## Purpose
How managers change a schedule after publishing it, and how those changes are recorded for analytics.

> **Practice baseline (mock).** There is no real spec for this area in the repo. It's reconstructed from the following sources:
> - `CLAUDE.md`: "there is no in-app way to swap or give away a shift … the manager edits the schedule by hand";
> - the "Post-publish edits per location" definition in `company/metrics.md` line 10;
> - the support tickets in `inbox/research/`.
>
> Confirm it with the manager web app owners before relying on it.

## Requirements

### Requirement: Managers edit published schedules
A manager SHALL be able to change a published shift's time, role, location or assignee, delete it, or unpublish the schedule. Assignee changes MUST pass the checks in the `shift-assignment` spec.

#### Scenario: Manager reassigns a published shift
- **GIVEN** a published shift assigned to Keisha T.
- **WHEN** a manager assigns it to Diego M., who passes the assignment checks
- **THEN** the published schedule shows Diego M. on the shift

### Requirement: Only managers change published assignments
Workers MUST NOT be able to change who is assigned to a published shift. Changes that workers agree among themselves happen outside the product and are entered by a manager.

#### Scenario: Worker can't move their own shift
- **GIVEN** a worker viewing one of their published shifts in the worker app
- **WHEN** they look for a way to give it to someone else
- **THEN** no such action is available

### Requirement: Post-publish change records
Every change to a published schedule SHALL be recorded in the warehouse as a post-publish edit. The "post-publish edits per location" metric is computed from these records.

#### Scenario: Edit counted
- **GIVEN** a published schedule
- **WHEN** a manager changes the start time of one shift
- **THEN** one post-publish edit is recorded for that location and week
