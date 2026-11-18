# Spec review: OpenSpec change `add-shift-handoff`, vs spec v0.5 and the intent

- **Reviewed:**
  - `openspec/changes/add-shift-handoff/`: proposal, design, tasks, 6 spec deltas;
  - the baseline specs in `openspec/specs/`;
  - product spec v0.6.
- **Compared with:**
  - spec v0.5 (`git show 9e0e8a4:work/specs/hand-off-a-shift-spec.md`);
  - `work/intents/hand-off-a-shift-intent.md`.
- **Reviewer:** Claude (`/spec-review`), 2026-11-18. **Note:** Claude also did the migration, so this is a self-review. The checks below are mechanical where possible (scripts, validator), but have a person read the register.

**Mechanical checks**

| Check | Result |
|---|---|
| `openspec validate --all --strict` | 7/7 pass |
| Business rules found in requirements | BR-1 … BR-17, incl. BR-2a–f and BR-2h |
| Acceptance criteria found as scenarios | AC 1–31 except AC 24 (removed in v0.4) |
| NFRs found | NFR-1 … NFR-9 (NFR-7 in `design.md`) |
| New quotes | SUP-4445, SUP-4480 and SUP-4423 are verbatim; the code messages in `shift-assignment` match `app/src/schedule.js` |
| Notification copy | All 15 examples are under 90 characters (policy N2) |

## 1. Verdict: **Ready with fixes**
The migration is faithful for nearly all of v0.5. Five things need a decision or a fix before anyone builds from it:
- v0.5 behaviors that were dropped;
- normative content that sits only in `design.md`;
- two gaps that no document covers;
- one policy gap;
- an intent that no longer matches the spec.

**Section 5 is a register of every mismatch between the documents, for the PM to decide.**

## 2. Blocking issues
1. **Normative behavior is only in `design.md`, and archiving drops it.** `openspec archive` merges spec deltas into `openspec/specs/`, but `design.md` stays in the archive folder. Today some requirements point to it:
   - state transitions: "Offer status and simultaneous actions" → D1;
   - weekly-hours limitations: "Weekly hour limit for hand-offs" → D3;
   - event fields: "Event content" → D5;
   - who gets which notification: "Hand-off notifications" → D7.

   After archive, the living spec would point to a file that's no longer next to it.
   - **Fix:** move the normative part into the specs, split into short requirements so the length warnings don't return. For example, "Event fields: who and when", "Event fields: shift", "Event fields: decision". Notification recipients become scenarios. Keep only rationale and copy examples in `design.md`.
2. **Six v0.5 behaviors were dropped** (register B1–B6). Engineers could build them two ways.
   - **Fix:** add a scenario each, or confirm they're intentionally out.
3. **Two situations are undefined in every document** (register C1–C2):
   - the taker withdraws while waiting for manual approval;
   - the offerer or taker leaves the account while an offer is open.
   - **Fix:** decide the behavior and add a requirement each.
4. **Policy C1 isn't met for manager edits** (register C3). C1 requires every change to a published shift to store the previous and new worker, who made it, and who initiated it. Hand-offs do that. Manager edits get only a source tag, in v0.5 and in OpenSpec. The baseline `schedule-editing` spec now shows the gap openly.
   - **Fix:** a flagged concern for Nadia, linked to the "Schedule change history (audit)" project (DMI-34).
5. **The intent contradicts both specs on 12 points** (register A1–A12). The spec decisions are recorded, but the intent is the parent artifact and is still "draft".
   - **Fix:** the PM decides each row, then updates the intent once.

## 3. Non-blocking suggestions

### Engineering (Priya / Sam)
- **Covered edge cases:** overnight overlap, the weekly limit, role, availability, two people taking at once, expiry when nobody responds, and the offerer cancelling after a take. Missing: the taker cancelling (C1).
- **Concurrency (D2):** "conditional update on the current status" is Claude's proposal, not a decision from v0.5. Sam and Priya should confirm it.
- **Timings as configuration (D9):** also new. It's cheap insurance, because WX-315 may change the values.
- **Time zones:** "4 h before start" and "2 h before start" should be stated as absolute times (UTC), and the digest as location-local time. That's implied today; one sentence in the spec would make it explicit.

### Design (Marco)
- **Two examples put a time without a day** (policy-ux-writing: "Times always include the day"). These are inherited from v0.5:
  - "Approve or decline Diego M.'s request before 11:00 AM."
  - "Nobody has taken Keisha T.'s Sat 1:00 PM shift. The offer ends at 11:00 AM."
- **Missing states:**
  - **The taker's empty list** ("no shifts offered to you") isn't specified.
  - **Accessibility:** "status labels that don't rely on color alone" appears only in the WX-315 ticket, not in any spec. Add it as a requirement.

### Data (Lena)
- **Metrics stay in the product spec (section 12),** by design; OpenSpec has no place for them. The events they need are all specified:
  - hand-off events;
  - settings events, for switches to manual mode;
  - `to_worker_week_hours_after`, for the limit guardrail;
  - the source tag, for the outcome metric.
- **Still open:**
  - analytics event names (`shift_swap_*` vs `shift_handoff_*`, WX-316);
  - the no-show guardrail only works for accounts that use clock-in (~60%, `company/metrics.md` line 11), but beta entry criteria don't require clock-in (register C7).

### Policy
| Rule | Status in OpenSpec | Concern |
|---|---|---|
| C1 Record every change | Hand-offs: full record (`handoff-event-log`). Manager edits: source tag only | **Blocking 4** |
| C2 Voluntary means documented | "Hand-offs are employee-initiated" | Legal L3 |
| C3 Both workers consent | "Taking an offered shift": explicit action | — |
| C4 Overtime | Over the limit = not eligible; the manual approver sees hours after the change | — |
| C5 Notice windows | Out of scope; predictive-scheduling locations excluded until L3 | — |
| C6 Retention and export | 3-year retention; export out of scope | L7; project P-DMI-3 |
| C7 Minors | "Minors can't take hand-offs"; `worker-profile` age fields | L5 |
| P1 Coworker visibility | "Coworker privacy" | — |
| P2 No reason required | "Optional note for the manager" | — |
| P3 Notifications don't leak | "Coworker privacy" now has an explicit lock-screen rule (added in migration) | — |
| P4 Events carry IDs | "IDs only" | — |
| P6 New data fields | `design.md` D6 | Retention of birth date (L8) and the note (PROPOSED) |
| N1, N2, N4 | "Hand-off notifications", "Manager alerts" | Two copy examples break the day rule (Design) |
| N3 | Digest, short-notice alert, reminders, push + email | Managers who only use the web, in manual mode |

## 4. Flagged concerns (rows for the product spec, section 15)
| # | Concern | Raised by | Owner | Resolution | Status |
|---|---|---|---|---|---|
| 17 | Normative behavior sits only in `design.md` and would be lost on archive | spec-review (OpenSpec) | PM + Sam Okoro | Move state transitions, event fields, v1 limits and notification recipients into spec requirements | Open |
| 18 | Taker withdrawing while TAKEN (manual mode) is undefined | spec-review | PM + Sam Okoro | Decide: allowed (back to OFFERED) or not | Open |
| 19 | Offerer or taker removed from the account while an offer is open is undefined | spec-review | PM + Sam Okoro | Decide: cancel with a new reason, e.g. `worker_removed` | Open |
| 20 | Manager edits don't store a full change record (C1) | policy-compliance | Nadia Haddad | Schedule change history project, DMI-34 | Open |
| 21 | Two copy examples show a time without a day | policy-ux-writing | Marco Rossi | Fix in WX-315 | Open |
| 22 | Baseline specs for today's system are mocked | spec-review (OpenSpec) | Owners of each area | Confirm before the first archive | Open |
| 23 | The manager email requirement assumes the transactional email channel can do it | spec-review (OpenSpec) | Wei Zhang | WX-311 first answers whether it can | Open |

## 5. Register of mismatches between documents (for the PM to decide)
Columns:
- **Intent:** `work/intents/hand-off-a-shift-intent.md`;
- **v0.5:** the original spec;
- **OpenSpec:** `openspec/changes/add-shift-handoff/`, plus product spec v0.6.

"Recommend" is a draft; the PM decides.

### A. The intent vs both specs (v0.5 and OpenSpec agree)
| # | Topic | Intent | v0.5 and OpenSpec | Recommend |
|---|---|---|---|---|
| A1 | Approval default | "the manager approves" (option 1); auto-approve rules out of scope | Automatic by default; manual mode per location (v0.2 decision) | Keep the specs; update the intent |
| A2 | Where managers approve | "Approval on web **and** mobile from day one (policy N3)" | Manager mobile app only (WX-212 list); push + email alerts; no web inbox | Keep the specs. Fix the intent, which also misreads N3. Watch web-only managers in phase 1. |
| A3 | Notification channels | "Push, in-app and web" | Push + email for managers; push + in-app list for workers | Keep the specs; update the intent |
| A4 | Overtime | C4: "the approver sees any overtime before approving; nothing is ever auto-approved into overtime", which implies overtime can be approved | Over the limit = **not eligible**; no overtime path at all | Keep the specs (interview 01 line 20, SUP-4465); update the intent |
| A5 | Minors | Open question: "Can we enforce hour limits for minors?" | Under-18s can't take at all; `birth_date` or "18 or older" tick | Keep the specs (stricter); close the question in the intent; Legal L5 |
| A6 | Riskiest assumption | "managers approve in time, and coworkers take offered shifts instead of using the group chat" | v0.5 section 12 and the proposal: "coworkers take offered shifts before they expire, and managers trust automatic approvals". Tickets README: "coworkers take offered shifts in time" | **Decide one wording** and use it in all three. Recommend "coworkers take offered shifts before they expire", measured by fill rate and expiry rate. |
| A7 | Outcome metric | "Schedule edits made after publishing … should go down" | Count manager-made edits only, with a source tag (v0.4) | Keep the specs; update the intent |
| A8 | Who gets the offer | Open: "Offer to everyone eligible, let the worker pick one person, or both?" | Everyone eligible | Close the question in the intent |
| A9 | Expiry, and who is told | Open: "When does an offer expire, and who is told before it does?" | 2 h before start; offerer reminder; digest; short-notice alert (PROPOSED values) | Close it in the intent; the values still need validating with managers (WX-315) |
| A10 | On by default? | Open: "Which plans get it switched on by default?" | v0.5 13.2 GA: "All Pro and Business accounts … Starter is opt-in (off by default)". But UC-7 and OpenSpec "Location activation" require a manager to switch on **each location** after the minors confirmation, so in practice it's opt-in per location for everyone. | **Decision needed.** Recommend opt-in per location (the minors safeguard depends on it) and rewording the GA row: the account flag is on for Pro and Business, and locations are switched on by managers. |
| A11 | Targets | "Set in the spec once engineering has estimated the work" | Set after phase 1, from beta data | Keep the specs; update the intent |
| A12 | Export (policy C6) | Not mentioned | v0.5: flagged (L7). OpenSpec: out of scope; project P-DMI-3. | Add it to the intent's constraints |

### B. v0.5 vs OpenSpec (lost or changed in the migration)
| # | v0.5 says | OpenSpec | Recommend |
|---|---|---|---|
| B1 | UC-1 step 2: before confirming, the offerer sees how many coworkers can take it, each with first name, last initial and role | **Missing.** Only mentioned in passing in the "Minimum app version" scenario. | Add it to "Offering a shift" |
| B2 | UC-2 step 1: the taker sees the day, time, role, location, and whose shift it is | **Missing** | Add a scenario to "Taking an offered shift" |
| B3 | UC-3B: after a decline, the offerer can offer the shift again as a new offer | **Missing** | Add a scenario to "Manual approval" |
| B4 | UC-4: expiry also notifies the managers (push) and any taker | Only in `design.md` D7 | Add it to "Offer expiry" |
| B5 | BR-16: managers keep assigning minors directly, as today | **Missing** (implied, because `shift-assignment` doesn't change) | Add one scenario to "Minors can't take hand-offs", or accept it as implied |
| B6 | Section 7 copy note: any "can't come / sick" path stays separate from giving a shift away | **Missing** (the other three bullets made it) | Add a sentence to "Copy is safe for sick leave" |
| B7 | AC 13: one event for **every** state change and **every** settings change | The AC 13 scenario covers one path; settings are covered by "Settings events" | Accept, or add an "every transition in D1" scenario after blocking 1 |
| B8 | State model, event fields, v1 limits and notification recipients were in the spec | Moved to `design.md`, referenced from requirements | **Blocking 1** |
| B9 | — | **Added in the migration**, not in v0.5:<br>• the lock-screen rule (P3);<br>• "write fails → nothing reassigned";<br>• "correction after a mistake";<br>• the email requirement assumes the existing channel works (v0.5 left it open for Wei);<br>• a requirement on `attendance`, another team's area;<br>• D2 concurrency approach;<br>• D9 timings as config;<br>• tasks 7.1 "every scenario has a test" | Confirm each with its owner: Kenji (P3), Sam (D2), Wei (email), the clock-in owner (attendance) |
| B10 | — | **Mocked baselines** state facts about today's system:<br>• password reset is the only transactional email;<br>• workers can't change assignments;<br>• clock-in is at a kiosk;<br>• managers "MAY" set a lower hour limit, but can they set a higher one? | Confirm with the owners of each area before the first archive |
| B11 | — | The `shift-handoff` Purpose says "IDs trace back to spec v0.5". After archive, that line becomes permanent spec text. | Fine for practice; or move it to the proposal |

### C. Undefined in every document
| # | Gap | Recommend |
|---|---|---|
| C1 | The taker withdraws while waiting for manual approval | Allow it: back to OFFERED if there's time before expiry; notify the offerer and approvers |
| C2 | The offerer or taker is removed from the account or location while an offer is open | Cancel with a new reason, `worker_removed` |
| C3 | Policy C1 for manager edits (no full record) | Flagged concern 20; project P-DMI-3 |
| C4 | Copy examples with a time but no day | Fix in WX-315 |
| C5 | Status labels that don't rely on color alone | Add a requirement |
| C6 | Empty state when nobody has offered the worker a shift | Design (WX-315) |
| C7 | The no-show guardrail needs accounts that use clock-in (~60%) | Add "uses clock-in" to the phase 1 beta criteria (product spec 13.2) |

### D. Other linked documents
| # | Where | Mismatch | Recommend |
|---|---|---|---|
| D1 | Linear project P-DMI-1 and its issues | Still say "Spec v0.5". DMI-19 cites "Spec section 14", which is now a pointer to OpenSpec. | Update the project description to link the OpenSpec change (outside the repo: ask first) |
| D2 | Linear project description | "77% of churned ARR" vs the proposal's "77% of churned **SMB** ARR" | Use "SMB" everywhere (coach 03, must-fix 4) |
| D3 | Q1 decision record, D1 fallback | Moves manual approval to phase 2 if capacity is short. v0.5 and OpenSpec have phase 1 as a mix of automatic and manual. | Fine. If the fallback triggers, update product spec 13.2 and `tasks.md` 4.3 |
| D4 | WX-315 ticket | Spec refs "Sections 4, 7, 9": 4 and 7 are now pointers | Fine via the ID map; optional link update |

## 6. PM decisions (2026-11-18)
| Register rows | Decision | Applied in |
|---|---|---|
| A1–A5, A7–A9, A11, A12 | Keep the specs; update the intent | `work/intents/hand-off-a-shift-intent.md` |
| A10 | Hand-offs are off at every location by default; a manager switches them on | OpenSpec "Location activation" (+ scenario "Off by default"); proposal; `design.md` D8; product spec section 9 and 13.2 (GA); WX-307; Linear GA milestone and DMI-23 |
| A6 | Not decided: the PM asked for an explanation first | — |
| B1–B6 | Restore all six behaviors | OpenSpec `shift-handoff`: new requirement "Offerer sees who can take the shift"; scenarios "What the coworker sees", re-offer after decline, expiry notifications, "Manager still assigns a minor directly", separate sick path |
| B8 (blocking 1) | Fixed as a migration defect | Binding rules moved into the specs: "Offer status…", "How hours are counted for hand-offs", three "Event fields" requirements, notification-recipient scenarios. `design.md` D1, D5 and D7 are marked as summaries. |
| C1–C7 | Only critical gaps are highlighted to the PM; the rest is skipped for now | — |
| D1, D2 | Update Linear | Project description (v0.7 + OpenSpec link, "SMB"), GA milestone, DMI-19, DMI-23 |
| Approval default | **No default** (the third option): the manager chooses automatic or manual when switching a location on. Replaces "automatic by default" from v0.2. | OpenSpec "Approval mode per location" (+ scenario "Mode chosen when switching on"), proposal, `design.md` D8; product spec v0.7 sections 1, 2, 9; intent; WX-307; roadmap; Linear DMI-23 and the project description |
| C1 | A taker withdrawing before manual approval is deferred to phase 2 | Product spec section 16; OpenSpec proposal Out of Scope; Linear issue in the Phase 2 milestone |
| A6 | Riskiest assumption: "Coworkers take offered shifts in the app before the offer expires". Judged by fill rate and expiry rate. | Intent; product spec section 12 (+ metrics table); OpenSpec proposal; tickets README, WX-302, WX-303; Linear DMI-22, DMI-26 |
| C7 | Explained again to the PM; waiting for a decision | — |

`openspec validate --all --strict` passes after the changes (7/7).
