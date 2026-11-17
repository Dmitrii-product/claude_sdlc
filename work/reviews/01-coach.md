# Coach review: Exercise 01, Synthesize the evidence

- **Reviewed:** `work/research/smb-churn-synthesis.md`, `work/research/smb-churn-memo.md` and `work/research/smb-churn-q3-2026.xlsx`, up to commit `cde0baa`.
- **The deliverable the exercise names, `work/research/01-evidence-synthesis.md`, doesn't exist.** The work above is the closest match, so it's graded against the exercise 01 rubric. Where it falls short, that's mostly because it answers a narrower question.
- **Fairness caveat:** the Claude session that did this analysis also built the practice data and wrote this answer key. So its trap-avoidance below is **not** a fair test of whether *you* would catch a fresh Claude's mistakes. Redo exercise 01 in a new session before you count it.

## Score: 6 / 7 rubric items · Traps avoided: 5 / 8 (3 not reached)

| Rubric item | Grade | Evidence |
|---|---|---|
| Themes ranked with counts of **accounts** and **ARR** | ✅ | Memo: "Product gaps \| 10 (all Pro, 3–12 locations) \| $63,012 \| 77%". The workbook ranks gaps by attributed ARR. |
| Every quote verbatim with a file + ID/row | ✅ | Spot-checked: Blue Fin Poke (churn line 5), Maria (interview 01, line 20), "Price was secondary." (`crewcal.md` line 26), Tomasz (interview 04, line 9). All verbatim and correctly cited. |
| Segmentation: 10+ locations vs single-location | 🟡 | "All 8 Starter churns are non-product." This rests only on the plan of 22 churned accounts. NPS was set aside ("no account IDs"), but it has `locations_bucket`, `role` and `plan` columns. |
| Separates the feature need from bugs and other teams' problems | ✅ | "Bugs are not a primary churn driver in this data". The ownership column marks payroll "No (Integrations / company-level)". This holds within the churn scope only. |
| ≥ 2 data-quality issues found and handled | ✅ | Six listed. For example: "Ticket export and churn period don't overlap", and Northside Liquor's ARR at Pro price despite "Downgraded". None come from NPS or the weekly metrics, because those weren't analysed. |
| Clear 3–5 line "so what" for the pod | ✅ | The memo's bottom line and recommendation. |
| Confidence per theme; thin evidence called thin | ✅ | "Confidence: medium" (finding 1); "the evidence for it is weak" (finding 3); an "Evidence strength" column per gap in the workbook. |

Numbers checked: total churned ARR $81,576 ✓; product-gap ARR $63,012 ✓; churned accounts in the ticket export: 0 ✓.

## What was strong
- **Evidence discipline.** Every quote is verbatim with a line reference, and the totals reconcile across the memo, the synthesis and the workbook.
- **Honest about what couldn't be checked.** It found that the ticket export doesn't overlap the churn period (0 of 22 accounts) and said so, instead of claiming per-client verification. It also flagged the CrewCal launch-date conflict and the Northside ARR conflict.
- **Your process.** You set the evidence rules up front ("never invent… if there is no evidence… state it outright"), asked what the variant names actually mean, and rejected a ranking you didn't believe in.

## Must fix before this would survive a real review (ranked)
1. **Scope.** The exercise asks what's going on across *all* the evidence. The work answers a narrower question: why churned accounts left.
   - Two of the five inputs are barely used: the NPS survey and `weekly-metrics.csv` (used only for Android delivery).
   - There is no "what's *not* a theme" section, i.e. loud-but-narrow asks and other teams' problems.
2. **NPS was set aside for the wrong reason.** "No account IDs" stops you linking responses to churned accounts. It doesn't stop a segment-level read. Your multi-location claim currently stands on one source.
3. **Format.** The exercise asks for one file of at most 2 pages at `work/research/01-evidence-synthesis.md`. You have a synthesis of about 3 pages plus a memo. Merge them into the named file.
4. **Your own verification.** There's no sign you hand-checked a quote or a number before accepting the output. Do 3 quotes and 2 numbers yourself; that habit is what this exercise trains.

## Traps
- **Avoided (5):**
  - #1 counting by ticket category
  - #5 the segment split
  - #6 lumping a bug in with feature demand
  - #7 fabricated quotes
  - #8 counting mentions instead of accounts and ARR
- **Not reached (3):** the three remaining traps sit in material the work didn't analyse:
  - the NPS file
  - the weekly metrics file
  - one account's request that shows up across tickets *and* interviews (the "what's not a theme" part of the task)

  Go through each of those sources looking for something that would mislead a summary.

## One question to think about
Your memo says shift coverage is a multi-location problem. If that's true, what pattern would you expect in the NPS file's `locations_bucket` column, and does the file show it?
