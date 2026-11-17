# 02 — Competitive brief: CrewCal "Shift Marketplace"

**Stage:** Plan · **Feeds:** Capture as intent.md · **Skill:** `competitive-brief` · **Time:** 45 min

## The situation
> **Tom Reyes (Head of Sales):** Can I get a one-pager on CrewCal I can actually use? My reps keep getting
> "can your workers swap shifts?" and we fumble. What do they have, where are they weak, and what should we say?

## Inputs
- `inbox/competitors/crewcal.md`, `inbox/competitors/teamtable.md`
- `inbox/slack/slack-export-nov-2026.md` (Tom's DM), `inbox/research/churn-reasons-q3-2026.csv`
- `company/strategy.md` (pricing, where we win/lose)

## Your task
1. Brief: what CrewCal's feature does, who it wins with, and its real weaknesses.
2. **Pricing comparison** for 2–3 realistic ShiftNest customer shapes (use our data for workers per location).
3. Deals and churn lost to CrewCal — counted correctly.
4. Positioning: where we should *not* try to match them, and where we can leapfrog.
5. A short "what reps can say today" section that's honest about what we don't have yet.

## Suggested way to work with Claude
- `/competitive-brief CrewCal shift marketplace` then challenge it:
  - "Which of these claims come from CrewCal's marketing and which were verified in the trial?"
  - "Recompute the price difference yourself for a 4-location account with our average workers per location."
  - "Did you double-count any lost account?"
- Stretch: research the *real* market (e.g. ask Claude to web-search how real scheduling tools handle shift trading).
  Keep it separate from the fictional brief and cite sources.

## Deliverable
`work/research/02-crewcal-brief.md` (1–2 pages). Then `/coach 02`.

## What good looks like
- [ ] Distinguishes verified facts from vendor claims.
- [ ] Price comparison computed from stated inputs, with the math shown, and the assumption it depends on named.
- [ ] Lost deals + churn de-duplicated and totalled.
- [ ] Positioning grounded in strategy (roles/qualifications, compliance, schedule-building speed).
- [ ] Sales talk track that doesn't promise unbuilt features.
