# Slack export — threads relevant to you (Nov 2–16, 2026)

> Exported for practice. Timestamps are local time. Everything here is fictional.

---

## #product-leadership — Mon Nov 9

**Hannah Berg (CEO)** 9:12 AM
Just got off a call with Harbor Foods. 58 locations, mostly WA + OR + Chicago. Potential ~$310K ARR — would be our biggest customer by 3x. They need three things before they sign:
1. SSO (Okta)
2. Audit log of every schedule change (who / what / when / initiated by employee or employer)
3. Some help with Fair Workweek premiums
They want to sign by **end of January**. @Daniel can Workforce pod commit to the audit log piece for Q1? Raj says Platform can do SSO.

**Daniel Okafor (VP Product)** 9:40 AM
Looping in our Workforce PM. Let's get a proposal by Friday — what can we commit to, what does it displace. Please don't say yes to all three in the next call 🙏

**Raj Patel (Platform EM)** 10:05 AM
SSO is doable in Q1 for us. Heads up: we're also building a generic `audit_events` table in Q1 (for billing + permissions changes). If Workforce writes schedule-change events into it, you don't need to build storage — but you'd need to emit the events and build the UI/export.

**Hannah Berg** 10:07 AM
Perfect. So audit log is basically free? 🎉

**Raj Patel** 10:09 AM
…not free. Storage is shared. Emitting correct events from every place a schedule changes + the UI is real work. And the "initiated by employee" part only exists if the employee does the change *in the product*. Today they do it in WhatsApp.

---

## DM — Tom Reyes (Head of Sales) → you — Tue Nov 10

**Tom** 2:31 PM
hey! welcome-ish 😅 quick one. We lost 3 deals this quarter where CrewCal's "Shift Marketplace" came up in the demo: Sprout Salads (renewal, 7 loc), Westbrook Bowl (new, 12 loc), Kiln Pottery Studios (new, 4 loc). Prospects literally ask "can your workers swap shifts?" and we say "not yet".
Any chance swaps are in Q1? Even a basic version I can demo would help. I don't need it perfect.

**Tom** 2:33 PM
also Harbor Foods asked the swap question too fwiw

---

## DM — Aisha Karim (Head of CS) → you — Wed Nov 11

**Aisha** 11:02 AM
Sharing churn data from Q3 (it's in the research folder as churn-reasons-q3-2026.csv). My read: "coverage chaos" shows up again and again even when the reason picklist says something else. Single-location churn is mostly price/closure — don't think we can fix that with features.

**Aisha** 11:04 AM
Separate thing — Brightside (Jordan) is escalating the department labor report again. $41K ARR, renewal in March. Jordan said "consider leaving" on the call. I'd love a clear answer for them, even if it's no. Is that your pod or Integrations?

---

## #workforce-pod — Thu Nov 12

**Priya Nair (EM)** 9:30 AM
Data from Wei: Android push delivery rate is down to **91%** (was 97% in August). FCM legacy API we use is deprecated and they're throttling us. iOS is fine.
I want to block **one full sprint** for Wei + Ana to migrate to the new push API before we start anything big. Otherwise every new feature that relies on notifications (hint: swaps) ships broken on Android.

**Ana Lima** 9:41 AM
+1. Also, swaps without reliable push = workers request a swap, manager never sees it, it expires. That'll look like the feature doesn't work.

**Wei Zhang** 9:44 AM
Estimate: 8–10 points for me, 3 for Ana. Could be done in one sprint if nothing else lands on us.

**Sam Okoro** 10:02 AM
fyi I've seen two tickets about overnight shifts not being flagged as overlapping (SUP-4445, SUP-4455). Pretty sure the conflict check doesn't handle shifts that cross midnight. Haven't had time to look.

---

## #data — Fri Nov 13

**Lena Fischer (Data)** 3:15 PM
📣 Heads up for anyone reading worker engagement numbers: the analytics SDK had an outage **Oct 13–15**. Worker WAU for the week of **Oct 12** is undercounted (my estimate: by ~25–30%). Warehouse metrics (shifts, edits, no-shows) are unaffected. I've added a note on the dashboard but the CSV exports don't have it.

---

## #design-crit — Mon Nov 16

**Marco Rossi (Design)** 4:20 PM
Early exploration for shift coverage, two directions (low-fi, not for sharing outside the pod):
- **A. Direct swap / give-away:** worker picks their shift → "Give away" or "Swap" → app suggests eligible coworkers (same role, not already working, no overtime) → coworker accepts → manager approves (or auto-approve rules) → schedule updates, only affected people notified.
- **B. Open shift board:** manager (or worker giving away) posts a shift to a board; eligible workers see it and claim; manager approves. Also gives workers a reason to open the app (OKR 2).
My gut: A is what people describe; B is what moves engagement. They share 70% of the plumbing (eligibility, approval, notifications). Would love PM input on sequencing.
