## MODIFIED Requirements

### Requirement: Overlapping shifts
The system MUST block assigning a worker to a shift that overlaps another shift already assigned to them, or that starts less than 10 hours after another of their shifts ends. Two shifts on the same date overlap when each one starts before the other ends.

#### Scenario: Daytime overlap
- **GIVEN** a worker assigned 09:00–17:00 on Monday
- **WHEN** a manager assigns them 13:00–21:00 on the same Monday
- **THEN** the assignment is blocked with an "Overlaps <name>'s shift …" error

#### Scenario: Shifts that only touch
- **GIVEN** a worker assigned 09:00–13:00 on Monday
- **WHEN** a manager assigns them 13:00–17:00 on the same Monday
- **THEN** the assignment is allowed

#### Scenario: Clopening
- **GIVEN** a worker assigned 13:00–21:00 on Tuesday
- **WHEN** a manager assigns them 05:30–13:30 on Wednesday
- **THEN** the manager is warned appropriately about the short rest

## ADDED Requirements

### Requirement: Rest violations in the conflict report
The system SHALL add rest violations to the schedule's conflict list by extending `allConflicts()` in `app/src/schedule.js` to compare each pair of a worker's shifts.

#### Scenario: Rest violation listed
- **GIVEN** a schedule where a worker has less than 10 hours between two shifts
- **WHEN** the schedule is loaded
- **THEN** the violation is shown in the conflict list quickly and clearly

## REMOVED Requirements

### Requirement: Weekly hour limit is a warning for managers
**Reason:** Replaced by the rest-period check, which protects workers from overwork more directly.

**Migration:** None needed.
