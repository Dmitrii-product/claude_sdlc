## ADDED Requirements

### Requirement: Age information
A worker's profile SHALL have an optional `birth_date` and an optional "18 or older" tick. Both MUST be visible only to the account's managers and admins, never to coworkers. They are used only to decide whether a worker may take hand-offs (`shift-handoff`). They MUST be deleted when the worker is removed from the account, unless Legal requires longer (L8). [BR-16, policies C7, P1, P6]

#### Scenario: Coworker can't see age
- **GIVEN** a worker with a birth date on their profile
- **WHEN** a coworker views them in any list
- **THEN** no birth date or age is shown

### Requirement: Age information required while hand-offs are on
While hand-offs are on for a location, a manager adding a worker to that location MUST enter a birth date or tick "18 or older" before saving. [BR-16]

#### Scenario: New worker without age info (AC 27)
- **GIVEN** a location with hand-offs on
- **WHEN** a manager adds a worker without a birth date and without the "18 or older" tick
- **THEN** the worker can't be saved until one of the two is entered
