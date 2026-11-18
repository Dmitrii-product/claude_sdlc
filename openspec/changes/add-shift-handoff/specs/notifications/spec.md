## ADDED Requirements

### Requirement: Manager notification email
The system SHALL be able to send notification emails to managers, alongside the mobile push, using the existing transactional email channel. Each email MUST repeat the push text and add the full details or list. It MUST be sent at the location's local time, and MUST include an unsubscribe option. [WX-311, spec v0.5 section 7, policy N3]

#### Scenario: Digest by email
- **GIVEN** a manager of a location in the America/Los_Angeles time zone
- **WHEN** the hand-off evening digest is due at 19:00 local time
- **THEN** they receive a push and an email at 19:00 Los Angeles time
- **AND** the email lists every item, with the same headline as the push

#### Scenario: Unsubscribe
- **GIVEN** a manager who unsubscribed from hand-off emails
- **WHEN** a digest is due
- **THEN** they get the push only
