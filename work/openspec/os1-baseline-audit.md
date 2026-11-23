# OS1 — Baseline audit: `shift-assignment` and `worker-profile`

- **Status:** draft by Claude for PM review · 2026-11-23
- **Audited:** `openspec/specs/shift-assignment/spec.md`, `openspec/specs/worker-profile/spec.md`
- **Against:** `app/src/schedule.js`, `app/src/server.js`, `app/public/index.html`, `app/data/seed.json`, `app/test/schedule.test.js` (on `main` @ `df55209`)
- **Exercise:** `exercises/openspec/os1-baseline-audit.md`
- **No changes made** to `app/` or `openspec/specs/`.

## How behavior was checked
Every behavior claim below was **run**, not only read:
- `cd app && npm test` → 9 tests, 9 pass, 0 fail.
- `node work/openspec/os1-probes.js` → probes **P1–P24** (read-only; re-run it to check any row).
- Server probes **S1–S2** (in-memory server, seed data):
  ```bash
  PORT=3999 node app/src/server.js &
  curl -s localhost:3999/api/schedule                     # S1
  curl -s -X POST localhost:3999/api/shifts/s103/assign \
       -H 'Content-Type: application/json' -d '{"workerId":"w4"}'   # S2
  ```
  - S1 → keys `location, workers, shifts, hours, conflicts`; each worker is the full record, e.g.
    `{"id":"w2","name":"Diego M.","roles":["barista"],"maxWeeklyHours":40,"unavailableDates":["2026-11-26"]}`;
    `hours` = `{"w1":40,"w2":40,"w3":30,"w4":24,"w5":16,"w6":38}`; `conflicts` = `[]`.
  - S2 → HTTP **200** with no auth header of any kind.

**Status key:** ✅ matches · ⚠️ drift (code does something else) · 🕳 gap (spec silent or ambiguous, code decides) · ❓ unverifiable here (no code in this slice; source is a policy, ticket or doc).

---

## 1. `shift-assignment` (source: the code, owner Sam Okoro)

| Requirement · scenario | What the code does | Run evidence | Test | Status |
|---|---|---|---|---|
| **R1 Shift duration and overnight shifts** — Daytime shift 09:00–17:00 = 8h | `shiftDurationHours`, `schedule.js:17-22` | P1 → `8` | `schedule.test.js:37` | ✅ |
| R1 — Overnight shift 22:00–06:00 = 8h | `end <= start` → add 24h, `schedule.js:20` | P1 → `8` | `schedule.test.js:38` | ✅ |
| R1 — end == start | Same rule → a **24h** shift. The spec's wording ("or equal to") implies this, but doesn't say whether a 24h shift is valid | P2 → `24` | none | 🕳 minor |
| **R2 Weekly hours** — "sum of every shift … in the schedule's week" | `weeklyHours` sums **every shift in the schedule object** for that worker. There is no week filter, `schedule.js:24-28`. Correct only while a schedule holds exactly one week (seed: `weekStart` 2026-11-23, all shifts 23–29, `seed.json:6,16-49`) | P4 → three 8h shifts in three different weeks = `24` | none | ⚠️ latent |
| R2 — Overnight counts in full toward the week of its start date | No week logic at all; full duration is always added | P3 → `16` | none | ✅ (trivially) |
| R2 — Scenario "Two shifts in one week" (8h day + 8h overnight = 16h) | as above | P3 → `16` | **none**: `schedule.test.js:41-45` checks one shift per worker (`a`=8, `b`=8) | ✅ untested |
| **R3 Role match** — Worker lacks the role | Blocks with `` `${name} is not trained for role "${role}"` ``, `schedule.js:59-61`; text matches the spec exactly | P5 → `["A is not trained for role \"baker\""]` | `schedule.test.js:59-63` (regex `/not trained/` only) | ✅ |
| **R4 Unavailable dates** — Worker unavailable that day | Blocks with `` `${name} is unavailable on ${date}` ``, `schedule.js:62-64`; text matches exactly | P6 → `["A is unavailable on 2026-11-26"]` | `schedule.test.js:65-69` (regex) | ✅ |
| **R5 Overlapping shifts** — rule: "same date … each one starts before the other ends" | `shiftsOverlap` returns false for different dates, then compares **raw clock minutes**, `schedule.js:31-38`. An overnight end (06:00) is read as early morning of the **same** day, so even a same-date overlap is missed | P10 → Mon 22:00–06:00 vs Mon 23:00–23:30 → **allowed** (`true`); P24 → Mon 22:00–06:00 vs Mon 18:00–23:00 → allowed, conflict report `[]` | none | ⚠️ **drift** |
| R5 — overnight vs next-day shift | Not compared (different date). This is the baseline's own "known gap", fixed by `fix-overnight-shift-overlap` (WX-215) | P11 → Mon 22–06 vs Tue 05:30–13:30 → allowed; P15 → seed: Ben `s305` + `s403` allowed | none | ✅ (as documented; known-wrong) |
| R5 — Scenario "Daytime overlap" | Blocks with `Overlaps <name>'s shift <id> (<date> <start>-<end>)`, `schedule.js:65-67` | P8 → `["Overlaps A's shift p (2026-11-23 09:00-17:00)"]` | `schedule.test.js:47-49`, `53-57` | ✅ |
| R5 — Scenario "Shifts that only touch" | Strict `<`, so 13:00 = 13:00 is not an overlap | P9 → allowed (`true`) | **none**: `schedule.test.js:50` compares `x1`/`x3`, which are on different dates | ✅ untested |
| **R6 Weekly hour limit is a warning** — Assignment over the limit (36h + 6h, limit 40) | Warning, not error; strict `>`, `schedule.js:69-75`. Text matches exactly. The UI shows it after assigning, `index.html:72` | P12 → `ok:true`, `"A would be at 42h this week (limit 40h) — overtime"`; P13 → exactly 40h → no warning | `schedule.test.js:71-81` (limit 16, 16h + 2h, regex `/overtime/`; line 74 checks at-limit) | ✅ partial test |
| R6 — "for managers" | Code has no notion of who assigns; the warning goes to any caller (`server.js:51-57`) | S2 → 200 without auth | none | 🕳 (see §3) |
| **R7 Schedule conflict report** — Conflict listed | `allConflicts`, `schedule.js:95-106`; sent on load as `conflicts` (`server.js:16-21`), highlighted in the grid (`index.html:48-49`). Uses the same `shiftsOverlap`, so it inherits R5's misses | P16 → daytime pair `[["p","q"]]`; P14 → seed returns **`[]`** although Amara's `s201` (Tue 22:00–06:00) and `s301` (Wed 05:00–11:00) overlap (`seed.json:22,27`) | **none**: `allConflicts` isn't even imported in the tests (`schedule.test.js:5-12`) | ✅ untested (inherits R5) |

## 2. `worker-profile` (source: `seed.json` + policy P1, owner to be confirmed, Linear DMI-14)

| Requirement · scenario | What the code does | Run evidence | Test | Status |
|---|---|---|---|---|
| **R1 Worker record** — name, one or more roles, weekly limit, unavailable dates | Data shape only: `schedule.js:6` and `seed.json:9-14` have `id, name, roles[], maxWeeklyHours, unavailableDates[]`. No code creates, edits or validates workers. The server has three routes, none of them for workers (`server.js:4-6`), so "one or more roles" is not enforced anywhere | — | none | ✅ shape · ❓ "one or more" |
| R1 — Scenario "Worker with two roles": manager opens their profile, both roles shown, either usable | **No profile screen** in this slice. Roles are shown in the schedule grid (`index.html:57`). Either role can be used: `roles.includes(...)`, `schedule.js:59` | P17 → seed Keisha (`barista`, `shift_lead`) can take `s402` (barista) and `s401` (shift_lead), no errors | none (fixture workers have one role each, `schedule.test.js:17-18`) | ✅ assignment · ❓ profile |
| **R2 Weekly hour limit** — default 40h | **No default anywhere.** `maxWeeklyHours` is only read (`schedule.js:71,73`; `index.html:59`). A missing limit makes `projected > undefined` false, so the worker **never** gets an overtime warning. Hidden in the demo because every seed worker has an explicit limit (`seed.json:9-14`) | P18 → no limit, 56h → `ok:true`, `warnings: []` | none | ⚠️ **drift** |
| R2 — "a manager MAY set a lower limit" | No route or UI sets a limit (`server.js:4-6`). Nothing enforces "lower": a limit above 40 is used as-is | P20 → limit 80, 56h → no warning | none | ❓ set · 🕳 "lower" |
| R2 — Scenario "Part-time limit" 24h → checks use 24h | The check uses the worker's own `maxWeeklyHours`, `schedule.js:71`. Seed Sofia has 24 (`seed.json:13`) | P19 → limit 24, 25h → `"A would be at 25h this week (limit 24h) — overtime"` | partial: `schedule.test.js:71-81` uses Ana's limit of 16 (`:17`) | ✅ partial test |
| **R3 Coworker visibility** — first name + last initial, role, same-location shifts; never phone, email, wage, hour totals, availability reasons | **No worker-facing view in this slice.** The requirement comes from policy P1 (`.claude/skills/policy-privacy/SKILL.md:14-15`), not from code. What the code shows instead: the only data API, `GET /api/schedule`, has no auth and returns every worker's full record **plus all hour totals** (`server.js:16-21,48-49`). Names are stored already shortened (`"Diego M."`, `seed.json:10`); no code formats them. Workers have no location field; there is one location (`seed.json:2-7`). There are no phone, email or wage fields to leak (`schedule.js:6`) | S1 (see top) | none | ❓ (policy, not code) |
| R3 — Scenario "Coworker list" shows "Diego M. · barista", no contacts or hours | Not built in this slice | — | none | ❓ |

## 3. What the code decides that the specs don't mention
Ordered by how much it matters for the next changes (`add-shift-handoff`, WX-215).

| # | Behavior in code | Evidence | Why it matters |
|---|---|---|---|
| C1 | **Assigning a shift that someone already holds silently replaces them.** There is no "already assigned" check, error, warning or notice. `assignShift` just overwrites `workerId` (`schedule.js:88-91`). The UI only offers open shifts (`index.html:51,61-62`), but the API accepts any shift | P21 → `s103` `{"before":"w2","after":"w4"}`; S2 → 200 | `add-shift-handoff` creates exactly this path (giver → taker). The baseline should describe it, and the change must decide what happens to the previous holder. |
| C2 | **No actor, no permissions.** No auth and no manager/worker distinction on assign (`server.js:51-57`), although the spec says "when a manager assigns" throughout | S2 → 200 with no credentials | Hand-off is worker-initiated. Auth belongs to Platform (Raj Patel), so this can't be verified here, but the baseline shouldn't imply a check exists in this code. |
| C3 | **An overnight shift may run into an unavailable day.** Only `shift.date` is checked (`schedule.js:62`) | P7 → unavailable 11-26, shift 11-25 22:00–06:00 → allowed | Same family of overnight bugs as WX-215. |
| C4 | **Weekly hours are not scoped to a week** (`schedule.js:24-28`) | P4 | Becomes wrong as soon as a schedule spans more than one week. |
| C5 | **Exactly at the limit is not overtime** (strict `>`, `schedule.js:71`) | P13; tested at `schedule.test.js:74` | Consistent with "over", but worth its own scenario: overtime is the core of Maria's ask (`inbox/research/interviews/01-maria-casa-verde-gm.md` line 20). |
| C6 | **All failures come back together**, not just the first; unknown shift or worker IDs are rejected (`schedule.js:55-57`); the server answers 422 on any error (`server.js:55`) | P23 → role + unavailable + overlap errors in one response; P22 → `["Unknown shift nope"]` | Low. One scenario would pin it. |
| C7 | Schedule state is kept in memory and reset on restart (`server.js:3`) | — | Mini-app artifact, not a product rule. Ignore. |

## 4. Scenario-to-test coverage
- **`shift-assignment`:** 9 scenarios. 5 tested (R1 ×2, R3, R4, R5 daytime), 1 partly (R6: same logic, different numbers). **Not tested: R2 "Two shifts in one week", R5 "Shifts that only touch", R7 "Conflict listed".**
- **`worker-profile`:** 3 scenarios. None tested directly. R2 "Part-time limit" is partly covered by `schedule.test.js:71-81`.
- **Exact messages aren't protected.** Tests match error text by regex (`/not trained/`, `/unavailable/`, `/Overlaps/`, `/overtime/`). The exact messages quoted in the spec could change and every test would still pass.

## 5. Findings and proposed routes (PM decides)

| # | Finding | Route | Who confirms |
|---|---|---|---|
| F1 | R5: an overnight shift doesn't overlap a shift **on the same date** (P10, P24). The spec text says it should. | **PM decision: added to WX-215 (Linear DMI-6) as a second case** (§7), with a scenario and a test task in `openspec/changes/fix-overnight-shift-overlap`. Don't edit the baseline to match the bug. | Sam Okoro |
| F2 | R2: weekly hours aren't scoped to a week (P4). | **PM decision: ask Sam first** (Q1). If any caller passes more than one week, file the bug drafted in §7; if not, state "hours are computed per location-week" in the baseline. | Sam Okoro (Q1) |
| F3 | worker-profile R2: there is no 40h default; a worker without a limit never gets an overtime warning (P18). | **PM decision: open question** (§7): is a default needed at all, and what value? | Sam Okoro, Nadia Haddad; owner via Daniel Okafor (Q2) |
| F4 | worker-profile R2: nothing sets a limit or enforces "lower" (P20). | **Unverifiable here.** Mark it in the baseline as coming from policy or intent, not code. | Owner TBC, DMI-14 |
| F5 | worker-profile R3 comes from policy P1, not code, and the only API exposes all hour totals with no auth (S1). | **Unverifiable here.** Label it ❓ in the baseline, which already says "mock". Ask which endpoint the worker app uses. | Kenji Mori (Q3) |
| F6 | C1: silent reassignment of a held shift (P21). | **The spec is incomplete about today.** Add a requirement describing current behavior once Sam confirms it's intended; the hand-off change then modifies it. | Sam Okoro (Q1) |
| F7 | C3: an overnight shift into an unavailable day is allowed (P7). | **Probably a bug.** Add it to WX-215's scope or a new change; the PM decides. | Sam Okoro |
| F8 | C2: there's no actor or permission model in this code. | **Unverifiable here** (auth is Platform's). Don't let the baseline imply a manager-only check. | Raj Patel, if needed |

## 6. Questions for owners
1. **Sam Okoro** (one message, four asks):
   - **Weeks (F2):** `weeklyHours` sums every shift in the schedule object it gets; there is no week filter (P4). Does any real caller pass shifts from more than one week, for example a multi-week calendar view or the overtime check hand-offs will need for the taker?
   - **Locations (F2):** a schedule object holds one location (`seed.json:2-7`). If a worker works at two locations, are their hours added up across both before the overtime check?
   - **Default limit (F3):** does a 40h default exist anywhere outside this slice (database, onboarding, import)? In this code a worker without a limit never gets an overtime warning (P18).
   - **Reassignment (F6):** is it intended that assigning a shift someone already holds silently replaces them (P21)?
2. **Nadia Haddad** (after Sam's answer on the default): should every worker have a weekly hour limit by default, and what value? Is 40h right everywhere, or does it depend on the location? Policy C4 needs a limit to show overtime before approval (`.claude/skills/policy-compliance/SKILL.md:21-22`). The final call belongs to the `worker-profile` owner, who **Daniel Okafor** still has to name (Linear DMI-14).
3. **Kenji Mori:** Which endpoint feeds the worker app's coworker list? Here, `GET /api/schedule` returns every worker's hour totals and unavailable dates with no auth (S1). If the worker app uses it, P1 is broken today.

## 7. Drifts: decisions and actions (PM, 2026-11-23)
This table covers the ⚠️ drifts only. Gaps and unverifiable items (C1 silent reassignment, C3 overnight into an unavailable day, F4, F5, F8) stay open in §5–6.
The R2 bug is a draft, not filed: it waits on Sam's answer (§6, Q1). The same-date R5 case was added to WX-215 in Linear on 2026-11-23.

| Requirement | Status | Evidence | Test? | What we do |
|---|---|---|---|---|
| `shift-assignment` **R2 Weekly hours** | ⚠️ drift (latent) | `weeklyHours` sums every shift in the schedule object; there's no week filter (`schedule.js:24-28`). P4: three 8h shifts in three different weeks → **24h** | **No.** `schedule.test.js:41-45` has one shift per worker | **Ask Sam first (§6, Q1)**, then file this **bug draft** if any caller passes more than one week. **Title:** Weekly hours count shifts from every week in the schedule, not only the schedule's week. **Steps:** one worker holds 8h shifts on 2026-11-23, 2026-11-30 and 2027-01-04 in one schedule; compute their weekly hours. **Expected:** 8h for the week of 2026-11-23 (`shift-assignment` R2). **Actual:** 24h. **Impact:** wrong hour totals and wrong overtime warnings (R6) as soon as a schedule holds more than one week. No visible impact today: the seed and the UI hold one week. **Severity:** S4 proposed (latent). **Owner:** Sam Okoro. **Close as "works as designed"** if Sam confirms a schedule is always one location-week; then state that assumption in the baseline. |
| `shift-assignment` **R5 Overlapping shifts**: overnight vs **next-day** shift | ⚠️ known bug, documented in the baseline | P11: Mon 22:00–06:00 vs Tue 05:30–13:30 → allowed. P15: seed, Ben `s305` + `s403` → allowed. P14: seed conflict report `[]` although Amara's `s201` and `s301` overlap. Customer reports: SUP-4445, SUP-4455, SUP-4471, SUP-4480 (2 accounts: Daybreak Coffee, Rise & Grind Bakery) | **No** | **Existing bug: WX-215, Linear [DMI-6](https://linear.app/happyfannybear/issue/DMI-6/wx-215-overnight-shifts-not-flagged-as-overlapping).** Change: `openspec/changes/fix-overnight-shift-overlap/`. Owner: Sam Okoro. On the roadmap as Not Started, needs estimate, on the hand-off critical path (`work/roadmap.md:28`). Nothing new to file. |
| `shift-assignment` **R5 Overlapping shifts**: overnight vs **same-date** shift | ⚠️ drift: the spec says same-date overlaps are blocked | P10: Mon 22:00–06:00 vs Mon 23:00–23:30 → allowed. P24: Mon 22:00–06:00 vs Mon 18:00–23:00 → allowed, conflict report `[]` | **No** | **Added to WX-215, Linear [DMI-6](https://linear.app/happyfannybear/issue/DMI-6/wx-215-overnight-shifts-not-flagged-as-overlapping), as a second case on 2026-11-23** (no separate bug). **Case:** An overnight shift doesn't block a same-date shift that starts before midnight. **Steps:** a worker holds Mon 2026-11-23 22:00–06:00; a manager assigns them Mon 2026-11-23 18:00–23:00. **Expected:** blocked with "Overlaps <name>'s shift …" (`shift-assignment` R5: same date, each starts before the other ends), and the pair appears in the conflict report (R7). **Actual:** the assignment is allowed (`ok: true`) and the conflict report is empty. **Cause:** `shiftsOverlap` compares clock times and reads the overnight end (06:00) as that same morning (`schedule.js:31-38`). **Impact:** a closing shift and an overnight shift can be double-booked with no warning to the manager. **Customer reports:** none found in `inbox/`; every report is the next-day case (WX-215). **Severity:** S3 proposed (a core check gives a wrong answer, but no reports yet). **Owner:** Sam Okoro. **Fix:** same function as WX-215, and WX-215's new rule ("actual start and end date-times") already covers it, but none of its scenarios did. **Done:** scenario "Overnight shift overlaps an evening shift on the same date" and test task 1.4 added to `openspec/changes/fix-overnight-shift-overlap/`. |
| `worker-profile` **R2 Weekly hour limit**: default 40h | ⚠️ drift → **open question** | No default anywhere: the limit is only read (`schedule.js:71,73`; `index.html:59`). P18: a worker with no limit at 56h → no warning. The seed hides it, because every worker has an explicit limit (`seed.json:9-14`) | **No** | **Question, not a bug yet:** should every worker have a weekly hour limit by default, and what value? Today a worker without a limit never gets an overtime warning. **Questions written up in §6 (Q1 for Sam, Q2 for Nadia).** **Who to ask:** **1) Sam Okoro** for the fact: does a default exist anywhere outside this slice (database, onboarding, import)? He owns the scheduling rules engine (`company/team.md:10`). **2) Nadia Haddad** (Legal) for the need: policy C4 says the approver must see overtime before approving, and auto-approval must never approve into overtime (`.claude/skills/policy-compliance/SKILL.md:21-22`). A worker with no limit can't be checked at all, which matters for hand-off auto-approval. The right value may depend on the location's labor law. **3) The `worker-profile` owner** decides. They aren't named yet (Linear DMI-14), and **Daniel Okafor** is the one to name them: WX-308 already waits on "Daniel: owners + sign-off" (`work/tickets/README.md`). |

## Not done in this draft
- OS1 step 5: the evidence level of `schedule-editing`, `notifications` and `attendance`.
- No baseline edits. Per OS1 step 6, any edit goes in its own commit after the owner confirms.
- Step 3 asks the PM to check at least two claims personally. Good candidates: **P10** (the drift) and **P21** (silent reassignment).
- Then run `/coach os1`.
