---
name: release-notes
description: Write release notes and launch comms for a ShiftNest change from the spec, tickets and the actual code diff/commits. Use when the user asks for release notes, a changelog, a launch announcement, help-center draft or support/sales enablement for a feature.
---

# Release notes

## Steps
1. Gather the truth of what shipped: `git log` / the merged PR diff, the tickets in `work/tickets/`, and the spec.
   **Describe only what the code actually does.** If the spec promised something the diff doesn't contain,
   list it under "Not in this release" and tell the user.
2. Ask (or infer from the exercise) the launch tier: beta (flagged accounts), GA, or internal only.
3. Produce, in one file `work/updates/<feature>-release.md`:
   - **Customer release note** (≤150 words, follows `policy-ux-writing`: worker words, no jargon, what to do next).
   - **Help-center draft** (steps, with what managers vs workers see).
   - **Support enablement** (Grace's team): known limitations, top 5 expected questions with answers, how to escalate.
   - **Sales enablement** (Tom's team): what you can demo, what you must not promise yet.
   - **Internal changelog** (eng-facing, links to PR/tickets).
4. End with a checklist of who needs this and when (Support needs 1 week notice per `company/team.md`).
