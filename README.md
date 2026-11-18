# Claude SDLC practice — the product owner's seat

A hands-on practice workspace for running the **AI-native SDLC** with Claude **as a product manager**.
You join **ShiftNest** (a fictional shift-scheduling SaaS) as a Senior PM and take one feature, *Shift Swap*, from messy
customer evidence all the way to post-launch metrics. Along the way you'll practice the stages and plays from Anthropic's
[*The AI-native SDLC playbook*](https://academy.claude.com/courses/ai-native-sdlc-playbook).

Everything about ShiftNest — company, customers, competitors, people, numbers — is invented.

---

## 1. Your role in the AI-native SDLC

The playbook's six stages aren't strictly linear. Here's where the product owner works in each, and the artifact that
moves the work forward:

| Stage | Artifact | Who writes it | **Your job as PM** | Gate you keep |
|---|---|---|---|---|
| **Plan** | `intent.md` (proto-spec) | You + Claude (brainstorm) | Originate: problem, evidence, outcome, constraints | You commit it |
| **Design** | `spec.md` | **Claude**, constrained by policy skills | **Review, don't write.** Resolve flagged concerns with policy owners | Approved, no open blockers |
| **Build** | `plan.md` → code | Claude Code in plan mode | Review the plan: no less, no more than the spec | Plan approved before code |
| **Test** | tests, evals | Claude, from your acceptance criteria | Write criteria precise enough to become tests | Tests fail first, then pass |
| **Deploy** | PR, release notes | Claude + engineers | Product + spec-conformance review; launch comms | CI green, layered review, hooks |
| **Maintain** | metrics review → new `intent.md` | You + Claude | Separate real signal from broken data; close the loop | Decision with conditions |

The shift for PMs: less time *typing* documents, more time *deciding, verifying and reviewing*. Claude will draft
confidently from messy data. The skill you're practicing is catching it when it's wrong.

> The stage/play mapping above comes from a summary of the course, since its page couldn't be read directly from the
> environment this kit was built in. Check it against the course.

---

## 2. Install

### Where to work
- **Claude Code** (terminal, desktop app, or web at claude.ai/code) with this repo open. This is the main surface — git-tracked
  artifacts, project skills and hooks only work here.
- **Claude.ai / Cowork** is fine for brainstorming and writing if you prefer it; save results back into `work/`.

### Plugins (Anthropic's official knowledge-work plugins)
| Plugin | Why you need it | Skills you'll use |
|---|---|---|
| **Product Management** | Core PM workflows | `write-spec`, `synthesize-research`, `competitive-brief`, `roadmap-update`, `sprint-planning`, `stakeholder-update`, `metrics-review`, `product-brainstorming` |
| **Engineering** | Seeing the build side the way your engineers do | `code-review`, `testing-strategy`, `deploy-checklist`, `incident-response`, `standup` |
| **Design** | Flows, copy and handoff reviews | `design-critique`, `ux-copy`, `user-research`, `design-handoff`, `accessibility-review` |

This repo's `.claude/settings.json` already declares all three, so Claude Code may offer to install them when you trust the folder.
If it doesn't, install them by hand inside Claude Code:

```bash
/plugin marketplace add anthropics/knowledge-work-plugins
```

```bash
/plugin install product-management@knowledge-work-plugins
```

```bash
/plugin install engineering@knowledge-work-plugins
```

```bash
/plugin install design@knowledge-work-plugins
```

If a command's syntax differs in your version, run `/plugin` and use the menu. On claude.ai they're under Settings → Plugins.

### Built-in skills you'll also use
`skill-creator` (build your own skills — capstone), `/code-review` (PR review), `/init` (bootstrap a CLAUDE.md in real repos).

### Project skills (already in this repo — nothing to install)
| Skill | What it does |
|---|---|
| `coach` | Grades your exercise against a rubric **and hidden traps**. Run `/coach 01` etc. |
| `spec-review` | Four-hat review (eng, design, data, policy) of an intent or spec |
| `spec-to-tickets` | Vertical-slice tickets from an approved spec |
| `roleplay` | Plays the CEO, EM, Sales, a customer or a policy owner so you can practice the conversation |
| `release-notes` | Release notes + support/sales enablement from what the code *actually* does |
| `policy-compliance`, `policy-privacy`, `policy-ux-writing` | The org's rules, written as skills, that every spec must follow (the playbook's "skills as institutional knowledge") |

### Connectors (optional now, essential later)
For practice, `inbox/` stands in for your tools. In real work, connect **Linear or Jira**, **GitHub**, **Figma**, **Slack**,
**Notion / Google Drive**, and an analytics tool (**Amplitude**, Pendo). Exercise 06 optionally files tickets into a sandbox Linear
team or GitHub issues.

---

## 3. How it's arranged

```
CLAUDE.md                 ← the "product brain": company, OKRs, team, working agreements. Loaded every session.
company/                  ← stable context: strategy, personas, team, metric definitions
inbox/                    ← RAW, MESSY evidence (read-only for Claude — enforced by a hook)
  research/                 interviews, support tickets, NPS, churn reasons
  slack/                    stakeholder threads
  competitors/              competitor notes
  metrics/                  weekly metrics; swap-beta/ (used in exercise 10)
  planning/                 roadmap, backlog, team capacity
templates/                ← intent.md, spec.md, plan.md, ticket.md, decision-record.md
work/                     ← YOUR outputs, one folder per artifact type, committed to git
exercises/                ← 12 exercises (00–11), openspec/ (OpenSpec track OS1–OS8) + coach-notes/ (answer keys — don't peek)
app/                      ← tiny ShiftNest codebase (Node, no deps) for Build/Test/Deploy exercises
.claude/
  settings.json             plugins + the evidence-protection hook
  hooks/protect-evidence.js "hooks as approval gates" example
  skills/                   the 8 project skills above
.github/workflows/        ← CI runs app tests on every PR
```

Why this shape works in real life too:
- **Context lives in files, not in your head or a chat.** CLAUDE.md + `company/` mean every session starts informed.
- **Evidence is separate from conclusions.** `inbox/` is what customers and data said; `work/` is what you concluded. Claude
  can read evidence but not edit it.
- **Policies are skills.** Legal, privacy and design rules apply automatically instead of being remembered.
- **Every artifact is versioned and links to the one before it** (intent → spec → plan → PR → metrics → new intent).

---

## 4. How to practice

```bash
cd app && npm test && npm start     # optional: see the app at http://localhost:3000
```

1. Open `exercises/README.md` and start with **00**. For OpenSpec practice only, start with `exercises/openspec/README.md`.
2. For each exercise: read the situation → work with Claude → save the deliverable in `work/` → commit → **`/coach NN`** → fix → commit.
3. Don't read `exercises/coach-notes/` until you've been coached. The traps are the point.

Suggested pace: ~1 exercise a day for two to three weeks, or a weekend sprint through 00, 01, 04, 05, 07, 09, 10.

## 5. Habits to build
1. **Context first.** If Claude gets something wrong about the company, fix CLAUDE.md, not just the answer.
2. **Ask "how do you know?"** Make Claude show sources and math. Spot-check quotes and numbers yourself.
3. **Plan before build.** Never let code start without an approved plan that maps to acceptance criteria.
4. **Make targets checkable.** Given/When/Then criteria become tests; known examples become evals.
5. **Review in layers.** CI → AI review against the spec → your hands-on product review.
6. **Close the loop.** Every launch ends with a metrics review and, usually, a new intent.
7. **Codify what repeats.** If you've done the same check three times, make it a skill.
