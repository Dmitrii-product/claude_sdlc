# Shift Swap beta — notes and comparison data (fast-forward: Feb 1, 2027)

> Used in exercise 10. Pretend it is **Monday Feb 1, 2027**. Shift Swap v1 has been in beta for 3 weeks.

## Rollout
- Jan 11: 40 beta accounts (hand-picked, mostly Pro, 3–15 locations)
- Jan 16: 80 accounts
- Jan 21: 120 accounts (adds 4 accounts with 25+ locations, incl. Northline Fitness and Brightside)
- What's in v1: worker gives away or swaps a shift → eligible coworker (same role, not already working,
  not over 40 h) accepts → manager approves in the **mobile app** → schedule updates, only affected people notified.
  If the manager doesn't act within 24 h the request **expires**.
- Not in v1: open shift board, web-app approval inbox, auto-approve rules, cross-location swaps.

## Release log (from #releases)
- Jan 11 — Worker app 4.11 (iOS + Android): swap beta behind flag.
- **Jan 19 — Android app 4.12**: "Refactor of the shift detail screen; improved swap request form validation."
- Jan 22 — Backend: expiry window unchanged (24 h); minor fix to eligibility for split shifts.

## Lena's comparison (beta vs. matched control accounts)
Matched on plan, location count bucket, vertical. 120 beta accounts vs. 120 control. Warehouse data (not affected by the client-side events).

| Metric | Beta — 3 wks before | Beta — 3 wks during | Control — 3 wks before | Control — 3 wks during |
|---|---|---|---|---|
| Post-publish edits per location / week | 5.3 | 3.9 | 5.2 | 5.3 |
| No-show rate | 3.1% | 2.6% | 3.1% | 3.0% |
| Worker WAU rate | 41% | 49% | 41% | 42% |
| Approved swaps that put a worker over 40 h | — | 0 | — | — |

Expiry by manager's primary platform (last 14 days, warehouse):

| Manager primary platform | Swap requests accepted by coworker | Expired (no manager action in 24 h) | Expiry rate |
|---|---|---|---|
| Mobile app | 530 | 42 | 8% |
| Web app | 505 | 172 | 34% |

## Beta feedback (from in-app survey + CS calls)
- "Game changer for Sunday nights. I approved 6 swaps from the couch." — manager, Daybreak Coffee
- "I didn't know there were requests waiting. I'm on the laptop all day, I never open the phone app for work." — manager, Tandoor Express
- "My swap expired and I still had to go in. What's the point." — worker, Greenleaf Grocers
- "Please let me auto-approve swaps between people with the same role. I approve 100% of them anyway." — manager, Bao Down
- "Can I see open shifts at the other stores?" — worker, Daybreak Coffee
- "We need the swap history in an export for legal." — ops director, Northline Fitness
- "Pharmacist/cashier rule works. Thank you." — regional manager, Brightside

## Support tickets during beta
- 14 tickets tagged "swap": 6 about expired requests, 3 about wanting web approval, 2 about cross-location, 2 how-to, 1 bug (request form froze on Android 4.12, fixed in 4.12.1 on Jan 27).
