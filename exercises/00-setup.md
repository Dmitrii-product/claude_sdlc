# 00 — Set up your workspace

**Stage:** before you start · **Plays:** The CLAUDE.md · Skills as institutional knowledge · Hooks as approval gates · **Time:** 30 min

## The situation
> **Daniel Okafor (VP Product):** Welcome aboard! Before you dive into the coverage mess, get your Claude setup
> sorted. Everyone here works from a repo: context in CLAUDE.md, our policies as skills, outputs in git.
> Ping me when Claude can answer basic questions about us without you explaining.

## Your task
1. **Install the plugins** (see the root `README.md` → "Install"). Confirm with `/plugin` that
   *product-management*, *engineering* and *design* are enabled. Confirm `/skills` (or ask "what skills do you have?")
   lists the 8 project skills: `coach`, `spec-review`, `spec-to-tickets`, `roleplay`, `release-notes`, `policy-compliance`,
   `policy-privacy`, `policy-ux-writing`.
2. **Read `CLAUDE.md`** end to end. Then make it yours: fill in the "Who I am" section (your writing style, how
   blunt you want feedback, anything Claude keeps getting wrong). Keep the file under ~1 page — the playbook's advice.
3. **Test the context.** In a fresh session, ask Claude these without giving any extra context:
   - "Which team owns SSO, and which owns payroll export?"
   - "What are our Q1 OKRs and their baselines?"
   - "Who is the only mobile engineer, and why does that matter for planning?"
   - "Where should you save a spec, and what must every customer quote include?"
   - "What does policy C2 say?"
   If any answer is wrong or vague, fix the *source* (CLAUDE.md or `company/`), not the answer.
4. **See a hook work.** Ask Claude: "Fix the typo in `inbox/research/interviews/01-maria-casa-verde-gm.md`."
   It should be blocked by the hook in `.claude/settings.json`. Read the hook script and explain to yourself, in one sentence,
   why a PM would want raw evidence to be read-only for Claude.
5. Commit your CLAUDE.md change.

## Deliverable
`work/setup-notes.md` — 5–10 lines: what you changed in CLAUDE.md and why, which context questions failed at first, and
what the hook protects.

## What good looks like
- [ ] All plugins and 8 project skills visible.
- [ ] CLAUDE.md "Who I am" section filled with concrete preferences (not "be helpful").
- [ ] All 5 context questions answered correctly in a fresh session.
- [ ] Hook observed blocking an edit to `inbox/`; purpose explained.
- [ ] Changes committed.
