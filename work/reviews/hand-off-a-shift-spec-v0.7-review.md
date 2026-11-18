# Spec review: Hand off a shift — product spec v0.7 + OpenSpec `add-shift-handoff`

- **Reviewed:**
  - `work/specs/hand-off-a-shift-spec.md` v0.7;
  - `openspec/changes/add-shift-handoff/` (proposal, design, tasks, 6 spec deltas), plus the baselines in `openspec/specs/`;
  - consistency with the intent, tickets, roadmap and Q1 decision record.
- **Reviewer:** Claude (`/spec-review`), 2026-11-18. It follows `add-shift-handoff-review.md` and the PM decisions made after it: off by default, no default approval mode, riskiest assumption fixed, taker withdrawal deferred.
- **Mechanical checks:**
  - `openspec validate --all --strict`: 7/7 pass;
  - AC 1–31 present as scenarios (AC 24 removed in v0.4);
  - no new quotes or numbers since the last review.

## 1. Verdict: **Ready with fixes**
The specs agree with each other and with the intent. Two problems came from the latest decisions and need fixing before the closed beta is planned:
- the beta's decision metric doesn't isolate the riskiest assumption;
- the capacity fallback contradicts "no default approval mode".

## 2. Blocking issues
1. **The phase-1 decision metrics don't measure the riskiest assumption at manual-mode locations.**
   - **The assumption:** "Coworkers take offered shifts in the app before the offer expires." That's about coworkers **taking**.
   - **What we measure instead:**
     - fill rate = approved ÷ offered;
     - expiry rate = expired ÷ offered.
   - **The problem:** both also count what managers do. In manual mode, a coworker may take the shift and the manager then declines it, or doesn't approve in time and it expires. Since there's now no default mode, some beta locations will choose manual. Then a low fill rate could mean "coworkers don't take" or "managers are slow", and the beta verdict can't tell which.
   - **Fix:**
     - Add **take rate** = offers that reached TAKEN before expiry ÷ offers made (events `handoff.taken` / `handoff.offered`). Make it the phase-1 decision metric for the riskiest assumption.
     - Split **expiry** into "expired untaken" and "expired waiting for approval".
     - Keep fill rate as the outcome.
     - Use "expired untaken" in the stop criterion (13.3: "expiry rate stays high, meaning coworkers aren't taking offers").
     - Mirror the change in the intent's leading indicators.
2. **The capacity fallback contradicts "no default approval mode".** The roadmap (D1 option d), the Q1 decision record and OpenSpec `design.md` (Risks) all say: if Priya's estimate is too big, "move manual approval (WX-309) from phase 1 to phase 2. Beta accounts use automatic approval only." But OpenSpec now requires the manager to **choose** a mode when switching a location on. If WX-309 slips, there's nothing to choose. **The PM decides:**
   - **(a) Keep the fallback,** and write it down: if WX-309 isn't ready for phase 1, the activation screen offers automatic approval only, and the choice appears in phase 2. Cheap, honest, protects Ana's capacity. **Recommended.**
   - **(b) Drop the fallback:** WX-309 becomes a must-have for phase 1, and the beta date depends fully on Ana's mobile capacity.

## 3. Non-blocking suggestions

### Engineering (Priya / Sam)
- **The offerer reminder can fire at the moment of offering.** Offers are allowed until 4 h before start, expiry is 2 h before start, and the reminder is "2 hours before expiry". An offer made exactly 4 h before start therefore gets "Nobody has taken your shift yet" immediately. Fix: skip the reminder when the offer is younger than some minimum, for example 1 h. Same for the manual-mode approval reminder.
- **Who can change the approval mode later** depends on Platform roles (DMI-10); it's already an open question.

### Design (Marco)
- **The mode choice is a new screen** since v0.5, and it's where managers decide. It needs short copy explaining each option, including that **manual approvals happen in the manager mobile app**. Saying that at the moment of choice also answers most of the open question about web-only managers (section 16). Add it to the WX-315 scope.
- **"Every push MUST … include the day and the location's local time"** is too strict as written. The digest push has no time in it ("2 offered shifts in the next 36 hours have no taker yet."), so a test of this requirement would fail. Reword: "any time shown includes the day".

### Data (Lena)
- **Take rate and split expiry:** see blocking 1.
- **Time to fill** (`approved − offered`) includes the approval wait at manual locations. Add **time to take** (`taken − offered`) next to it.
- **Phase 1 "Mix of automatic and manual mode"** can't be planned any more, because each location's manager chooses. Reword: "record each location's chosen mode; report every metric by mode". CS can encourage a mix when onboarding beta accounts.
- **Still undecided:** the no-show guardrail only works for accounts that use clock-in (~60%, `company/metrics.md` line 11). Should beta accounts be required to use clock-in?

### Policy
| Rule | Status | Concern |
|---|---|---|
| C1 Record every change | Hand-offs fully recorded. Manager edits: source tag only. | Accepted; tracked in DMI-34 |
| C2 Voluntary means documented | Offer and take are explicit worker actions | L3 (does automatic approval change the documentation?) |
| C3 Consent | Explicit "Take this shift" | — |
| C4 Overtime | Over the limit = not eligible in both modes | — |
| C6 Export | Deferred | L7 |
| C7 Minors | Birth date or tick; under-18s can't take | L5 |
| P1, P3 | First name + last initial; lock-screen rule | — |
| P2, P6 | Optional note, 90-day retention (PROPOSED) | Kenji to confirm |
| N1–N4 | Covered; N3 depends on the mobile app at manual locations | Mode-choice copy (Design) |

### Document hygiene
- **Product spec section 15** has no rows for the decisions made since the OpenSpec review. Rows to add are in section 4 below.
- **Linear:** the project resource still has the label "Spec v0.5 (git)". The link works, but the label is stale; the API can't rename it, so rename it by hand.

## 4. Flagged concerns (rows for product spec section 15)
| # | Concern | Raised by | Owner | Resolution | Status |
|---|---|---|---|---|---|
| 17 | Phase-1 decision metrics mix coworker and manager behavior | spec-review v0.7 | Lena Fischer + PM | Take rate (TAKEN before expiry ÷ offered); expiry split into untaken and waiting for approval | Open |
| 18 | Capacity fallback (no manual mode in phase 1) contradicts "no default approval mode" | spec-review v0.7 | PM + Priya Nair | Decide (a) automatic only if WX-309 isn't ready, or (b) WX-309 is required for phase 1 | Open |
| 19 | Binding rules sat only in OpenSpec `design.md` | spec-review (OpenSpec) | PM | Moved into the spec requirements | Resolved |
| 20 | A taker can't withdraw while waiting for manual approval | spec-review (OpenSpec) | PM + Sam Okoro | Deferred to phase 2 (DMI-46) | Deferred |
| 21 | Offerer or taker removed while an offer is open | spec-review (OpenSpec) | PM | Not covered in v1 (PM, 2026-11-18) | Accepted gap |
| 22 | Manager edits don't store a full change record (C1) | policy-compliance | Nadia Haddad | Schedule change history project (DMI-34) | Accepted; tracked |
| 23 | Baseline OpenSpec specs for today's system are mocked | spec-review (OpenSpec) | Owners of each area | Confirm before the first archive | Open |
| 24 | Manager email requirement assumes the channel can do it | spec-review (OpenSpec) | Wei Zhang | WX-311 answers first | Open |
| 25 | Offerer and approval reminders can fire at the moment of offering | spec-review v0.7 | Sam Okoro | Minimum offer age before a reminder | Open |
| 26 | No-show guardrail is blind for accounts without clock-in | spec-review (OpenSpec) | Lena Fischer + Aisha Karim | PM to decide: require clock-in for beta accounts | Open |

## 5. PM decisions (2026-11-18)
| Issue | Decision | Applied in |
|---|---|---|
| Blocking 1 (metrics) | No new decision metric. Analyze after launch from the events: report by approval mode and split expiries (untaken vs waiting for approval). | Product spec section 12; WX-316 + Linear DMI-33 |
| Blocking 2 (fallback) | Keep manual approval in v1 (the manager chooses the mode). Plan B: automatic approval only, with the requirements revised then. Triggers: WX-309 not ready, or managers not approving in time. | Product spec section 9; OpenSpec `design.md` Risks; roadmap risks |
| Section 15 rows | Added as 17–26 | Product spec section 15 |
| Still open | Engineering, design and data items in section 3; clock-in for beta accounts (row 26) | — |
