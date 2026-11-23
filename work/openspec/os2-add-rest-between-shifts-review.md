# OS2 review: `add-rest-between-shifts` (WX-226)

- **Change reviewed:** `exercises/assets/openspec-track/add-rest-between-shifts/` (proposal, design, tasks, deltas for `shift-assignment` and `notifications`). Drafted by Jonas Weber with Claude, 2026-11-17.
- **Reviewed against:** main specs in `openspec/specs/`, the active changes `fix-overnight-shift-overlap` (WX-215) and `add-shift-handoff`, the product spec `work/specs/hand-off-a-shift-spec.md` (v0.7), `work/roadmap.md`, the policy skills, `inbox/` (citations), `app/src/schedule.js` and `app/data/seed.json`.
- **Reviewer:** PM (Workforce), drafted with Claude, 2026-11-23.
- **How I worked:** the change was copied into scratchpad copies of `openspec/` only, never into this repo's `openspec/changes/`. Seed impact is reproducible with `node work/openspec/os2-rest-impact.js`.

## 1. Verdict (recommendation; the PM decides)

**Send back. This change shouldn't exist yet in this form.**

The problem is real for customers in rest-rule cities, and the roadmap already has a slot for it (`work/roadmap.md` D3: "hand-offs v1.1, sized once Legal answers L2"). But this draft isn't ready. The draft has problems in five groups. Groups 1–4 each contain blockers; group 5 is must-fix.

| # | Group | The problem, in short | What to do | Findings |
|---|---|---|---|---|
| 1 | **Business requirements aren't confirmed** | The "why" doesn't hold: the quote is invented, the Northline interview is about audit, not rest, and "Legal confirmed L2" is false. The value for each jurisdiction, split shifts and other locations are open Legal questions (L2). The change also jumps the roadmap (D3: decide after L2). | Write the case first: who asked, which locations are under rest laws, what it costs them, why now. Then get Nadia's L2 answer and write an intent. Until then there's nothing to approve. | E1–E4, S1 |
| 2 | **Inconsistent with other specs and changes** | It rewrites the same requirement as WX-215, so one of the two can't be archived. It silently brings rest into hand-off eligibility, against the v0.4 scope cut and AC 3. It removes the overtime warning that customers ask for and hand-offs rely on. It adds a second conflict-report requirement next to the existing one. | Rest becomes its own requirement, after WX-215. The overtime warning stays. Using rest in hand-offs is a separate decision. Modify the existing conflict report instead of adding a new one. | B1, B6, R1, B7 |
| 3 | **Contradictions and gaps inside the change** | The requirement contradicts its own scenarios: touching shifts are allowed, and "block" sits next to "warned appropriately". Design D3 doesn't build it (it misses both clopenings in the seed). The result depends on the order of assignments, and "rest" isn't defined. | Rewrite the requirement and scenarios so they can be tested (sketch in section 8). | B2–B5, B8, S7, S8 |
| 4 | **The new notification breaks policy** | A push to all staff names a coworker in full and asks them to "cover", which the product can't do. It breaks N1, P1 and P3, and the swaps it triggers end up recorded as employer-initiated (C2). | Delete it. At most, alert the manager. | N1–N3 |
| 5 | **The launch isn't ready** | It ships to everyone with no flag, beta or Support notice. A hard block meets the metric by itself. The impact is understated (50% of workers in the seed week). The tasks can't be verified, and sprint 24 has no capacity. | A product spec with rollout and metrics; a per-location warning, off by default; a pilot after L2; not in sprint 24. | S2–S6 |

`openspec validate --strict` is green, but it only checks the shape of each delta against today's baseline. It can't tell that a quote is invented, that two changes rewrite the same requirement, or that a scenario contradicts its own requirement.

**What should happen instead:** write the case (who asked, which of their locations are under rest laws, what it costs them today, why now) → Nadia answers L2 (which locations, which minimum) → a short intent (also split shifts, cross-location) → explore → re-propose minimum rest as **its own requirement**, **set per location and off by default**, that **warns the manager and doesn't block**, after WX-215 is archived. Not in sprint 24.

**PM decision (2026-11-23): warn, don't block.** When a manager assigns a shift with less rest than the location's minimum, the manager sees a warning and the assignment goes through, the same way the overtime warning works today (`openspec/specs/shift-assignment/spec.md:60-67`). There's no rest check today, and the manager is responsible for compliance. A warning only adds information and doesn't change who decides, so it doesn't need Legal sign-off. Legal (L2) still confirms which locations have a minimum and what it is. Block vs consent + premium becomes a Legal question only if rest is later used for hand-offs, where automatic approval has no manager to warn.

## 2. What I ran

| Check | Result |
|---|---|
| `openspec validate add-rest-between-shifts --strict` (scratchpad copy) | `Change 'add-rest-between-shifts' is valid` |
| `openspec validate --all --strict` with all 3 changes present | `Totals: 8 passed, 0 failed` (all three changes pass at the same time) |
| `openspec show add-rest-between-shifts --diff` | MODIFIED `Overlapping shifts`, ADDED `Rest violations in the conflict report`, **REMOVED `Weekly hour limit is a warning for managers`**, ADDED `notifications: Rest violation alert` |
| Archive simulation, both orders (section 5) | The second change to archive always aborts |
| Seed impact (section 6) | 3 short-rest pairs (3 of 6 workers) in one week at one location; design D3 catches 1 of them |
| Citation check (section 7) | 0 of 3 citations support the claim they're used for |

## 3. Findings, in five groups

Severity: **Blocker** = can't approve until fixed · **Must fix** = fix before apply · **Nit**.
"Where" refers to files in `exercises/assets/openspec-track/add-rest-between-shifts/`. IDs (E, B, R, N, S) are kept from the first draft, so references in sections 4–10 still work.

### 3.1 Business requirements aren't confirmed
Is this the right requirement at all? The evidence and the Legal basis don't hold, and the business decisions behind it are still open. These need confirmation from Legal and the PM before anyone writes behavior.

| # | Sev | Where | Finding | Evidence | Proposal: what to do and why |
|---|---|---|---|---|---|
| E1 | Blocker | `proposal.md:10` | **The SUP-4430 quote is invented.** The proposal quotes Casa Verde: "We got fined because our managers keep scheduling clopenings. Can ShiftNest stop them?" | Actual SUP-4430 (`inbox/research/support-tickets-oct-nov-2026.csv`, file line 12), category Payroll, "Overtime surprise": "Payroll shows 46h for one cook. He picked up a shift from a coworker without telling me. Can ShiftNest warn when someone is going over 40?" `grep -i "clopen\|rest"` across `inbox/` finds **no** ticket, interview or survey row about rest or clopenings. | Delete the quote. State honestly: "no customer request for rest rules in `inbox/`". Ask Jonas where the quote came from. **Why:** working agreement 1 (verbatim quotes only). The real ticket asks for the overtime warning that this change removes (P2). |
| E2 | Blocker | `proposal.md:7`, `design.md:12` (D2) | **"Legal confirmed in L2 that a 10-hour minimum is safe to apply to every customer" is false.** L2 is an open question. | Product spec section 10, L2 row (`work/specs/hand-off-a-shift-spec.md:143`): position "**Not in v1**"; open questions "Which of our customers' locations are affected and which values apply? Is 'not eligible' enough, or do we need consent + premium? Do rest rules count shifts at other locations of the same employer?" Flagged concern 2 (`:246`): status "PM decision; L2". Roadmap D3 (`work/roadmap.md:131-132`): "Ask Nadia to answer L2 first … Decide: PM, after Nadia's L2 answer". Our own v0.2 review (`work/reviews/hand-off-a-shift-spec-review.md:17`): values are "roughly 9–11 h depending on the law". | Remove the claim from the proposal and from D2. Get Nadia's L2 answer before anything else (use `roleplay`). **Why:** D1 (block) and D2 (10 h everywhere) both rest on this claim. Without it, neither decision has a basis. |
| E3 | Blocker | `proposal.md:4`, `:11` | **Interview 02 doesn't support "Northline needs it for its Seattle clubs".** Northline never mentions rest or clopenings. Their blocker is documentation of who initiated a change. | `inbox/research/interviews/02-derek-northline-ops-director.md`: line 10 "can we prove that when a shift changed less than 14 days out, it was the employee who asked for it?"; line 13 "Wants: a record of every change — who requested, who approved, when, why. Exportable."; line 15 "The audit trail is the blocker for going to Business tier." All 3 Northline tickets are about history and initiator: SUP-4414, SUP-4440, SUP-4469. Also, line 3: 11 locations, 3 in Seattle **and 2 in the Portland area**, but the header says "3 Seattle clubs". | Rewrite "Why" with the real evidence. Northline's Business-tier blocker is already on the roadmap: schedule change history (DMI-34) and hand-offs with `initiated_by`. If Jonas heard about clopenings from Northline directly, get it in writing via Aisha (CS) and cite it. **Why:** working agreement 3. Today the evidence for this change is one unverified ask, applied to ~1,850 accounts. |
| E4 | Blocker | `proposal.md:3`; whole change | **No ticket, intent or product spec behind the change, and it jumps the roadmap.** | WX-226 isn't in `inbox/planning/backlog.csv` (the last ID is WX-225) or in `work/tickets/`. `openspec/config.yaml:14-15` requires the proposal to link the intent and product spec and to list out of scope. Neither is done. Roadmap: minimum rest is in **Later** as "hand-offs v1.1", depending on Legal L2 (`work/roadmap.md:47`). D3 says "Decide: PM, after Nadia's L2 answer, by the phase 1 exit" (`:132`). | Don't approve a change. Write the case first: who asked, which of their locations are under rest laws, what it costs them today, and why now rather than after L2. Register WX-226 in the backlog as "needs Legal (L2)", then follow D3: L2 → intent → explore → propose. **Why:** this would reverse a roadmap decision through a spec review without the decision being made. |
| S1 | Blocker | `design.md:11-12` (D2); `proposal.md:13` | **One 10 h value for all ~1,850 accounts, with no setup.** That blocks managers where no rest law applies (most accounts), and may be too lenient where the law is stricter. | Our own review: "roughly 9–11 h depending on the law" (`work/reviews/hand-off-a-shift-spec-review.md:17`). The same row already recommends "**set per location** (off until Legal supplies values)". Outside knowledge, to confirm with Nadia (not legal advice): NYC fast food uses 11 h, Philadelphia 9 h. D2's cost argument ("a per-location setting would need work in the manager web app") is weak: WX-307 already builds per-location settings and deferred exactly this one ("Minimum rest setting (removed from v1)", `WX-307-location-settings.md:27`). Strategy, "why we win" no. 1: "Fastest schedule building for managers" (`company/strategy.md:8`). OKR 1: SMB churn. | Make it a per-location setting, off by default. Legal sets the minimum for each jurisdiction; the action is a warning, not a block (PM decision, B3). Reuse the WX-307 settings page. **Why:** customers without a rest law get no new errors, and customers with one get the right value. |

### 3.2 Inconsistent with other specs and changes
The change doesn't fit with what is already specified or proposed elsewhere: WX-215, hand-offs, the baseline `shift-assignment` spec and the customer evidence for the overtime warning.

| # | Sev | Where | Finding | Evidence | Proposal: what to do and why |
|---|---|---|---|---|---|
| B1 | Blocker | `specs/shift-assignment/spec.md:1-19` | **Collision with `fix-overnight-shift-overlap` (WX-215).** Both MODIFY `Overlapping shifts`, and MODIFIED replaces the whole block. This delta is also built on the stale baseline: it keeps "Two shifts on the same date overlap when…", which WX-215 replaces with "actual start and end date-times". | Archive simulation (section 5): in either order, the second archive aborts with "current spec contains scenario(s) not present in the modified block". WX-215 is a prerequisite of hand-offs (`openspec/changes/add-shift-handoff/proposal.md:6-7`; `work/tickets/WX-302-worker-offers-a-shift.md:7`). Archiving this change first blocks the hand-off critical path. | Don't touch `Overlapping shifts`. Add minimum rest as a **separate ADDED requirement** ("Minimum rest between shifts"), computed on actual date-times, and list WX-215 as a dependency. Archive WX-215 first. **Why:** overlap and rest are different rules with different owners of the value (engineering vs Legal). One block for both guarantees merge conflicts and contradictory scenarios (B2). |
| B6 | Blocker | Not in the proposal (side effect of B1 and B4) | **Hidden scope: hand-offs would get a rest rule nobody decided on.** Hand-off eligibility uses the `shift-assignment` overlap rule. If rest becomes part of that rule, hand-off eligibility changes silently. | `add-shift-handoff/specs/shift-handoff/spec.md:121` "by the `shift-assignment` overlap rule"; AC 3 at `:123-127`; out of scope at `add-shift-handoff/proposal.md:64`: "Minimum rest between shifts (Legal L2). Locations under rest rules stay out of the rollout"; `work/tickets/WX-307-location-settings.md:27`: "Minimum rest setting (removed from v1)"; product spec v0.4 log: "minimum rest is removed from v1". | Keep rest separate. Whether hand-off eligibility uses it is a separate PM decision (roadmap D3, "hand-offs v1.1"), made later as a MODIFIED delta on `shift-handoff`. **Why:** this would undo the v0.4 scope cut and break AC 3 without a decision. |
| R1 | Blocker | `specs/shift-assignment/spec.md:31-36`; `tasks.md:5` | **The change removes the manager overtime warning without saying so.** The proposal's "What Changes" doesn't mention it. The Reason mixes up two rules ("rest … protects workers from overwork more directly"; rest and weekly hours are different limits). The Migration says "None needed". | Customers ask for exactly this warning: SUP-4430 ("Can ShiftNest warn when someone is going over 40?"), SUP-4465 ("I don't want people swapping into overtime"), interview 01 line 20 ("it should stop them going into overtime"), interview 06 line 11 ("Maria won't give me more than 40 because of overtime, which I get"). Policy C4 (`.claude/skills/policy-compliance/SKILL.md:21`). Hand-offs assume it stays: `add-shift-handoff/design.md:6` ("over-limit assignments are only a warning") and `:21` (Non-Goal: "that stays a warning"); `shift-handoff/spec.md:139` ("unlike direct manager assignment, where going over is only a warning"). `worker-profile` "Part-time limit" (`openspec/specs/worker-profile/spec.md:25-28`) loses the check it describes. Task 1.2 breaks `app/test/schedule.test.js:71` ("going over max weekly hours is a warning, not an error") and the UI message at `app/public/index.html:72`. Seed: Keisha and Diego are at 40/40 h, so any extra shift triggers this warning today. | Drop the REMOVED block and task 1.2. **Why:** it's unrelated to rest. It goes against customer evidence and policy C4, and it makes a statement in another active change false. If someone wants to change the overtime warning, that needs its own change and its own decision. |
| B7 | Must fix | `specs/shift-assignment/spec.md:23-29` | **The conflict report gets a second, parallel requirement instead of a change to the existing one.** The new requirement names code instead of behavior. "Quickly and clearly" can't be tested. The output can't tell an overlap from a rest violation. | Baseline `Schedule conflict report` (`openspec/specs/shift-assignment/spec.md:69-75`): "list every pair of **overlapping** shifts". This is the classic mistake in `exercises/openspec/README.md` ("Adding a new rule next to an old one it contradicts"). The API returns bare ID pairs (`app/src/server.js:20`), and the UI paints them all the same red (`app/public/index.html:48-49`). | MODIFY `Schedule conflict report`: each entry has a type (`overlap` / `short_rest`) and the rest hours. Use a testable scenario from the seed: "s204 + s302 listed as short_rest, 8.5 h". No function names in requirements. **Why:** a manager has to know what to fix. A requirement should survive a refactor. |

### 3.3 Contradictions and gaps inside the change
Even taken on its own, the change can't be built or tested as written: the requirement, its scenarios and its design disagree, and key terms aren't defined.

| # | Sev | Where | Finding | Evidence | Proposal: what to do and why |
|---|---|---|---|---|---|
| B2 | Blocker | `specs/shift-assignment/spec.md:4` vs `:11-14` | **The requirement contradicts its own scenario.** The rule blocks a shift that "starts less than 10 hours after another of their shifts ends". The kept scenario "Shifts that only touch" (09:00–13:00, then 13:00–17:00 = 0 h rest) says "the assignment is allowed". | The same contradiction appears in other changes: WX-215 "Overnight shift followed by a touching shift → allowed" (`fix-overnight-shift-overlap/specs/shift-assignment/spec.md:22-25`), and hand-off AC 3 "they are eligible, because touching times don't overlap" (`add-shift-handoff/specs/shift-handoff/spec.md:127`). | Decide with Legal how split shifts and same-day shifts are treated (L2), then write explicit scenarios for each: touching shifts, split shift (e.g. 11:00–14:00 + 17:00–22:00), exactly 10 h, 9.5 h. **Why:** as written, every split shift in a restaurant would be blocked. That's the most common lunch + dinner pattern in our core segment. |
| B3 | Blocker | `specs/shift-assignment/spec.md:4`, `:16-19`; `design.md:9` | **Block or warn?** The requirement says "MUST block", and D1 says "Block, don't warn". The Clopening scenario says "the manager is **warned appropriately**". "Appropriately" can't be tested. | For the comparable overtime rule, the baseline already warns and doesn't block (`openspec/specs/shift-assignment/spec.md:60-67`). L2's "Is 'not eligible' enough, or do we need consent + premium?" (`work/specs/hand-off-a-shift-spec.md:143`) is framed for hand-offs, where automatic approval has no manager to warn. The same row says rest laws apply "often with consent and premium pay". | **PM decision (2026-11-23): warn, don't block** (section 1). Rewrite the requirement as a warning and make the scenario exact: "the assignment succeeds and the manager sees '<name> would have 8.5 h of rest after Tue Nov 24, 1:00–9:00 PM (this location's minimum is 10 h)'". **Why:** there's no rest check today, and the manager is responsible, as with overtime. A warning only adds information. A hard block takes away hours workers want ("I want more hours", `inbox/research/interviews/06-luis-casa-verde-line-cook.md:10`), and their option to consent and earn the premium where the law allows it. |
| B4 | Blocker | `design.md:15` (D3); `tasks.md:4` | **D3 doesn't build the behavior the spec describes.** `shiftsOverlap()` returns `false` whenever the dates differ (`app/src/schedule.js:32`). A 10 h buffer inside it misses every clopening, because those always span two dates. It does catch same-day pairs, including touching shifts. It "gets the rule for free" into every caller: `findConflicts`, `allConflicts` and hand-off eligibility. | Seed run (section 6): D3 flags 1 pair (Ben, same date). It misses both clopenings: Keisha s204 → s302 and Tyler s504 → s601, 8.5 h each. A same-date 09:00–13:00 + 13:00–17:00 pair is flagged (`true`). Every caller would label rest violations with the overlap message "Overlaps <name>'s shift …" (`schedule.js:66`). This also breaks WX-215's planned test 1.2: overnight followed by a touching shift is not an overlap (`fix-overnight-shift-overlap/tasks.md:5`). | Write a separate `restViolations(...)` check on absolute date-times, built after WX-215. Leave `shiftsOverlap` alone. Give it its own error text. **Why:** a shared function changes hand-offs and the conflict report without anyone deciding it (B6). |
| B5 | Must fix | `specs/shift-assignment/spec.md:4` | **The rule depends on the order of assignments.** It only checks rest **after** an earlier shift ("starts less than 10 hours after another of their shifts ends"), not rest **before** a later one. A manager who assigns Wednesday's open first and Tuesday's close second gets no error. | Seed: open shift s604 (Sat 13:00–21:00). Keisha holds s701 (Sun 06:00), so she'd have 9 h of rest. The requirement text allows this assignment; D3's symmetric buffer would block it. The spec and the design disagree. | State rest in both directions ("…or ends less than N hours before another of their shifts starts"), with one scenario per direction. **Why:** otherwise the result depends on which shift the manager clicks first. |
| B8 | Must fix | `specs/shift-assignment/spec.md:4` | **"Rest" isn't defined.** Rest is never defined as next start minus previous end on actual date-times, in the location's time zone. Daylight saving changes aren't covered, and neither are shifts at the employer's other locations. | The open L2 question: "Do rest rules count shifts at other locations of the same employer?" Keisha would work at the Pier store too (`inbox/research/interviews/03-keisha-daybreak-shift-lead.md:13`). | Define it in the requirement: absolute date-times in the location's time zone, plus a DST scenario. Make cross-location a stated v1 limitation until L2 is answered, the way hand-offs handled weekly hours (BR-11). **Why:** otherwise two engineers will build it two ways. |
| S7 | Nit | `specs/shift-assignment/spec.md:16-19` | No boundary scenarios: exactly 10 h (allowed?), 9 h 59 min. | Seed: Sofia, s304 (Wed 21:00) → s402 (Thu 07:00) = exactly 10.0 h. | Add a boundary scenario ("exactly the minimum → allowed"). |
| S8 | Nit | `specs/shift-assignment/spec.md:9` | Rest violations would reuse the "Overlaps <name>'s shift …" message (D3 shares `findConflicts`, `schedule.js:66`). | Two shifts with 8.5 h between them don't overlap. | Give it its own message with day, local time and the minimum (`policy-ux-writing`, Voice). |

### 3.4 The new notification breaks policy
The rest-violation push breaks the notification, privacy and compliance policies at once, and has no in-product action behind it.

| # | Sev | Where | Finding | Evidence | Proposal: what to do and why |
|---|---|---|---|---|---|
| N1 | Blocker | `specs/notifications/spec.md:3-9`; `proposal.md:18` | **The push goes to every worker at the location.** That's against policy N1 and the direction of WX-211. | `policy-ux-writing` N1 (`SKILL.md:15`): "Only notify affected people." Baseline `notifications` (`openspec/specs/notifications/spec.md:24`) marks the "everyone" behavior as the thing WX-211 will change. SUP-4411: "Half my staff now ignore notifications". Keisha "turned them off because … it's never about me" (interview 03 line 14). Fatigue undermines OKR 2 (worker WAU). | Remove the requirement. If anyone should hear about a rest violation, it's the **manager**, who can fix it, at publish time in the manager app. **Why:** the people who receive this push can't act on it, and it adds to the notification fatigue WX-211 is fixing. |
| N2 | Blocker | `specs/notifications/spec.md:8-9` | **The push shows a coworker's full name**, "Keisha Thompson", to every coworker, on the lock screen, and publicly ties her to a violation. The surname is invented: the seed and the interview have "Keisha T.". | `policy-privacy` P1 (`SKILL.md:14`): first name + last initial only. P3 (`:18`): no full names on the lock screen. Baseline `worker-profile` "Coworker visibility" (`openspec/specs/worker-profile/spec.md:31`). `policy-ux-writing` Voice: "Never imply a worker did something wrong". | Removing the requirement (N1) fixes this too. If any worker-facing copy survives, it needs a Kenji review and first name + last initial. **Why:** policy violation, and it publicly blames a worker for the manager's schedule. |
| N3 | Blocker | `specs/notifications/spec.md:4`, `:9` | **"Can you cover Wed 5:30 AM?" has no in-product path.** It pushes swaps back into texts and group chats. The manager then enters them as **employer-initiated** edits, which is the premium exposure Northline complains about. | Baseline `schedule-editing` (`openspec/specs/schedule-editing/spec.md:24`): only managers change published assignments. Hand-offs aren't live and exclude rest-rule locations (product spec section 13.2, `:210-212`). Policy C2 (`policy-compliance/SKILL.md:17`). Interview 02 line 11: premiums paid "because we can't document voluntary swaps". The copy has more problems: jargon ("clopening"), no date ("Wed 5:30 AM", where policy wants "Wed Nov 25, 5:30 AM"), N2 "what to do next" points nowhere, no N4 batching. "When the violation is detected" is undefined, so it could fire on every schedule load. On release day, every existing violation in every account would push to every worker. | Remove it. **Why:** it creates the very records (employer-initiated changes) that cost rest-rule customers money, and it works against Bet A ("bring shift changes into the product"). |

### 3.5 The launch isn't ready
Rollout, metrics, impact, tasks and capacity: what would have to be true to ship it safely, even once groups 1–4 are fixed.

| # | Sev | Where | Finding | Evidence | Proposal: what to do and why |
|---|---|---|---|---|---|
| S2 | Must fix | `design.md:17-18` | **"Ship to all accounts in the next release":** no flag, no beta, no kill switch, no Support notice. Existing schedules would suddenly show conflicts and block re-assignments. | `templates/spec.md:42`: "Flag, beta cohort, events to instrument, kill switch, success/stop criteria." Hand-off rollout (product spec section 13). Grace needs 1 week's notice (`company/team.md:27`). Even WX-215 plans a Support brief (`fix-overnight-shift-overlap/tasks.md:14`). Rollout and metrics belong in the product spec, not `design.md` (`openspec/config.yaml:7-8`). | Move rollout into a product spec. Use a per-location flag. Pilot with 1–2 rest-rule accounts after L2 (Northline Seattle/Portland, Daybreak Seattle), and brief Support. **Why:** a new hard block on every schedule is a support and churn risk. |
| S3 | Must fix | `design.md:18` | **The success metric "clopenings per location down 50% within 4 weeks" measures nothing useful.** It has no definition, no baseline and no events. A hard block meets it trivially (new short-rest assignments drop to ~0). It doesn't measure the customer outcome, and there's no guardrail. | Not in `company/metrics.md`. The customer pain in the evidence is premium pay (interview 02 line 12: "around eleven grand across the three Seattle clubs"), and that's **predictive-scheduling** premium, not rest. | Ask Lena to define the outcome metric, for example "short-rest pairs in published schedules at opted-in locations". Guardrails: shifts still open at publish, post-publish edits per location, blocked assignments per schedule, Support tickets. **Why:** we need to see whether we're protecting customers or just making scheduling harder. |
| S4 | Must fix | `proposal.md:29-31` | **The impact is understated.** The proposal says managers will "occasionally see a new error", and lists only `app/src/schedule.js` under code. | Seed (one location, one week, 24 assigned shifts): **3 short-rest pairs for 3 of 6 workers** (Keisha 8.5 h, Tyler 8.5 h, Ben 5 h). Open shift s402 loses a candidate (Ben, 1 h of rest). Today Keisha is the only one who can take open shift s604. With a symmetric rule, **nobody can**, so the shift can't be filled. Other code touched: manager web app (errors, conflict types), worker app and notification service (push), hand-off eligibility, tests. | Rewrite Impact with numbers. Before launch, ask Lena to run the rule over a sample of real published schedules, to size how often managers would see the warning. **Why:** "occasionally" is ~50% of workers in our own demo week. |
| S5 | Must fix | `tasks.md` | **The tasks break process and can't be checked.** 3.1 edits the main spec by hand. 4.1 is just "Add tests". There are no UI, Legal, Support or flag tasks, and no mapping to tickets or Linear. Task 1.2 breaks an existing test (R1). | `exercises/openspec/README.md:28`: main specs change only through archive, "never for behavior" by hand. `CLAUDE.md:68`: "every rule change needs a test". `openspec/config.yaml:17`: map each task group to its ticket and Linear issue. Hand-offs show the pattern: task 7.1, "Every scenario … has an automated test". | Replace 3.1 with "archive after release". Write one test task per scenario. Add tasks for the manager UI, Legal sign-off, the Support brief and the flag. Map each group to a ticket. **Why:** a tick in tasks.md should mean "done and verified". |
| S6 | Must fix | Planning | **There's no capacity for this in sprint 24, and the owners haven't reviewed it.** The rules engine belongs to Sam and notifications to Wei. Jonas (web) drafted it. | Sprint 24 (Nov 23 – Dec 4) has 8 working days. Sam is on call (~50%), and Wei is on FCM first (`inbox/planning/team-capacity.md:13-14`, `:27`). "Wei is our only notifications engineer, and WX-210 … is first in his queue" (`exercises/assets/openspec-track/wx-211-thread.md:29-30`). Owners per `openspec/README.md` (baselines table). | Tell Priya: not in sprint 24. Sam sizes it after L2. Wei only if a manager notification survives. **Why:** Priya's own rule is "commit to what we'll actually finish". |

## 4. Every behavior the change adds, alters or removes

| Behavior | Delta | In the proposal? |
|---|---|---|
| Block a shift that starts < 10 h after another of the worker's shifts | MODIFIED `Overlapping shifts` | Yes |
| Same-day touching and split shifts blocked (rule text), though a scenario says allowed | MODIFIED `Overlapping shifts` | **No** (B2) |
| Rest checked only after an earlier shift, not before a later one | MODIFIED `Overlapping shifts` | **No** (B5) |
| Hand-off eligibility gets the 10 h rule through the shared overlap rule | Side effect | **No** (B6) |
| Rest violations in the conflict list, with no type | ADDED `Rest violations in the conflict report` | Yes, partly (B7) |
| Manager overtime warning removed | REMOVED `Weekly hour limit is a warning for managers` | **No** (R1) |
| Push to every worker at the location, naming the worker | ADDED `notifications: Rest violation alert` | Yes, but against policy (N1–N3) |
| Applies to every account, no setting, no flag | `design.md` D2, Rollout | Yes (S1, S2) |

## 5. Cross-change analysis

**Requirements touched by more than one active change:**

| Requirement | `add-rest-between-shifts` | `fix-overnight-shift-overlap` | `add-shift-handoff` |
|---|---|---|---|
| `shift-assignment` / Overlapping shifts | MODIFIED (+ rest, old same-date wording) | MODIFIED (actual date-times; touching allowed) | Depends on it: eligibility (`shift-handoff/spec.md:121`), AC 3 |
| `shift-assignment` / Weekly hour limit is a warning | REMOVED | — | Depends on it: `design.md:6,21`; `shift-handoff/spec.md:139` |
| `shift-assignment` / Schedule conflict report | ADDED next to it (B7) | Scenario "conflict report lists the pair" | — |
| `notifications` | ADDED all-staff push | — | ADDED manager email (no clash by name; clashes with WX-211's direction) |

**Archive simulation** (scratchpad copies of `openspec/`, OpenSpec 2.1.1, `openspec archive <change> -y`):

- **Order A: WX-215 first, then rest.** WX-215 archives (`~ 1 modified`). Rest **aborts**: "current spec contains scenario(s) not present in the modified block: 'Overnight shift overlaps an early next-day shift', 'Overnight shift overlaps an evening shift on the same date', 'Overnight shift followed by a touching shift' … Aborted. No files were changed."
- **Order B: rest first, then WX-215.** Rest archives (`+ 2, ~ 1, - 1`). The overtime-warning requirement is gone, and `Overlapping shifts` carries the old same-date wording plus 10 h. WX-215 then **aborts**: "current spec contains scenario(s) not present in the modified block: 'Clopening'". WX-215 blocks `add-shift-handoff`, so the Q1 bet stalls.
- **The obvious "refresh" makes it worse.** The tool asks you to refresh the delta. Copying the current block into it and adding your own scenario puts "touching shifts are allowed" next to "less than 10 h is blocked". The scenarios contradict each other, so no merge of the two is correct (B2).
- **The tool's guard only catches dropped scenarios.** It doesn't stop a hand-edit of `openspec/specs/` (which tasks.md 3.1 asks for) from silently replacing one rule with the other.

## 6. Impact on `app/data/seed.json` (the math)

Source: `node work/openspec/os2-rest-impact.js`. Formula: rest = start of next shift − end of previous shift, on actual date-times (an overnight end moves to the next day). Violation if rest < 10 h. Inputs: 1 location (Daybreak Coffee — Harbor St), 6 workers, 27 shifts (24 assigned, 3 open), week of 2026-11-23.

| Worker | Previous shift | Next shift | Rest |
|---|---|---|---|
| Keisha T. | s204 Tue 13:00–21:00 | s302 Wed 05:30–13:30 | **8.5 h** |
| Tyler H. | s504 Fri 13:00–21:00 | s601 Sat 05:30–13:30 | **8.5 h** |
| Ben C. | s303 Wed 09:00–17:00 | s305 Wed 22:00–06:00 | **5 h** |
| (Amara O.) | s201 Tue 22:00–06:00 | s301 Wed 05:00–11:00 | −1 h = overlap, WX-215's case, not rest |

- **3 short-rest pairs; 3 of 6 workers (50%)** in one week at one location. That is not "occasionally".
- **Design D3, taken literally, flags 1 of the 3** (Ben's same-date pair). It misses both clopenings, which are the change's own headline scenario.
- **Open shifts:** s402 (Thu 07:00–13:00 barista) goes from 3 candidates to 2 (Ben: 1 h of rest after s305). For s604 (Sat 13:00–21:00 barista), Keisha is the only worker without an overlap. A symmetric rule blocks her (9 h before s701), so **nobody** can fill the shift. Today she can, with an overtime warning (40 h + 8 h = 48 h, limit 40 h).
- **Overtime warning (R1):** Keisha 40/40 h and Diego 40/40 h. Today any extra shift for them shows the warning. After the change, nothing would.
- **Data-quality caveat:** this is a hand-made demo week, not a sample of real schedules. It shows the rule bites often in a café pattern; it isn't a base rate. Ask Lena for a real sample (S4).

## 7. Citation check

| Claim in the change | Cited source | What the source says | Verdict |
|---|---|---|---|
| "We got fined because our managers keep scheduling clopenings. Can ShiftNest stop them?" | SUP-4430, Casa Verde | "Payroll shows 46h for one cook. He picked up a shift from a coworker without telling me. Can ShiftNest warn when someone is going over 40?" | ❌ Invented quote; the topic is overtime |
| Northline "needs it for its Seattle clubs" | Interview 02 | Audit trail and proof that the employee initiated a change; no mention of rest | ❌ Misattributed |
| "Legal confirmed in L2 that a 10-hour minimum is safe to apply to every customer" | L2 | L2 is an open question; values "roughly 9–11 h depending on the law" | ❌ False |
| "Seattle, Oregon, Chicago, NYC and Philadelphia all set a minimum rest period" | (none) | Matches the L2 row (product spec `:143`), which adds "often with consent and premium pay", a part the change leaves out | ⚠️ True but incomplete |

## 8. What a re-proposal could look like (sketch, after L2)

```markdown
## ADDED Requirements

### Requirement: Minimum rest between shifts
For a location with a minimum rest set, when a manager assigns a worker a shift and the time between that shift and
another of their shifts is below the minimum, the system SHALL show the manager a warning and SHALL NOT block the
assignment. Rest SHALL be measured from one shift's end to the next shift's start, on actual date-times in the
location's time zone. Locations without a minimum set are not checked. [L2]

#### Scenario: Clopening at a location with a 10-hour minimum
- **GIVEN** a location with a 10-hour minimum rest, and a worker assigned Tue 13:00–21:00
- **WHEN** a manager assigns them Wed 05:30–13:30
- **THEN** the assignment succeeds
- **AND** the manager sees "<name> would have 8.5 h of rest after Tue Nov 24, 1:00–9:00 PM (minimum 10 h here)"

#### Scenario: Later shift assigned first
- **GIVEN** the same location, and a worker assigned Wed 05:30–13:30
- **WHEN** a manager assigns them Tue 13:00–21:00
- **THEN** the assignment succeeds and the manager sees the same warning

#### Scenario: Exactly the minimum
- **GIVEN** the same location, and a worker assigned Wed 13:00–21:00
- **WHEN** a manager assigns them Thu 07:00–13:00
- **THEN** the assignment succeeds with no warning

#### Scenario: Location without a minimum
- **GIVEN** a location with no minimum rest set
- **WHEN** a manager assigns a worker Tue 13:00–21:00 and Wed 05:30–13:30
- **THEN** the assignment succeeds with no warning, as today
```

Plus: a MODIFIED `Schedule conflict report` with typed entries; a location setting (reusing WX-307); no change to `Overlapping shifts` or to the overtime warning; no worker push.

## 9. Messages to send

### 9.1 Reply to Jonas (draft, under 120 words)

> Hi Jonas, thanks for picking this up. The clopening problem is real, but I can't approve this yet. Validate only checks
> the format. (1) There's no case yet: SUP-4430 is an overtime ticket, interview 02 never mentions rest, and Legal hasn't
> answered L2. (2) It modifies the same "Overlapping shifts" requirement as WX-215, so one of them can't be archived, and
> it quietly removes the overtime warning. (3) The all-staff push breaks our notification and privacy rules. Next: write
> the case, get Nadia's L2 values, then re-propose rest as its own per-location rule, off by default, that warns the
> manager instead of blocking. Not for sprint 24. Details: `work/openspec/os2-add-rest-between-shifts-review.md`.

### 9.2 Summary table to share (final)

**add-rest-between-shifts: sending back, not for sprint 24**

**Recommendation: warn, don't block.** When a manager assigns a shift with less rest than the location's minimum, show a warning and let the assignment go through, the same way the overtime warning works today. The manager stays responsible, as now. Legal (L2) only confirms which locations have a minimum and what it is.

| # | Problem | What's needed |
|---|---|---|
| 1 | **No case for doing this.** The evidence doesn't hold: the SUP-4430 quote isn't in the ticket (that ticket is about overtime), interview 02 is about audit, not rest, and "Legal confirmed L2" is false. No ticket or interview asks for rest rules. | Write the case first: who asked, which of their locations are under rest laws, what it costs them today, and why now rather than after L2 (roadmap D3). Get Nadia's answer on L2. |
| 2 | **Conflicts with other specs.** It modifies the same requirement as WX-215 (one of them can't be archived), quietly adds rest to hand-offs, and removes the overtime warning. | Rest as its own requirement, after WX-215. Keep the overtime warning. |
| 3 | **Contradicts itself.** The rule contradicts its scenarios (touching shifts; "block" vs "warned"), and design D3 misses both clopenings in the seed. | A testable requirement and scenarios. |
| 4 | **The push breaks policy.** It goes to all staff, uses a coworker's full name, and asks people to "cover" with no way to do it in the app (N1, P1, P3). | Remove it. At most, alert the manager. |
| 5 | **Not ready to launch.** One 10 h value for every account, a hard block, no flag or beta, and 3 of 6 workers affected in the seed week. | A per-location setting, off by default, with a warning (see above). Pilot after L2. |

Validate is green, but it only checks the format. Full review: `work/openspec/os2-add-rest-between-shifts-review.md`

## 10. Open questions

1. **Nadia Haddad (Legal), L2:** which of our customers' jurisdictions, which minimum each, split shifts, and do shifts at the same employer's other locations count? (Block vs consent + premium only matters if rest is later used for hand-offs.)
2. **Jonas Weber:** where did the SUP-4430 wording and the Northline clopening request come from? Is there a source outside `inbox/`?
3. **PM (roadmap D3):** does minimum rest stay "hand-offs v1.1, after L2", or does it become its own scheduling feature for direct assignment too? Decide this before anyone writes a new proposal.
4. **Lena Fischer:** how often are there short-rest pairs in real published schedules, overall and in rest-rule cities? This sizes how often managers would see the warning, and gives the baseline for S3.
5. **Sam Okoro:** does any caller depend on `shiftsOverlap` staying a pure overlap check (hand-off eligibility after WX-215)?
6. **Kenji Mori / Marco Rossi:** only if a worker-facing message survives. None is recommended.
