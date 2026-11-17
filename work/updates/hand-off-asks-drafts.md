# Hand-off: message drafts to colleagues

Short drafts for Slack or email, with links to their Linear issues.
- Spec: `work/specs/hand-off-a-shift-spec.md` (v0.5)
- Ticket index: `work/tickets/README.md`
- Linear project: https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7

---

**Priya (EM)**
Hey Priya, the hand-off spec is at v0.5, and it's sliced into tickets in Linear: https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7

Before I promise any dates (Harbor Foods included), could the team estimate them? My worry is Ana: she already has ~26 points queued, and the biggest new pieces are hers:
- https://linear.app/happyfannybear/issue/DMI-22/wx-302-worker-offers-a-shift-to-eligible-coworkers
- https://linear.app/happyfannybear/issue/DMI-26/wx-303-coworker-takes-an-offered-shift-automatic-approval
- https://linear.app/happyfannybear/issue/DMI-30/wx-309-manual-approval-in-the-manager-mobile-app-with-no-self-approval

Can we look at what moves out of her queue? Also, do we have feature-flag tooling, or is that a Platform ask? https://linear.app/happyfannybear/issue/DMI-9/platform-raj-patel-per-account-feature-flags

**Ana**
Hi Ana, for manual approvals I'd like to reuse your time-off approval screen instead of building a new one: https://linear.app/happyfannybear/issue/DMI-30/wx-309-manual-approval-in-the-manager-mobile-app-with-no-self-approval

Could WX-212 take a second request type, and roughly when will it be done? https://linear.app/happyfannybear/issue/DMI-5/wx-212-manager-mobile-approve-time-off-requests-finish

**Wei**
Hi Wei, two things for hand-offs:
1) Can our email (the one that sends password resets) also send manager notifications, e.g. a daily digest at 7pm local time, with unsubscribe? https://linear.app/happyfannybear/issue/DMI-21/wx-311-email-channel-for-manager-notifications
2) What's your best guess for the Android push migration? The beta waits on it. https://linear.app/happyfannybear/issue/DMI-7/wx-210-migrate-android-push-to-the-new-fcm-api

Your other two tickets are the notifications and the digest:
- https://linear.app/happyfannybear/issue/DMI-28/wx-304-hand-off-notifications-for-workers-and-manager-push-on
- https://linear.app/happyfannybear/issue/DMI-32/wx-310-manager-evening-digest-and-short-notice-alerts-push-email

**Sam**
Hey Sam, hand-offs check eligibility with the same overlap logic, so the overnight bug needs fixing first. Can we get it into the next sprint? https://linear.app/happyfannybear/issue/DMI-6/wx-215-overnight-shifts-not-flagged-as-overlapping

I'd also like 20 minutes with you on the eligibility rules (weekly limit, under-18s, pending takes, two people taking at once). They're in these two:
- https://linear.app/happyfannybear/issue/DMI-22/wx-302-worker-offers-a-shift-to-eligible-coworkers
- https://linear.app/happyfannybear/issue/DMI-26/wx-303-coworker-takes-an-offered-shift-automatic-approval

**Jonas**
Hi Jonas, two small web pieces for hand-offs:
- a location settings page (on/off, approval mode): https://linear.app/happyfannybear/issue/DMI-23/wx-307-location-settings-turn-hand-offs-onoff-and-choose-approval-mode
- a birth date or "18 or older" field on the worker profile: https://linear.app/happyfannybear/issue/DMI-24/wx-308-minors-birth-date-or-18-or-older-on-workers-under-18s-cant-take

No inbox needed. Does the worker profile live in our app or another team's? Rough size?

**Marco**
Hey Marco, could you take the hand-off flows (offer, take, approve on mobile, empty states)? https://linear.app/happyfannybear/issue/DMI-20/wx-315-design-hand-off-flows-copy-and-timings

Two specific asks:
1) Wording that's safe for sick leave. We can't imply workers must find their own cover; let's review it with Nadia.
2) Could you check two timings with 3–5 managers: offers close 4h before the shift, and an evening digest at 7pm. Do they feel right?

**Lena**
Hi Lena, for the hand-off beta I need:
1) Every schedule change after publishing tagged as a manager edit or a hand-off, so we can count only manager edits: https://linear.app/happyfannybear/issue/DMI-31/wx-312-tag-every-schedule-change-with-its-source-manager-edit-or-hand
2) A beta dashboard and a matched control group: https://linear.app/happyfannybear/issue/DMI-33/wx-316-beta-dashboard-analytics-events-and-control-group

Is ~20 accounts for 3–4 weeks enough to see a difference? And are you OK renaming the `shift_swap_*` events?

**Raj (Platform)**
Hi Raj, I've put three asks for Platform in Linear:
1) `audit_events`: will it be ready in Q1, and can it take our ~22 fields with 3-year retention? https://linear.app/happyfannybear/issue/DMI-8/platform-raj-patel-audit-events-q1-date-and-fit-for-hand-off-events
2) Per-account feature flags: do we have them? https://linear.app/happyfannybear/issue/DMI-9/platform-raj-patel-per-account-feature-flags
3) Roles: who counts as a manager who can approve, are shift leads included? Nobody may approve their own hand-off. https://linear.app/happyfannybear/issue/DMI-10/platform-raj-patel-roles-who-can-approve-hand-offs-and-change-settings

**Integrations PM**
Hi, a question from Workforce: once a worker hands off a shift and it's approved, will payroll export pick up the new person? Does it read the schedule or the clock-ins? I want to make sure nobody gets paid for a shift they didn't work. https://linear.app/happyfannybear/issue/DMI-11/integrations-payroll-export-picks-up-the-new-assignee-after-a-hand-off

**Nadia (Legal)**
Hi Nadia, we're building in-app shift hand-offs and I'd like your eyes on a few things before the beta. I've listed them with checkboxes and grouped them by when we need the answer: https://linear.app/happyfannybear/issue/DMI-12/legal-nadia-haddad-legal-review-for-hand-offs-l1-l7

The two most urgent:
1) Under-18s can't take hand-offs; we'd require a birth date or an "18+" tick for each worker. Is that enough for now?
2) Sick leave: we don't want it to look like workers must find their own cover. Could you review the wording?

Could we do 30 minutes?

**Kenji (Privacy)**
Hi Kenji, the hand-off feature adds a birth date (or an "18+" tick) to worker profiles, visible to managers only. Questions on retention, names in our 3-year change log after a worker is deleted, and a 90-day note retention are here: https://linear.app/happyfannybear/issue/DMI-13/privacy-kenji-mori-privacy-review-birth-dates-retention-names-in-the

**Daniel (VP Product)**
Hi Daniel, the hand-off spec is at v0.5 and in Linear: https://linear.app/happyfannybear/project/hand-off-a-shift-v1-8104bf4001f7

Three things from you: https://linear.app/happyfannybear/issue/DMI-14/vp-product-daniel-okafor-owners-for-worker-profile-and-clock-in-kiosk
1) Who owns the worker profile and the clock-in kiosk? I need both teams for this.
2) I'd rather not commit dates, Harbor Foods included, until Priya estimates. Ana is our bottleneck.
3) Are you OK with the beta plan: ~20 Pro accounts, with Seattle/Portland-type locations out until Legal answers?

**Aisha (CS)**
Hi Aisha, we're planning a closed beta for shift hand-offs. Would you help pick ~20 Pro accounts? I'd start with the ones who asked in tickets: Casa Verde, Bao Down, Tandoor Express, Greenleaf, FitHub, and Daybreak minus Seattle. Also, Blue Fin Poke said they'd come back if we built this. Worth a call when we're closer? https://linear.app/happyfannybear/issue/DMI-16/cs-aisha-karim-closed-beta-pick-20-accounts-and-a-control-group

**Grace (Support)**
Hi Grace, heads-up: shift hand-offs are coming, with a closed beta maybe in Q1 (dates TBD). You'll get at least a week's notice, a draft help article and a list of known limitations. Anything you'd want from us early? https://linear.app/happyfannybear/issue/DMI-17/support-grace-liu-help-article-macros-and-known-limitations-before-the

**Tom (Sales)**
Hi Tom, hand-offs are in the works, with a beta in Q1 if the estimates work out. Until then, please don't promise swaps between two people, cross-location pickup or an audit export; none of those are in v1. Could you also ask 3–5 prospects whether they'd want approvals to be automatic or to approve each hand-off themselves? https://linear.app/happyfannybear/issue/DMI-18/gtm-tom-reyes-owen-murphy-naming-launch-tier-and-what-not-to-promise

**Owen (PMM)**
Hi Owen, naming check: in the product we'd call it "Give away a shift" (not "marketplace"). Does that work for you? I'll also need your call on the launch tier once we have dates. https://linear.app/happyfannybear/issue/DMI-18/gtm-tom-reyes-owen-murphy-naming-launch-tier-and-what-not-to-promise
