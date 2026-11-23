# Decision: WX-211 notifies only workers whose own shifts changed, says what changed, and sends one push per worker per publish; the hand-off change owns its overlaps

- **Date:** 2026-11-23 · **Decider:** Workforce Experience PM
- **Consulted:** not yet. Wei Zhang, Marco Rossi, Priya Nair and Nadia Haddad review this in the PR (see "Open items") · **Informed:** Grace Liu (Support), Daniel Okafor (VP Product)
- **Status:** decided by the PM on F1–F6; F5 needs Marco's sign-off on a policy gap; F7 waits for Nadia
- **Builds on:** [WX-211 explore](../openspec/os3-wx-211-explore.md) (evidence, current behavior, full "affected" table), `inbox/planning/backlog.csv` line 5 (WX-211), [roadmap](../roadmap.md) line 29, baseline `openspec/specs/notifications/spec.md` lines 18–24, change `openspec/changes/add-shift-handoff/`

## Context
WX-211 ("Only notify affected workers on republish", 5 points, backend) has been "ready" for a month. The one-line ask hides seven choices that change what the spec says and what Wei builds. Today every republish sends "Your schedule was updated" to every worker at the location (baseline `notifications`, scenario "Republish after one change"). That breaks our own policy N1 ("Never 'Your schedule was updated' to everyone", `policy-ux-writing` line 15) and N2 ("says what changed", line 16).

Evidence in brief (details and math in the explore doc): 3 accounts asked through Support (SUP-4411, SUP-4442, SUP-4476; 13 locations, about $13.9K ARR at list price, 0.14% of ARR). One more account said the same in an interview (Daybreak Coffee, interview 03 line 14). At least one more account said it in NPS (N-1023, 10–24 locations). No churned account names it. The signal is consistent but small. The stronger reasons are policy N1/N2, and that hand-off offers depend on workers keeping push turned on.

## Options and decisions

| Fork | Options | Decision | Why |
|---|---|---|---|
| **F1** Scope | A: only change *who* gets the push. B: who, **and** the push says what changed | **B** | A ships a feature that still breaks N2 and ignores half of Casa Verde's complaint: "it says nothing about what changed" (interview 01 line 16). |
| **F2** Who is "affected" | A: the worker's own set of shifts differs (shift added or removed, or date, time, role or location changed). B: any shift the manager touched, even if changed back | **A** | It settles most cases on its own: a reassignment affects two people, "edit and undo" or a typo fix (SUP-4442) affects nobody, and an open shift affects nobody. B keeps the noise. |
| **F3** First publish of the week | A: every worker at the location, as today. B: only workers with ≥1 shift. C: everyone, with a "no shifts" message | **A** (audience as today) | The PM keeps today's audience. **The text still changes** (follows from F1 = B and N1): "Your Nov 23–29 schedule is out: 4 shifts…" / "…You have no shifts this week." This is a deliberate exception to F2 and gets its own scenario. |
| **F4** Unpublish | A: notify everyone who had shifts in it. B: notify nobody | **A** | Their shifts disappeared, so by F2 they're affected. |
| **F5** Several changes / several publishes | A: one push per changed shift. **B: one push per worker per publish** (a summary if 2+ changes). C: B plus a 1-per-hour cap per worker with held follow-ups | **B** | After F2 a republish reaches 1–2 people instead of about 14 (98,334 workers / 6,964 locations, `weekly-metrics.csv` line 13). C is the batching the hand-off change already plans to build (task 3.1, WX-304); building it twice wastes Wei's time. Priya: "commit to what we'll actually finish" (`team-capacity.md` line 26). |
| **F6** Overlap with hand-off pushes | A: WX-211 lists hand-off exceptions in its own spec. **B: the hand-off change owns them** | **B**, via an ADDED requirement in `shift-handoff` (done in this PR) | WX-211 will likely archive before hand-offs (WX-211 is in Now; the hand-off beta is around March). WX-211 can't refer to hand-off terms that aren't in the main spec yet. A MODIFIED of "Schedule published notification" inside the hand-off change would, on archive, replace WX-211's version of that requirement and silently undo it. |
| **F7** Predictive-scheduling notice | Is the push the legal notice we must keep a record of? | **Open: question to Nadia** | `policy-compliance` C1–C6 cover the change record, not the notice to the worker. If the answer is yes, WX-211 gets a second, ADDED requirement (a notice log) and grows. |
| OpenSpec operation | MODIFIED vs ADDED | **MODIFIED** `notifications` / "Schedule published notification" | With ADDED, after archive the main spec keeps "every worker gets 'Your schedule was updated'" next to "only affected workers": two requirements that contradict each other. |

Not estimated in engineer-weeks yet. Wei sizes the change in OS4 (propose). The direction of each choice: F1 = B adds per-change copy; F4 = A adds one case; F5 = B and F6 = B **remove** work compared with the alternatives.

## Decision and rationale
1. **Who:** on publish or republish, push only to workers whose own shifts differ from the version last notified to them (F2). Exceptions: first publish goes to every worker at the location (F3); unpublish goes to everyone who had shifts in it (F4). Workers with no change get nothing.
2. **What:** each push says what changed for that worker, in under 90 characters, with the day and local time (N2). For 2+ changes in one publish, one summary push: "3 of your shifts changed this week. Tap to see them."
3. **How many:** one push per worker per publish (F5 = B). **Known gap against N4:** if the same worker's shifts change in two or more separate publishes within an hour, they get more than 1 push in that hour. Conditions:
   - Marco signs off on the gap until shared batching exists;
   - Wei or Lena checks how often managers republish more than once an hour in a way that hits the same worker (if it's rare, the gap may never need closing);
   - a follow-up ticket routes schedule-change pushes through the shared batching once WX-304 ships. It belongs to WX-211, not to the hand-off change.
4. **Hand-off overlap (F6):** `add-shift-handoff` owns it. Changes in this PR:
   - new requirement `shift-handoff` / "Hand-off changes aren't announced twice", with two scenarios;
   - AC 21 in "A manager's change cancels the open offer" now sends the offerer one combined push ("Your Sat Nov 28 shift is now 2:00–10:00 PM, so your offer was cancelled.") and the taker a cancellation only;
   - `design.md` D7 has the copy and a note on the overlap;
   - `tasks.md` has task 3.4 for Wei.

   `openspec validate add-shift-handoff --strict` passes.
5. **Design proposal for Wei** (not a PM decision): compare each worker's shifts against **the version last notified to that worker**, not just the last published one. Then a hand-off push can mark a change as "already notified", which is the hook F6 needs.

## What we are saying no to (and how we'll tell them)
- **Hourly batching in WX-211.** We'll get it from the shared mechanism built for hand-offs. Tell Marco in this PR and ask him to sign off on the gap.
- **Notifying anyone about new open shifts.** That belongs to the open shift board (SUP-4460), not WX-211.
- **Mentioning hand-offs in WX-211's spec.** The hand-off change owns that; tell Wei, Sam and Marco (hand-off owners) in this PR.
- **"Lots of support tickets"** (`inbox/planning/roadmap-current.md` line 9). There are 3. We'll correct the framing when we present WX-211.

## Open items (owners)
| # | Item | Owner |
|---|---|---|
| 1 | Do workers see a manager's edit before republish? What is stored as the last published or notified version? | Wei Zhang |
| 2 | Is the push the legal notice for `predictive_scheduling` locations, and do we need a record of it (question drafted in the explore doc)? | Nadia Haddad |
| 3 | Does F1 = B + F4 = A still fit 5 points? WX-210 comes first for Wei, so when can WX-211 start? | Priya Nair, Wei Zhang |
| 4 | Sign off on the N4 gap (F5); confirm that "first publish to everyone" with per-worker text fits N1 (F3); final copy | Marco Rossi |
| 5 | How often do managers republish more than once an hour in a way that hits the same worker? | Wei Zhang or Lena |
| 6 | Update tickets WX-304 and WX-306 and their Linear issues for task 3.4 | PM, with Wei |

## Revisit when
- Nadia says the push is legal notice (adds a requirement; revisit F5 if notices can't be held or merged).
- The republish-frequency check shows workers often get 2+ pushes an hour (pull the batching follow-up forward).
- WX-304's shared batching ships (close the N4 gap).
- The hand-off change is archived before WX-211 (re-check that "Hand-off changes aren't announced twice" still reads correctly against the old all-worker push).
