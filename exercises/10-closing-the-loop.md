# 10 — Closing the loop on metrics

**Stage:** Maintain · **Play:** Closing the loop on metrics · **Skill:** `metrics-review` · **Time:** 60 min

## About this play
After launch, live metrics are monitored against the success criteria and guardrails. When a control is breached,
it's diagnosed and written back into the system **as a new intent.md** — the loop closes and Plan starts again.

## The situation (fast-forward: Monday Feb 1, 2027)
> **Daniel:** Swap beta has been running three weeks with 120 accounts. Leadership meets Thursday: do we go GA in
> February, extend the beta, or change course? Lena's numbers are in. I've heard the request numbers look amazing
> but the conversion looks bad — I want to know what's real.

## Inputs
- `inbox/metrics/swap-beta/swap-beta-daily.csv`
- `inbox/metrics/swap-beta/beta-notes.md` (rollout, release log, comparison table, feedback, tickets)
- Your spec's success metrics (exercise 05) and `company/metrics.md`

## Your task
1. `/metrics-review` on the beta. Then interrogate it — trends over time, by platform, by step of the funnel.
2. Separate **real product signals** from **measurement problems**. Show the math for anything you correct.
3. Diagnose the biggest product problem the data shows, with evidence from at least two sources.
4. Recommendation: GA / extend / change course — with what must be true first.
5. Write the **new intent.md** for the fix (`templates/intent.md`) — the loop closes.

## Suggested way to work with Claude
- "Plot or tabulate requests per enabled account per day, split iOS vs Android. Anything change on a specific date?"
- "Cross-check that date against the release log."
- "Funnel: requests → accepted → approved / declined / expired. Recompute excluding anything you think is broken."
- "What can a 3-week, hand-picked beta tell us about churn? What can't it?"

## Deliverables
- `work/research/10-beta-metrics-review.md` (findings, corrected numbers, recommendation)
- `work/intents/<next-thing>-intent.md`
- Then `/coach 10`.

## What good looks like
- [ ] Instrumentation problem found, dated, explained, and corrected with the math shown.
- [ ] Biggest product problem diagnosed with ≥ 2 sources and connected back to a policy/spec decision.
- [ ] Guardrails checked, not just the success metric.
- [ ] Honest about what the beta design can and can't prove.
- [ ] Clear recommendation with conditions; new intent written and committed.
