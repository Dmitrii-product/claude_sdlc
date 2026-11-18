# #wx-pod — thread on WX-211, two days after your proposal

> Practice input for exercise OS5. Fictional people and messages.

**Marco Rossi** (Design, owns `policy-ux-writing`) · Tue 10:12
One push per worker per republish, not one per changed shift. If three of Diego's shifts change, he gets one push:
"3 of your shifts changed this week. Tap to see them." If only one changed, say which one and the new time:
"Your Sat Nov 28 shift is now 1:00–9:00 PM." That's N2 and N4. And don't forget reassignments: the person who
*lost* the shift needs to hear it most.

**Grace Liu** (Head of Support) · Tue 11:40
Tandoor Express called. Their owner wants a "Notify everyone" checkbox on republish, for big changes like holiday
hours. Honestly, I think lots of customers will want this. Can we add it, so we don't get a new wave of tickets?

**Nadia Haddad** (Legal, owns `policy-compliance`) · Tue 14:05
For locations flagged `predictive_scheduling: true`, the change notice to the worker is part of what we may have to
prove later. The message must show the previous and the new time, and we must keep a record that it was sent (who,
what, when) for 3 years. If that's too much for this change, tell me where it will live and when.

**Wei Zhang** (Backend, notifications) · Tue 16:30
Read the hand-off change. Two overlaps:
1. An approved hand-off changes the published schedule. If WX-211 treats that as a schedule change, Keisha and Diego
   get the hand-off push *and* a "your shift changed" push.
2. When a manager edits a shift with an open offer, the hand-off change already sends "Your manager changed your
   Sat Nov 28 shift, so your offer was cancelled." WX-211 would send a second push for the same edit.

Which change owns which push? I'd like it written down in the specs, not in Slack.

**Priya Nair** (EM) · Tue 17:02
Reminder: Wei is our only notifications engineer, and WX-210 (Android push) is first in his queue. WX-211 is in the
sprint as 5 points. If it grows, something else leaves the sprint. Tell me what.
