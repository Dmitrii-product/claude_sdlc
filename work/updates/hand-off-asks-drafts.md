# Hand-off: message drafts to colleagues

Short drafts for Slack or email. Spec: `work/specs/hand-off-a-shift-spec.md` (v0.4).

---

**Priya (EM)**
Hey Priya, the hand-off spec is at v0.4. Before I promise any dates (Harbor Foods included), could the team give a rough estimate? My worry is Ana: she already has ~26 points queued (WX-212, WX-216, WX-225…). Can we look at what moves out of her queue? Also, do we have feature-flag tooling, or is that a Platform ask?

**Ana**
Hi Ana, for manual approvals I'd like to reuse your time-off approval screen (WX-212) instead of building a new one. Could it take a second request type? And roughly when do you expect WX-212 to be done?

**Wei**
Hi Wei, two things for hand-offs:
1) Can our email (the one that sends password resets) also send manager notifications, e.g. a daily digest at 7pm local time, with unsubscribe?
2) What's your best guess for the Android push migration (WX-210)? The beta waits on it.

**Sam**
Hey Sam, hand-offs check eligibility with the same overlap logic, so the overnight bug (WX-215) needs fixing first. Can we get it into the next sprint? I'd also like 20 minutes with you on the eligibility rules: weekly limit, under-18s, pending takes, two people taking at once.

**Jonas**
Hi Jonas, two small web pieces for hand-offs: a location settings page (on/off, approval mode) and a birth date or "18 or older" field on the worker profile. No inbox needed. Does the worker profile live in our app or another team's? Rough size?

**Marco**
Hey Marco, could you take the hand-off flows (offer, take, approve on mobile, empty states)? Two specific asks:
1) Wording that's safe for sick leave. We can't imply workers must find their own cover; let's review it with Nadia.
2) Could you check two timings with 3–5 managers: offers close 4h before the shift, and an evening digest at 7pm. Do they feel right?

**Lena**
Hi Lena, for the hand-off beta I need:
1) Every schedule change after publishing tagged as a manager edit or a hand-off, so we can count only manager edits.
2) A beta dashboard: fill rate, expiry rate, time to fill, with no-shows as a guardrail.
3) A matched control group.
Is ~20 accounts for 3–4 weeks enough to see a difference? And are you OK renaming the `shift_swap_*` events?

**Raj (Platform)**
Hi Raj, hand-offs will write events to your `audit_events` table. Will it be ready in Q1, and can it take our ~22 fields with 3-year retention? Do you have per-account feature flags? And on permissions: who counts as a manager who can approve, are shift leads included? We need to make sure nobody can approve their own hand-off.

**Integrations PM**
Hi, a question from Workforce: once a worker hands off a shift and it's approved, will payroll export pick up the new person? Does it read the schedule or the clock-ins? I want to make sure nobody gets paid for a shift they didn't work.

**Nadia (Legal)**
Hi Nadia, we're building in-app shift hand-offs and I'd like your eyes on a few things before the beta:
1) Under-18s can't take hand-offs. We'd require a birth date or an "18+" tick for each worker. Is that enough for now?
2) Sick leave: we don't want it to look like workers must find their own cover. Could you review the wording?
3) Predictive scheduling: does our in-app record (who offered, who took, when) count as a documented voluntary swap, including when approval is automatic?
4) Overtime: for now we only check a weekly limit (no daily overtime, no other locations). OK for the beta?

Cities with rest-between-shifts rules are out for now. Could we do 30 minutes?

**Kenji (Privacy)**
Hi Kenji, the hand-off feature adds a birth date (or an "18+" tick) to worker profiles, visible to managers only. How long can we keep it? And what happens to names in our 3-year change log after a worker is deleted? There's also an optional note from worker to manager that we'd delete after 90 days. OK?

**Daniel (VP Product)**
Hi Daniel, the hand-off spec is at v0.4. Three things:
1) Who owns the worker profile and the clock-in kiosk? I need both teams for this.
2) I'd rather not commit dates, Harbor Foods included, until Priya estimates. Ana is our bottleneck.
3) Are you OK with the beta plan: ~20 Pro accounts, with Seattle/Portland-type locations out until Legal answers?

**Aisha (CS)**
Hi Aisha, we're planning a closed beta for shift hand-offs. Would you help pick ~20 Pro accounts? I'd start with the ones who asked in tickets: Casa Verde, Bao Down, Tandoor Express, Greenleaf, FitHub, and Daybreak minus Seattle. Also, Blue Fin Poke said they'd come back if we built this. Worth a call when we're closer?

**Grace (Support)**
Hi Grace, heads-up: shift hand-offs are coming, with a closed beta maybe in Q1 (dates TBD). You'll get at least a week's notice, a draft help article and a list of known limitations. Anything you'd want from us early?

**Tom (Sales)**
Hi Tom, hand-offs are in the works, with a beta in Q1 if the estimates work out. Until then, please don't promise swaps between two people, cross-location pickup or an audit export; none of those are in v1. Could you also ask 3–5 prospects whether they'd want approvals to be automatic or to approve each hand-off themselves?

**Owen (PMM)**
Hi Owen, naming check: in the product we'd call it "Give away a shift" (not "marketplace"). Does that work for you? I'll also need your call on the launch tier once we have dates.
