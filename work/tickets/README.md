# Tickets: Hand off a shift (v1)

- **Spec:**
  - system behavior: [`openspec/changes/add-shift-handoff/`](../../openspec/changes/add-shift-handoff/) (OpenSpec, validated with `openspec validate --strict`);
  - product side (why, metrics, rollout, legal): [`work/specs/hand-off-a-shift-spec.md`](../specs/hand-off-a-shift-spec.md) (v0.6).
  - The spec refs below (UC, BR, AC, NFR) are v0.5 IDs. They're kept in the OpenSpec requirement and scenario names; the mapping is in the product spec, sections 4–8 and 14.
- **Linear project (epic):** [Hand off a shift (v1)](https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7). Milestones = rollout phases (spec section 13).
- **Two-way links:**
  - every Linear issue links to its ticket file here and to the spec;
  - every ticket file links back to its Linear issue.
- **What's in the Linear project:** only the 15 build tickets below. Prerequisites and asks to other teams are separate Linear issues outside the project and its milestones; they're linked from the build tickets as blockers or related issues.
- **Linear labels:** every issue has a **Team** label (who does the work) and one or more **Surface** labels (where the change lands), plus a type (Feature, Improvement, Bug, External ask).
- **Assignee and status:** everything is in Backlog and assigned to the PM, because team members aren't in the Linear workspace (one team, DMI). The suggested owner is in each issue; reassign when people join.
- **Branch links:** GitHub links in Linear point at `main` (moved from `claude/inspiring-ride-ghuyn5` on 2026-11-23, when `main` became the default branch).

## Our pod: build tickets
Ordered so the riskiest assumption ("coworkers take offered shifts in the app before the offer expires") is tested first.

| Ticket | Linear | Title | Team · Surface | Est. | Why that size | Depends on | Spec refs | Suggested owner | Milestone |
|---|---|---|---|---|---|---|---|---|---|
| [WX-301](WX-301-event-log.md) | [DMI-19](https://linear.app/happyfannybear/issue/DMI-19/wx-301-hand-off-event-log-storage-and-daily-reconciliation) | Hand-off event log: storage and daily reconciliation | Workforce · Backend | 5 | New table and writer plus one scheduled job; schema already defined in the spec. | — | NFR-1–NFR-8, section 14 | Sam Okoro | Phase 0 |
| [WX-315](WX-315-design-flows-copy-timings.md) | [DMI-20](https://linear.app/happyfannybear/issue/DMI-20/wx-315-design-hand-off-flows-copy-and-timings) | Design: hand-off flows, copy and timings | Workforce · Design | — | Not pointed (design work). | — | Sections 4, 7, 9; policy-ux-writing | Marco Rossi | Phase 0 |
| [WX-311](WX-311-manager-email-channel.md) | [DMI-21](https://linear.app/happyfannybear/issue/DMI-21/wx-311-email-channel-for-manager-notifications) | Email channel for manager notifications | Workforce · Notifications, Backend | 3 | Reuses the existing sender; new templates, time-zone scheduling and unsubscribe. | — | Section 7; BR-15 | Wei Zhang | Phase 0 |
| [WX-302](WX-302-worker-offers-a-shift.md) | [DMI-22](https://linear.app/happyfannybear/issue/DMI-22/wx-302-worker-offers-a-shift-to-eligible-coworkers) | Worker offers a shift to eligible coworkers | Workforce · Worker app, Backend | 8 | New API and mobile offer screens; eligibility reuses `app/src/schedule.js` once WX-215 is fixed. | WX-215, WX-301 | UC-1; BR-1, BR-2a–f, BR-8, BR-9; NFR-1 | Sam Okoro (API, eligibility) + Ana Lima (worker app) | Phase 0 |
| [WX-303](WX-303-take-with-automatic-approval.md) | [DMI-26](https://linear.app/happyfannybear/issue/DMI-26/wx-303-coworker-takes-an-offered-shift-automatic-approval) | Coworker takes an offered shift (automatic approval) | Workforce · Worker app, Backend | 8 | Concurrency (two people taking at once), transactional reassignment and the taker screens on mobile. | WX-302 | UC-2, UC-3A; BR-3, BR-4, BR-5, BR-6, BR-12; NFR-2 | Sam Okoro + Ana Lima | Phase 0 |
| [WX-304](WX-304-handoff-notifications.md) | [DMI-28](https://linear.app/happyfannybear/issue/DMI-28/wx-304-hand-off-notifications-for-workers-and-manager-push-on) | Hand-off notifications for workers, and manager push on automatic approval | Workforce · Notifications, Worker app | 5 | New templates and batching rules on the existing notification service. | WX-303, WX-210 | Section 7; BR-10, BR-13 | Wei Zhang (+ Ana Lima) | Phase 0 |
| [WX-305](WX-305-expiry-cancel-reminder.md) | [DMI-29](https://linear.app/happyfannybear/issue/DMI-29/wx-305-offer-expiry-cancel-by-offerer-and-offerer-reminder) | Offer expiry, cancel by offerer, and offerer reminder | Workforce · Worker app, Backend | 5 | A scheduler for expiry and reminders, plus a cancel action on mobile. | WX-303 | UC-4, UC-5, UC-6 (offerer reminder); BR-7 | Sam Okoro + Ana Lima | Phase 0 |
| [WX-306](WX-306-manager-change-cancels-offer.md) | [DMI-27](https://linear.app/happyfannybear/issue/DMI-27/wx-306-a-managers-change-to-a-shift-cancels-its-open-offer) | A manager's change to a shift cancels its open offer | Workforce · Manager web, Backend | 3 | Hooks into the existing schedule-edit paths plus one cancel event. | WX-302 | UC-8; BR-14 (`shift_changed`) | Sam Okoro + Jonas Weber | Phase 0 |
| [WX-307](WX-307-location-settings.md) | [DMI-23](https://linear.app/happyfannybear/issue/DMI-23/wx-307-location-settings-turn-hand-offs-onoff-and-choose-approval-mode) | Location settings: turn hand-offs on/off and choose approval mode | Workforce · Manager web, Backend | 5 | One web page, two settings, the cancel-on-disable job and settings events. | WX-301, Platform: roles | UC-7; BR-4, BR-14 (`location_disabled`), BR-16 | Jonas Weber (manager web) + Sam Okoro | Phase 0 |
| [WX-308](WX-308-minors.md) | [DMI-24](https://linear.app/happyfannybear/issue/DMI-24/wx-308-minors-birth-date-or-18-or-older-on-workers-under-18s-cant-take) | Minors: birth date or "18 or older" on workers; under-18s can't take | Workforce · Manager web, Backend | 5 | Two profile fields with validation plus one eligibility rule. | Daniel: owners + sign-off | BR-16, BR-2h | Jonas Weber + Sam Okoro (depends on who owns the worker profile) | Phase 0 |
| [WX-309](WX-309-manual-approval-mobile.md) | [DMI-30](https://linear.app/happyfannybear/issue/DMI-30/wx-309-manual-approval-in-the-manager-mobile-app-with-no-self-approval) | Manual approval in the manager mobile app, with no self-approval | Workforce · Manager mobile, Backend, Notifications | 8 | Extends the WX-212 approval screen; approve/decline, the self-approval rule and two notifications. | WX-212, WX-303, WX-307, WX-311, Platform: roles | UC-3B; BR-4 (manual), BR-6, BR-17 | Ana Lima (manager mobile) + Sam Okoro | Phase 0 |
| [WX-310](WX-310-manager-digest-and-alerts.md) | [DMI-32](https://linear.app/happyfannybear/issue/DMI-32/wx-310-manager-evening-digest-and-short-notice-alerts-push-email) | Manager evening digest and short-notice alerts (push + email) | Workforce · Notifications, Backend | 5 | A scheduled job per location time zone plus two templates. | WX-305, WX-311 | UC-6; BR-15 | Wei Zhang | Phase 0 |
| [WX-313](WX-313-feature-flag-kill-switch.md) | [DMI-25](https://linear.app/happyfannybear/issue/DMI-25/wx-313-feature-flag-kill-switch-and-minimum-app-version) | Feature flag, kill switch and minimum app version | Workforce · Backend, Worker app | 3 | Wiring an existing or Platform flag, the cancel job and a version check. | Platform: feature flags | Section 13.1; BR-14 (`feature_disabled`) | Sam Okoro + Ana Lima | Phase 0 |
| [WX-312](WX-312-schedule-change-source.md) | [DMI-31](https://linear.app/happyfannybear/issue/DMI-31/wx-312-tag-every-schedule-change-with-its-source-manager-edit-or-hand) | Tag every schedule change with its source (manager edit or hand-off) | Workforce · Backend, Data & analytics | 3 | One field on change records plus the warehouse mapping. | WX-303 | NFR-9; section 12 | Sam Okoro + Lena Fischer | Phase 1 |
| [WX-316](WX-316-beta-dashboard.md) | [DMI-33](https://linear.app/happyfannybear/issue/DMI-33/wx-316-beta-dashboard-analytics-events-and-control-group) | Beta dashboard, analytics events and control group | Data · Data & analytics | 3 | The event log and the source tag already provide the data. | WX-312 | Section 12 | Lena Fischer | Phase 1 |

**Total: 69 points** (WX-315 not pointed).
At the team's average pace (29 points per 40 engineer-days), this is several sprints, and much of it is mobile work for Ana, the only mobile engineer (spec v0.4 review, R1).

## Prerequisites (existing Workforce backlog, outside the project)
"Needed by" is the rollout phase whose entry criteria need it done (spec 13.2), not a Linear milestone.

| Ticket | Linear | Title | Team · Surface | Est. | Owner | Needed by |
|---|---|---|---|---|---|---|
| WX-215 | [DMI-6](https://linear.app/happyfannybear/issue/DMI-6/wx-215-overnight-shifts-not-flagged-as-overlapping) | Overnight shifts not flagged as overlapping | Workforce · Backend | needs estimate | Sam Okoro | Phase 0 |
| WX-212 | [DMI-5](https://linear.app/happyfannybear/issue/DMI-5/wx-212-manager-mobile-approve-time-off-requests-finish) | Manager mobile: approve time-off requests (finish) | Workforce · Manager mobile | 5 | Ana Lima | Phase 0 |
| WX-210 | [DMI-7](https://linear.app/happyfannybear/issue/DMI-7/wx-210-migrate-android-push-to-the-new-fcm-api) | Migrate Android push to the new FCM API | Workforce · Notifications, Worker app | 11 | Wei Zhang + Ana Lima | Phase 1 |

## Asks for other teams (Linear label "External ask", outside the project)
The Team label is the team we're asking; the issue stays assigned to the PM, who owns the follow-up.

| Linear | Ask | Who | Team · Surface | Blocks | Needed by |
|---|---|---|---|---|---|
| [DMI-8](https://linear.app/happyfannybear/issue/DMI-8/platform-raj-patel-audit-events-q1-date-and-fit-for-hand-off-events) | `audit_events`: Q1 date, fit for our fields, retention, names after deletion | Raj Patel (Platform) | Platform · Backend | related to WX-301 (fallback exists) | Phase 0 |
| [DMI-9](https://linear.app/happyfannybear/issue/DMI-9/platform-raj-patel-per-account-feature-flags) | Per-account feature flags | Raj Patel (Platform) | Platform · Backend | WX-313 | Phase 0 |
| [DMI-10](https://linear.app/happyfannybear/issue/DMI-10/platform-raj-patel-roles-who-can-approve-hand-offs-and-change-settings) | Roles: who can approve and change settings (shift leads?) | Raj Patel (Platform) | Platform · Backend | WX-307, WX-309 | Phase 0 |
| [DMI-11](https://linear.app/happyfannybear/issue/DMI-11/integrations-payroll-export-picks-up-the-new-assignee-after-a-hand-off) | Payroll export picks up the new assignee | Integrations pod | Integrations · Payroll export | — (beta check) | Phase 1 |
| [DMI-12](https://linear.app/happyfannybear/issue/DMI-12/legal-nadia-haddad-legal-review-for-hand-offs-l1-l7) | Legal review L1–L7 | Nadia Haddad (Legal) | Legal · Non-product | beta / GA gates | Phase 1 |
| [DMI-13](https://linear.app/happyfannybear/issue/DMI-13/privacy-kenji-mori-privacy-review-birth-dates-retention-names-in-the) | Privacy review L8 | Kenji Mori (Privacy) | Security & Privacy · Non-product | beta gate | Phase 1 |
| [DMI-14](https://linear.app/happyfannybear/issue/DMI-14/vp-product-daniel-okafor-owners-for-worker-profile-and-clock-in-kiosk) | Owners for worker profile and clock-in; scope sign-off | Daniel Okafor | Leadership · Non-product | WX-308 | Phase 0 |
| [DMI-15](https://linear.app/happyfannybear/issue/DMI-15/clock-in-owner-tbd-no-shows-follow-the-new-assignee-after-a-hand-off) | No-shows follow the new assignee | Clock-in owner (TBD) | Team TBD · Clock-in kiosk | — (beta check) | Phase 1 |
| [DMI-16](https://linear.app/happyfannybear/issue/DMI-16/cs-aisha-karim-closed-beta-pick-20-accounts-and-a-control-group) | Beta accounts and control group; call Blue Fin Poke | Aisha Karim (CS) | Customer Success · Non-product | — | Phase 1 |
| [DMI-17](https://linear.app/happyfannybear/issue/DMI-17/support-grace-liu-help-article-macros-and-known-limitations-before-the) | Help article, macros, known limitations | Grace Liu (Support) | Support · Non-product | — | Phase 1 |
| [DMI-18](https://linear.app/happyfannybear/issue/DMI-18/gtm-tom-reyes-owen-murphy-naming-launch-tier-and-what-not-to-promise) | Naming, launch tier, what not to promise | Tom Reyes, Owen Murphy | GTM · Non-product | — | Phase 1 |

## Not ticketable yet (ambiguous in the spec)
- **Permissions:** who counts as a manager or admin who can approve, including shift leads. Waiting on DMI-10. Affects WX-307 and WX-309.
- **Timings:** 4 h / 2 h / 19:00 / 36 h are placeholders. Waiting on WX-315. Affects WX-305 and WX-310.
- **Managers who only use the web app** can't approve in manual mode. This is an open question in spec section 16, not a ticket.
- **Email channel:** whether it can send notification emails. Answered in WX-311 first.
- **Worker profile owner:** decides who builds WX-308. Waiting on DMI-14.
