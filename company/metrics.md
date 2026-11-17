# Metric definitions (source of truth — Lena owns these)

| Metric | Definition | Source | Notes |
|---|---|---|---|
| **Paying accounts** | Accounts with an active paid subscription at week end | Billing | |
| **Active locations** | Locations with ≥1 published schedule that week | Warehouse | |
| **Workers scheduled** | Distinct workers on ≥1 published shift that week | Warehouse | |
| **Worker WAU** | Distinct scheduled workers who opened the worker app that week | Amplitude | Depends on the analytics SDK — outages undercount it. |
| **Worker WAU rate** | Worker WAU ÷ Workers scheduled | Derived | Q1 OKR metric. |
| **Post-publish edits per location** | Schedule edits made *after* publishing ÷ active locations | Warehouse | Proxy for coverage chaos. Mostly managers re-assigning shifts. |
| **No-show rate** | Shifts with no clock-in within 30 min of start ÷ scheduled shifts | Warehouse | Only accounts using clock-in (~60%). |
| **Android push delivery rate** | Pushes confirmed delivered ÷ pushes sent (Android) | Notification service | iOS sits at ~99%. |
| **Monthly logo churn** | Accounts cancelled in month ÷ paying accounts at month start | Billing | Q1 OKR metric. |
| **Time to fill** | Time from a worker flagging they can't work to the shift being covered | *Not measurable today* | Becomes measurable once swaps exist in-product. |

## Event names (worker app)
`app_opened`, `schedule_viewed`, `shift_viewed`, `availability_updated`.
Swap events are introduced in the beta (see exercise 10): `shift_swap_requested`, `shift_swap_accepted`,
`shift_swap_approved`, `shift_swap_declined`, `shift_swap_expired`.
