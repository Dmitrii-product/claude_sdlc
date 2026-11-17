---
name: spec-to-tickets
description: Break an approved spec.md into small, vertical-slice tickets with acceptance criteria, estimates and dependencies. Use when the user asks to "break down", "slice", "ticket", "create stories/issues" from a spec, or prepare work for sprint planning.
---

# Spec → tickets

## Steps
1. Read the spec (ask which one). Refuse politely if its status isn't `approved` — suggest `/spec-review` first —
   unless the user explicitly says to proceed anyway.
2. Propose a **slicing** first (a short list, before writing any ticket): vertical slices that each deliver
   something testable end to end, ordered so the riskiest assumption is tested earliest. Include enablers
   (e.g. "emit audit events") as their own tickets only when they can't sit inside a slice.
3. After the user confirms, write one file per ticket using `templates/ticket.md` into `work/tickets/`,
   named `WX-<n>-<slug>.md` (WX = Workforce Experience). Every acceptance criterion must trace to a spec R-ID.
4. Write `work/tickets/README.md`: table of ticket · estimate (Fibonacci points, with a one-line rationale) ·
   depends on · spec refs · suggested owner (from `company/team.md`, respecting that Ana is the only mobile engineer).
5. Flag anything in the spec that couldn't be ticketed because it's ambiguous.

## Filing outside the repo
Only if the user asks: offer to create the tickets in Linear or as GitHub issues. Confirm the target team/repo
and show the list first. Never file without an explicit yes.
