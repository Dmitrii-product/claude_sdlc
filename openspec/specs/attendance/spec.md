# Attendance Specification

## Purpose
How workers clock in for shifts, and how no-shows are detected.

> **Practice baseline (mock).** This area belongs to another team, and the owner is still to be confirmed (Linear DMI-14, DMI-15). Reconstructed from the "No-show rate" definition in `company/metrics.md` line 11 and from SUP-4423.

## Requirements

### Requirement: Clock-in
A worker SHALL be able to clock in for a shift assigned to them at the location's clock-in kiosk.

#### Scenario: Clock in on time
- **GIVEN** a worker assigned a shift starting at 09:00
- **WHEN** they clock in at the kiosk at 08:55
- **THEN** the clock-in is recorded against that shift

### Requirement: No-show detection
A shift with no clock-in within 30 minutes of its start SHALL be reported as a no-show for the worker assigned to the shift.

#### Scenario: Nobody clocks in
- **GIVEN** a shift assigned to Keisha T. starting at 09:00
- **WHEN** nobody clocks in for it by 09:30
- **THEN** the clock-in report flags a no-show for Keisha T.
