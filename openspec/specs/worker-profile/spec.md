# Worker Profile Specification

## Purpose
What ShiftNest stores about each worker, and who can see it.

> **Practice baseline (mock).** Reconstructed from the following sources:
> - the worker data shape in `app/src/schedule.js` line 6 and `app/data/seed.json`;
> - policy P1 in `.claude/skills/policy-privacy/SKILL.md`.
>
> The owning team is still to be confirmed (Linear DMI-14).

## Requirements

### Requirement: Worker record
Each worker SHALL have a name, one or more roles, a weekly hour limit, and a list of dates they are unavailable.

#### Scenario: Worker with two roles
- **GIVEN** a worker created with roles "barista" and "shift_lead"
- **WHEN** a manager opens their profile
- **THEN** both roles are shown and either can be used for assignment

### Requirement: Weekly hour limit
Each worker's weekly hour limit SHALL default to 40 hours, and a manager MAY set a lower limit.

#### Scenario: Part-time limit
- **GIVEN** a part-time worker
- **WHEN** a manager sets their limit to 24 hours
- **THEN** the `shift-assignment` checks use 24 hours for that worker

### Requirement: Coworker visibility
A worker SHALL see coworkers only by first name and last initial, role, and shifts at the same location. They MUST NOT see coworkers' phone numbers, emails, wage rates, hour totals or availability reasons.

#### Scenario: Coworker list
- **GIVEN** a worker viewing who works on Saturday
- **WHEN** the list is shown
- **THEN** each coworker appears as, for example, "Diego M. · barista", with no contact details or hours
