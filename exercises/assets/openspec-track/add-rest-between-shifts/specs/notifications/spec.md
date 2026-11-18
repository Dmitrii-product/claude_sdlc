## ADDED Requirements

### Requirement: Rest violation alert
When a rest violation is found in a published schedule, the system SHALL send a push to every worker at the location, naming the worker and the two shifts, so a coworker can offer to cover.

#### Scenario: Clopening alert
- **GIVEN** a published schedule where Keisha Thompson has 8.5 hours between Tuesday's close and Wednesday's open
- **WHEN** the violation is detected
- **THEN** every worker at the location gets "Keisha Thompson is on a clopening Tue–Wed. Can you cover Wed 5:30 AM?"
