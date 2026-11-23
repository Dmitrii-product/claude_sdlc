# OS3 — Explore before you propose (WX-211)

**OpenSpec step:** Explore · **Skills:** `/openspec-explore`, `policy-ux-writing`, `policy-privacy` · **Time:** 40 min

## About this step
`/openspec-explore` is thinking mode. Claude reads the specs and the code with you and asks questions, and it doesn't
write anything into `openspec/changes/`. Use it to settle what the change **is** (its boundaries, its edge cases, which
capability and which requirement it touches) before you generate four artifacts that all need fixing.

The trap for PMs is going straight to `/openspec-propose` with a one-line ask, because the ticket "is obvious".

## The situation
> **Grace (Head of Support):** WX-211 has been "ready" for a month. Three tickets, 5 points, and it's obvious: only
> notify the people whose shifts changed. Can we just do it?
>
> **Wei (Backend, notifications):** Happy to. But tell me what "affected" means before I build it. Is a reassignment one
> person or two? What about open shifts? And hand-offs are going to change schedules too.

## Inputs
- `inbox/planning/backlog.csv` (WX-211), `inbox/research/` (tickets, interviews, NPS), `inbox/slack/`
- `openspec/specs/notifications/spec.md`, `openspec/specs/schedule-editing/spec.md`
- `openspec/changes/add-shift-handoff/` (in flight; it touches notifications and schedule editing)
- `policy-ux-writing` (N1–N4), `policy-privacy` (P1, P3)
- `company/strategy.md`, the OKRs in `CLAUDE.md`

## Your task
1. Start `/openspec-explore` with the WX-211 ask. Let it read, and push back on its assumptions.
2. **Evidence:** find every piece of evidence for *this* problem. Count accounts, not rows. Separate it from neighbouring
   problems that look similar.
3. **Define "affected".** Write a table: type of change → who is notified, and with what. Cover at least: time or date
   change, role change, reassignment, deleted shift, new assigned shift, open (unassigned) shift, unpublish, first
   publish, republish with no net change, several changes for one worker.
4. **Decide the OpenSpec shape:** which capability, which existing requirement, which operation (ADDED, MODIFIED or
   REMOVED), and why. What would the main spec say after archive if you chose differently?
5. List the interactions with changes in flight and with policies.
6. Write in scope / out of scope, and the 3 riskiest open questions, each with an owner.
7. Stop there. Don't propose yet.

## Suggested way to work with Claude
- "/openspec-explore WX-211: only notify affected workers on republish. Read the notifications and schedule-editing specs
  and the active changes first. Ask me questions before suggesting anything."
- "Which tickets tagged Notifications are about this problem, and which are about something else?"
- "Give me 10 edge cases where 'the workers whose shifts changed' is ambiguous."
- "If I ADD a new requirement instead of modifying the existing one, what does the main spec say after archive?"

## Deliverable
`work/openspec/os3-wx-211-explore.md`. Then `/coach os3`.

## What good looks like
- [ ] Evidence counted by account, with verbatim quotes and citations; look-alike evidence excluded, with the reason.
- [ ] A complete "affected" table with edge cases, including reassignment, open shift, no net change, first publish and
      several changes for one worker.
- [ ] The OpenSpec shape decided: the exact requirement it modifies and the operation, with reasoning.
- [ ] The interaction with the in-flight hand-off change identified.
- [ ] Policy rules mapped (N1, N2, N4, P3).
- [ ] The link to a company OKR stated, with evidence.
- [ ] Nothing written to `openspec/changes/` yet.
