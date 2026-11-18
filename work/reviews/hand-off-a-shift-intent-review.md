# Intent review: Hand off a shift

- **Reviewed:** `work/intents/hand-off-a-shift-intent.md` (commit `65c10d1`), against `templates/intent.md`, the working agreements in `CLAUDE.md` and the policy skills.
- **Reviewer:** Claude (`/spec-review`), 2026-11-18.
- **Context:** this review was skipped when the intent was written; this is exercise 04, step 4. Since then, the spec has reached v0.5, and its decisions are used below to check for drift.
- **Evidence spot-checks (all match):**

  | Source | What was checked |
  |---|---|
  | Churn lines 3, 10, 13, 23 | $24,030 = 9,612 + 7,476 + 4,272 + 5,340 / 2 (Spin City's ARR split across its two reasons) |
  | SUP-4420, 4436, 4453, 4489, 4499 | ticket claims |
  | Interviews 01 (line 20), 02 (21), 03 (9), 04 (9), 05 (13), 06 (9) | quotes |
  | `crewcal.md` lines 10–32 | competitor claims |
  | `teamtable.md` lines 5–6 | competitor claims |
  | `weekly-metrics.csv` | edits per location 5.16–5.25; no-show 2.97–3.23%; WAU ≈ 41% outside the week of Oct 12 (29.3% during the outage) |
  | NPS | the 10 comments listed; 9 from 10+ location buckets (N-1008 is 2–9); 9 with score ≤ 6 (N-1011 is a 7); N-1025 is a word-for-word duplicate of N-1004 |
- **No invented quotes or numbers found.**

## 1. Verdict: **Ready with fixes**
The problem, evidence and segment are solid. To mark it **approved** and keep it as the spec's parent, fix the 4 blocking issues below. Two of them are drift: the spec has moved on and the intent hasn't.

## 2. Blocking issues
1. **The riskiest assumption is two assumptions, and v1 no longer tests the first.**
   - The intent: "managers approve in time, and coworkers take offered shifts instead of using the group chat."
   - Spec v0.2 made automatic approval the default (UC-3A). In most beta locations, nobody approves, so "managers approve in time" goes largely untested. Only manual-mode locations test it.
   - **Fix:** name the one assumption v1 must test, and the beta metric and threshold that would prove it wrong. The ticket README already says "coworkers take offered shifts in time", which is fill rate / expiry rate. If manager approval speed still matters, say how the manual-mode slice of the beta will measure it.
2. **The intent contradicts the spec built on it, and one policy is misquoted.**

   | The intent says | Spec decision |
   |---|---|
   | "the manager approves" (option 1); auto-approve rules out of scope | Automatic approval is the default; manual mode is a location setting (v0.2) |
   | "Approval on web **and** mobile from day one (policy N3)" | Manual approval on mobile only; managers alerted by push + email (v0.4). Also, **N3 doesn't require approval on both surfaces**. It requires that the person is told before expiry "on a channel they actually use". |
   | "Push, in-app and web. No paid SMS." | Push + email |
   | Status: draft | Spec v0.5 and 15 Linear tickets are built on it |

   **Fix:** correct the N3 sentence. Add a short "Decisions since this intent" line pointing to the spec's change log (v0.2–v0.5), and set the status to approved with a date. Don't copy the spec into the intent; just stop it from contradicting the spec.
3. **Policy C6 conflict isn't flagged.** The intent puts "a change-history screen and export" out of scope for v1. Policy C6 says change history "is exportable (CSV) by account admins". The spec handles this as Legal question L7 ("Is the admin export (policy C6) required at GA?"), but the intent is silent.
   - **Fix:** add C6 to the constraints, with the L7 question.
4. **It's ~3 pages, not 1** (1,726 words; the template says "Aim for 1 page"). Marco asked for "what we're actually trying to achieve so we can pick".
   - **Fix:** link the competitor comparison instead of embedding it (sources: `inbox/competitors/`). Keep the 3–4 evidence rows that carry the argument. Keep only the open questions that block the spec.

## 3. Non-blocking suggestions

### Engineering (Priya / Sam)
- The edge cases a v1 must survive are named:
  - overnight overlap (WX-215);
  - weekly limit (C4);
  - role mismatch (interview 05);
  - two people taking at once ("the first to accept takes it");
  - expiry.
- One gap: what happens when the **offerer cancels after someone has taken the shift**. The spec covers it (UC-5); the intent doesn't need more than a mention.
- **Capacity line is out of date:** "There's no engineering estimate yet (backlog WX-221: '?')". WX-221 is now replaced by the hand-off project, and there's a 69-point PM estimate (still no engineering estimate). Update the reference.

### Design (Marco)
- **Naming is right:** "Give away a shift" in the product, "marketplace" only for the competitor (`policy-ux-writing`).
- **N2 is missing from the constraints:** every notification says what changed and what to do next, in under 90 characters. Worth listing, because notifications are what make or break v1.
- **Unspoken states:** "if nobody takes it" (expiry) is named. "Nobody is eligible" and "the offer is no longer available" aren't. That's fine for an intent, but name them as open design questions so they reach WX-315.

### Data (Lena)
- **Leading metrics are good and have baselines.** Time to fill uses the definition in `company/metrics.md` line 14.
- **Ambiguous primary metric.** "Schedule edits made after publishing … should go down": an approved hand-off is itself a post-publish change. Spec v0.4 fixed this by counting **manager-made** edits only, with a source tag (NFR-9). Align the intent's wording, or the metric can be read in two ways.
- **The no-show guardrail is blind for ~40% of accounts.** No-show rate only exists for "accounts using clock-in (~60%)" (`company/metrics.md` line 11). Beta accounts must use clock-in, or the guardrail can't fire.
- **WAU:** the Oct 12 outage is correctly excluded. Credit.
- **Events:** the intent doesn't need to list them. Note that `company/metrics.md` reserves `shift_swap_*` names; WX-316 decides between those and `shift_handoff_*`.

### Policy
| Rule | Applies? | How the intent complies | Concern |
|---|---|---|---|
| C1 Record every change | Yes | "record every hand-off, marking it as employee-initiated"; record captured from day one | — |
| C2 Voluntary means documented | Yes | Option 5 is rejected because manager broadcast stays employer-initiated | — |
| C3 Both workers consent | Yes | "the coworker accepts explicitly; no silent reassignment" | — |
| C4 Overtime visible; no auto-approve into overtime | Yes | Listed | — |
| C5 Notice windows | Partly: hand-offs are employee-initiated | Premium flag out of scope | Fine for v1. Harbor Foods (exercise 03) will ask, so keep it visible. |
| C6 Retention and export | Yes | Not addressed | **Blocking 3** |
| C7 Minors | Yes | Flagged: no minor flag in the data model | Resolved in spec (BR-16), pending Legal L5 |
| P1 Coworker visibility | Yes | Listed | — |
| P2 No reasons required | Yes | Listed | — |
| P3 Notifications don't leak | Yes | **Missing** | Spec section 11 covers it (first name + last initial). Add it to the intent's constraints. |
| P4 Analytics events: IDs only | Yes (beta metrics) | Not mentioned | Spec NFR covers it; fine for an intent |
| P6 New data fields | Yes (minors) | Not mentioned | Spec added `birth_date` with purpose; retention is with Kenji (L8) |
| N1, N3, N4 | Yes | Listed, but N3 is misread (Blocking 2) | — |

### Evidence and scope
- **Problem statement:** solution-free, except "it's the feature our main competitor wins deals with". Keep the competitor point, but phrase it as the problem ("we lose deals when CrewCal demos coverage"), not "the feature".
- **Interview 02 quote is cut short.** The quote stops before "That's worth paying more for." That sentence is a willingness-to-pay signal for the upmarket segment. Consider keeping it.
- **Scope:** v1 is small. The out-of-scope list is explicit, and the CrewCal-style marketplace and two-way swaps are deliberately deferred. Credit.

## 4. Flagged concerns (rows for the intent's constraints, or spec section 15)
| # | Concern | Raised by | Owner | Resolution | Status |
|---|---|---|---|---|---|
| I-1 | v1 has no admin CSV export of change history; policy C6 requires one | policy-compliance | Nadia Haddad | Spec L7: is the export required at GA? Until answered, it's a GA candidate. | Open |
| I-2 | Intent doesn't constrain lock-screen notification content | policy-privacy | Kenji Mori | Spec section 7 / 11: first name + last initial, no reasons | Resolved in spec; add to intent |
| I-3 | Intent misstates N3 as "approval on web and mobile" | policy-ux-writing | Marco Rossi | N3 = told before expiry on a channel they use; spec uses push + email | Open (intent fix) |
| I-4 | The riskiest assumption isn't tested by the default (automatic) mode | spec-review | PM | Pick one assumption and its beta metric; define how manual mode tests approval speed | Open |
