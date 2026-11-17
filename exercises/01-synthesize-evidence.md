# 01 — Synthesize the evidence

**Stage:** Plan · **Feeds:** Capture as intent.md · **Skill:** `synthesize-research` (product-management plugin) · **Time:** 60 min

## The situation
> **Aisha Karim (Head of CS):** Everyone has a theory about why we're losing SMB accounts. I've dumped what we have
> into the research folder. Can you tell us what's actually going on — and what your pod should do about it —
> before Daniel's staff meeting Thursday?

## Inputs
- `inbox/research/interviews/` (6 interviews)
- `inbox/research/support-tickets-oct-nov-2026.csv` (44 tickets)
- `inbox/research/nps-q3-2026.csv` (36 responses)
- `inbox/research/churn-reasons-q3-2026.csv` (22 churned accounts)
- `inbox/metrics/weekly-metrics.csv` (12 weeks) and `company/metrics.md`

## Your task
Produce an evidence synthesis that a skeptical VP would trust.
1. Themes ranked by **impact × breadth** (accounts, segments, ARR — not mentions).
2. For each theme: evidence with verbatim quotes and sources, which persona/segment, and confidence.
3. What's **not** a theme (loud but narrow, or someone else's problem) and why.
4. Data-quality issues you found.
5. A short "so what for the Workforce Experience pod".

## Suggested way to work with Claude
- Start with: `/synthesize-research` and point it at the folder. Then **interrogate the draft**:
  - "How did you count that? Show me the ticket IDs."
  - "Are the support-ticket categories reliable? Check descriptions, not tags."
  - "Is anything in the NPS data duplicated?"
  - "Which segment does each theme come from? Break it down by location count."
  - "Is there anything odd in the weekly metrics?"
- Spot-check 3 quotes against the source files yourself.

## Deliverable
`work/research/01-evidence-synthesis.md` (≤ 2 pages). Then `/coach 01`.

## What good looks like
- [ ] Themes ranked with counts of **accounts** and **ARR**, not just mentions.
- [ ] Every quote verbatim with a file + ID/row reference.
- [ ] Segmentation: what's true for 10+ location accounts vs single-location owners.
- [ ] Separates the feature need from bugs and from other teams' problems.
- [ ] At least 2 data-quality issues found and handled explicitly.
- [ ] A clear, 3–5 line "so what" for the pod.
- [ ] Confidence stated per theme; thin evidence called thin.
