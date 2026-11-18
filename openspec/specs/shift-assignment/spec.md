# Shift Assignment Specification

## Purpose
How the system checks whether a worker can be assigned to a shift, and how it counts shift and weekly hours. These checks run when a manager assigns a shift.

> **Practice baseline.** Reconstructed from the code that exists today: `app/src/schedule.js` and `app/test/schedule.test.js`. It describes current behavior, including a known gap with overnight shifts. That gap is fixed by the change `fix-overnight-shift-overlap` (WX-215).

## Requirements

### Requirement: Shift duration and overnight shifts
The system SHALL treat a shift whose end time is earlier than, or equal to, its start time as running past midnight into the next day. It SHALL compute the shift's length in hours accordingly.

#### Scenario: Daytime shift
- **GIVEN** a shift from 09:00 to 17:00
- **WHEN** its duration is computed
- **THEN** it is 8 hours

#### Scenario: Overnight shift
- **GIVEN** a shift from 22:00 to 06:00
- **WHEN** its duration is computed
- **THEN** it is 8 hours

### Requirement: Weekly hours
The system SHALL compute a worker's weekly hours as the sum of the durations of every shift assigned to them in the schedule's week. An overnight shift SHALL count in full toward the week of its start date.

#### Scenario: Two shifts in one week
- **GIVEN** a worker assigned an 8-hour day shift and an 8-hour overnight shift in the same week
- **WHEN** their weekly hours are computed
- **THEN** the result is 16 hours

### Requirement: Role match
The system MUST block assigning a worker to a shift whose role is not one of the worker's roles.

#### Scenario: Worker lacks the role
- **GIVEN** a shift with role "baker" and a worker whose roles are only "barista"
- **WHEN** a manager assigns the worker to the shift
- **THEN** the assignment is blocked with the error "<name> is not trained for role "baker""

### Requirement: Unavailable dates
The system MUST block assigning a worker to a shift on a date the worker is marked unavailable.

#### Scenario: Worker unavailable that day
- **GIVEN** a worker marked unavailable on 2026-11-26
- **WHEN** a manager assigns them a shift on 2026-11-26
- **THEN** the assignment is blocked with the error "<name> is unavailable on 2026-11-26"

### Requirement: Overlapping shifts
The system MUST block assigning a worker to a shift that overlaps another shift already assigned to them. Two shifts on the same date overlap when each one starts before the other ends.

#### Scenario: Daytime overlap
- **GIVEN** a worker assigned 09:00–17:00 on Monday
- **WHEN** a manager assigns them 13:00–21:00 on the same Monday
- **THEN** the assignment is blocked with an "Overlaps <name>'s shift …" error

#### Scenario: Shifts that only touch
- **GIVEN** a worker assigned 09:00–13:00 on Monday
- **WHEN** a manager assigns them 13:00–17:00 on the same Monday
- **THEN** the assignment is allowed

### Requirement: Weekly hour limit is a warning for managers
When a manager assigns a shift that would take a worker over their weekly hour limit, the system SHALL show a warning, and it SHALL NOT block the assignment.

#### Scenario: Assignment over the limit
- **GIVEN** a worker with a 40-hour limit who is already scheduled for 36 hours
- **WHEN** a manager assigns them a 6-hour shift
- **THEN** the assignment succeeds
- **AND** the manager sees the warning "<name> would be at 42h this week (limit 40h) — overtime"

### Requirement: Schedule conflict report
The system SHALL list every pair of overlapping shifts held by the same worker across the whole schedule, so the manager can see conflicts.

#### Scenario: Conflict listed
- **GIVEN** a worker holding two overlapping shifts in the schedule
- **WHEN** the schedule is loaded
- **THEN** the pair of shift IDs appears in the schedule's conflict list
