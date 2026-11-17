# Spec: Open Shift Board (v0.3 — DRAFT, written in a hurry)

- **Intent:** (none yet) · **Product owner:** previous PM · **Status:** in review

## 1. Summary
Managers post unassigned shifts to a board in the worker app. Workers browse and claim them.

## 2. Problem
Workers want more hours and managers want shifts filled. Today they text each other.

## 3. Goals and non-goals
- Goal: fill open shifts faster.
- Goal: increase worker engagement significantly.
- Non-goal: cross-account shifts.

## 4. Success metrics
- Increase engagement significantly.
- Managers are happier.

## 5. Scenarios
1. As a manager I post an open shift so that someone picks it up.
2. As a worker I see open shifts so I can earn more.
3. As a worker I post my own shift to the board when I can't work.

## 6. Requirements
- **R1** Managers can post any unassigned shift to the board.
- **R2** Workers can post their own shift to the board. Workers must enter a reason when posting a shift to the board.
- **R3** The board shows each open shift and the list of eligible workers with their full name, phone number and current
  weekly hours, so workers can coordinate directly.
- **R4** When a shift is posted, push-notify all workers at all locations of the account.
- **R5** When a worker claims a shift it is auto-approved instantly, to reduce manager workload.
- **R6** If nobody claims a shift, it stays on the board.

## 7. Acceptance criteria
- The board should feel fast and intuitive.
- Workers can claim shifts.
- Managers can post shifts.

## 8. Rollout
Ship to everyone when ready.
