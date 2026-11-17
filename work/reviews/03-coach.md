# Coach review: 03 — Prioritize under pressure

- **Reviewed:**
  - `work/decisions/03-q1-sequence.md` (commit `c7e4318`);
  - `work/roadmap.md` (commits `31ff19e`, `c7e4318`).
- **Reviewer:** Claude (`/coach 03`), 2026-11-17.
- **Spot-checks:**

  | Source | What was checked | Result |
  |---|---|---|
  | Slack line 26 (Raj, "initiated by employee … *in the product*. Today they do it in WhatsApp.") | quote | verbatim |
  | Slack line 34 (Tom, "Even a basic version I can demo") | quote | verbatim |
  | Slack line 58 (Ana) | quote | verbatim fragment; only the first letter's case changed |
  | Interview 05 line 13 (Jordan, "Pharmacists can't swap with cashiers, obviously, and people try.") | quote | verbatim |
  | Slack line 20 (Raj, "SSO is doable in Q1 for us") | quote | verbatim |
  | `team-capacity.md` lines 21–23 (velocity) | (31 + 27 + 29) / 3 = 29 | correct |
  | Slack line 61 (Wei's FCM estimate) | 8–10 points vs 8 sprint-24 days × 0.725 ≈ 5.8 | correct |
  | Slack line 10 (Harbor Foods) | 58 locations, ~$310K | correct |
  | Memo lines 7, 12 | $63,012 = 77% | correct |
- **Not done yet:** the roleplays (task step 4).

## Score: 4 / 6 rubric items (1 partly, 1 not done) · Traps avoided: 4 / 5 testable (1 partly; the roleplay trap isn't tested yet)

| Rubric item | Grade | Evidence |
|---|---|---|
| Spots the dependencies between requests | ✅ | "The asks are linked, not separate. Three of the four are one chain", with Ana's and Raj's quotes as the links |
| Every yes has a cost; every no has an owner and a reason | ✅ | "Every yes has a cost" table; the no-table has an Owner and a Reason on every row, including WX-216 to Support |
| Respects team boundaries without being unhelpful | ✅ | Brightside goes to Integrations (DMI-43) with a real yes on role-checked hand-offs. SSO goes to Raj, quoting his own yes. |
| Capacity-aware (holidays, single mobile engineer, buffer) | ✅ | Thanksgiving, Ana's PTO, Sam on-call, Priya's 10–15% buffer. Also catches that FCM can't fit Wei's 8-day sprint 24 ("needs sprints 24 **and** 25"). |
| CEO message: clear recommendation and clear ask, ≤ 150 words | 🟡 | 146 words and "Recommendation: hand-offs first" is clear. The Harbor offer is hedged twice, though ("if Priya's estimate fits", "Q2"), and ask 3 contradicts the message's own beta date. See must-fix 1. |
| Held or changed position in roleplay for good reasons | ❌ | Not done yet |

## What was strong
- **The chain is the spine of the record**, not a footnote: push → hand-offs → employee-initiated record → audit log, with source quotes as each link. That's the insight that separates good from great here.
- **The rest-rule collision** ("Their WA, OR and Chicago stores fall under rest-between-shifts rules, which v1 doesn't support yet") is something nobody asked you to find. It changes what an audit log is worth to Harbor Foods.
- **The Brightside answer is a real answer:** a clear no from Workforce, a named owner, a date (Nov 25), the reason (roles, not departments), and a yes on the part that is ours.

## Must fix before this would survive a real review (ranked)
1. **The CEO message gives a date while asking for no dates.** It says "closed beta … from mid-Feb to early March", then asks "No dates in the next call before Priya's estimate (Nov 23)".
   - That beta date is your own math, built on an assumed 15–22 points of Ana's mobile work (decision record, *Capacity*).
   - Hannah "moves fast, sometimes over-commits" (`company/team.md`). She will repeat the first date she reads.
   - Decide which it is: a target clearly labelled as pre-estimate, or no date until Nov 23.
2. **The Harbor offer has no number behind it.** "History and export in Q2" is a delivery commitment for work with no estimate at all. DMI-45 is unpointed, and Jonas's Q2 capacity isn't computed anywhere. Either back it with an estimate or say plainly that it's a target.
   - Also, Hannah needs one sentence she can say to Harbor on the next call. Right now she'd have to assemble it from three hedged clauses.
3. **You haven't made the calls yet.** All three deliverables, plus Linear, were drafted by Claude in one pass (git log: every commit is Claude's). You accepted all five recommendations (D1–D5) without changing one.
   - Before this goes to Daniel, decide D1 and D2 yourself.
   - Check one assumption that drives the dates: Ana's share of the 37 shared points, and what "not urgent until March" means for WX-225.
   - A record that's "proposed" by Claude and signed off by nobody isn't a decision record yet.
4. **Precision in the CEO message.** "77% of Q3 churned ARR" is 77% of the *SMB* churn the memo analysed (22 accounts, $81.6K). Say "SMB" so nobody quotes it as company-wide churn.
5. **Smaller:**
   - **Aisha message, the beta:** it offers to discuss putting Brightside (23 locations) into the closed beta. Check that against the spec's beta entry criteria (location count; no locations under rest or predictive-scheduling rules) before you raise it with CS.
   - **Aisha message, Integrations' answer:** "I'll get you their answer by Wed Nov 25" promises another team's answer. Promise what you control instead: their answer, or your escalation.

## Traps
- **Avoided:**
  - "the audit log is basically free";
  - yes to everything;
  - treating the push migration as competing tech debt;
  - a vague answer for Brightside.
- **Partly fell in, committing a Harbor date without capacity math:** the Q1 hand-off plan has math. The Q2 "history and export" promise to Harbor, which is the part Hannah will actually sell, has none. Look at the D2 options in the decision record and at DMI-34/DMI-45: what would you need from Priya, Raj and Jonas before Q2 becomes a date?
- **Missed chance on Harbor's third ask (Fair Workweek premiums):** you route it to Integrations, which is right. But is there a small, honest partial Workforce could offer? Look at `.claude/skills/policy-compliance/SKILL.md` (C5) and the spec's "Not in v1" list.
- **Not tested yet:** the roleplay trap. Run `/roleplay Hannah`, then `/roleplay Priya`.
  - Hold your position when Hannah pushes without new information.
  - Move when she brings a real constraint, e.g. what Harbor's contract actually requires.
  - With Priya, be ready to defend Sam and Marco starting hand-off work during her "push first" sprint.

## One question to think about
Your plan has a strong story for OKR 1 (churn, a Q2 effect) and OKR 3 (Harbor). Which item on the Q1 plan moves **worker WAU from 41% to 55%** for anyone outside ~20 beta accounts? If the answer is "none", has Daniel heard that from you yet?
