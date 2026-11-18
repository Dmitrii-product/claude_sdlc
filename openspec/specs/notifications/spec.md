# Notifications Specification

## Purpose
Which messages ShiftNest sends to workers and managers, and on which channels.

> **Practice baseline (mock).** Reconstructed from support tickets: SUP-4411, SUP-4442 and SUP-4476 on republish notifications; SUP-4418 and SUP-4491 on password-reset email. Also from the Android push thread in `inbox/slack/slack-export-nov-2026.md`.

## Requirements

### Requirement: Mobile push channel
The notification service SHALL deliver push notifications to the worker and manager mobile apps on iOS and Android.

#### Scenario: Push delivered
- **GIVEN** a worker with the app installed and notifications allowed
- **WHEN** a notification is sent to them
- **THEN** it arrives as a push on their device

### Requirement: Schedule published notification
When a manager publishes or republishes a schedule, the system SHALL send a push to the location's workers saying the schedule was updated.

#### Scenario: Republish after one change
- **GIVEN** a published schedule for a location with 20 workers
- **WHEN** the manager changes one shift and republishes
- **THEN** every worker at the location gets "Your schedule was updated", whether or not their shifts changed (current behavior; WX-211 will change it)

### Requirement: Transactional email
The system SHALL send transactional email for account security. Today that means password-reset emails only.

#### Scenario: Password reset
- **GIVEN** a manager who forgot their password
- **WHEN** they request a reset
- **THEN** they receive a password-reset email
