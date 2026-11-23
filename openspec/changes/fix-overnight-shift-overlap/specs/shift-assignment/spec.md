## MODIFIED Requirements

### Requirement: Overlapping shifts
The system MUST block assigning a worker to a shift that overlaps another shift already assigned to them. Overlap SHALL be computed on each shift's actual start and end date-times. A shift that runs past midnight therefore overlaps a next-day shift that starts before it ends. Shifts that only touch (one ends exactly when the other starts) do not overlap.

(Previously: there was no rule for shifts that cross midnight, and the implementation compared shifts on the same date only, so overnight double bookings were missed — WX-215.)

#### Scenario: Daytime overlap
- **GIVEN** a worker assigned 09:00–17:00 on Monday
- **WHEN** a manager assigns them 13:00–21:00 on the same Monday
- **THEN** the assignment is blocked with an "Overlaps <name>'s shift …" error

#### Scenario: Overnight shift overlaps an early next-day shift
- **GIVEN** a worker assigned 22:00–06:00 starting Tuesday
- **WHEN** a manager assigns them 05:30–13:30 on Wednesday
- **THEN** the assignment is blocked with an "Overlaps <name>'s shift …" error

#### Scenario: Overnight shift overlaps an evening shift on the same date
- **GIVEN** a worker assigned 22:00–06:00 starting Monday
- **WHEN** a manager assigns them 18:00–23:00 on the same Monday
- **THEN** the assignment is blocked with an "Overlaps <name>'s shift …" error
- **AND** the schedule conflict report lists the pair

#### Scenario: Overnight shift followed by a touching shift
- **GIVEN** a worker assigned 22:00–06:00 starting Tuesday
- **WHEN** a manager assigns them 06:00–14:00 on Wednesday
- **THEN** the assignment is allowed

#### Scenario: Shifts that only touch
- **GIVEN** a worker assigned 09:00–13:00 on Monday
- **WHEN** a manager assigns them 13:00–17:00 on the same Monday
- **THEN** the assignment is allowed
