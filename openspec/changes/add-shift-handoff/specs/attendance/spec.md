## MODIFIED Requirements

### Requirement: No-show detection
A shift with no clock-in within 30 minutes of its start SHALL be reported as a no-show for the worker assigned to the shift at its start time. After an approved hand-off, that is the coworker who took the shift. While a hand-off is waiting for manual approval, it is still the offerer.

(Previously: the rule didn't say which assignee counts, because assignments only changed by manager edits. Swaps arranged outside ShiftNest left the original worker flagged, e.g. SUP-4423: "our clock-in report flagged a no-show for her".)

#### Scenario: Nobody clocks in
- **GIVEN** a shift assigned to Keisha T. starting at 09:00
- **WHEN** nobody clocks in for it by 09:30
- **THEN** the clock-in report flags a no-show for Keisha T.

#### Scenario: After an approved hand-off
- **GIVEN** Keisha T.'s 09:00 shift, handed off to Diego M. and approved the day before
- **WHEN** nobody clocks in by 09:30
- **THEN** the no-show is flagged for Diego M., not Keisha T.

#### Scenario: Hand-off still waiting for approval (AC 7)
- **GIVEN** Keisha T.'s 09:00 shift, taken by Diego M. in manual mode and not yet approved
- **WHEN** nobody clocks in by 09:30
- **THEN** the no-show is flagged for Keisha T.
