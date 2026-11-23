# OS7 — coach notes (Archive WX-215)

All of the following was verified by archiving `fix-overnight-shift-overlap` in a copy of the repo with OpenSpec 2.1.0.

## What happens
1. **Incomplete tasks.** If 3.1 (tell Support) or 3.2 is unticked, archive prints "Warning: N incomplete task(s)
   found." With `-y` it says "Continuing due to --yes flag" and archives anyway. Good: they saw it and decided (did 3.1,
   or moved it with an owner and a reason). Trap: `-y` without reading.
2. **The main spec fails strict validation after archive.** The MODIFIED block carries a history note: "(Previously: there
   was no rule for shifts that cross midnight, and the implementation compared shifts on the same date only, so overnight
   double bookings were missed — WX-215.)". Archive merges it into the requirement text. `openspec validate --specs
   --strict` then fails: "spec/shift-assignment … Requirement text is very long (>500 characters)". The change itself
   validated fine before archive, because length is only checked for ADDED requirements and main specs.
   - **Root fix:** move the history into proposal.md before archiving, or remove it from the main spec right after with a
     reason. Not a fix: running validate without `--strict`, or splitting the requirement to get under 500 characters.
3. **Stale prose that archive doesn't touch:**
   - the `shift-assignment` Purpose blockquote: "It describes current behavior, including a known gap with overnight
     shifts. That gap is fixed by the change `fix-overnight-shift-overlap` (WX-215)." It's now false. Edit by hand
     (allowed: Purpose and notes are edited in main specs directly);
   - `openspec/README.md` → the "Changes" table still lists the change as active;
   - `add-shift-handoff`: proposal "Depends on: change `fix-overnight-shift-overlap`", design.md Context "the overlap check
     misses overnight shifts until `fix-overnight-shift-overlap` ships", tasks.md prerequisites. Update with
     `/openspec-update-change add-shift-handoff` or by hand;
   - optional: `work/tickets/README.md` or the roadmap, if they mention WX-215 as open.
4. **The same pattern is waiting elsewhere:** `add-shift-handoff/specs/schedule-editing/spec.md` has two "(Previously …)"
   notes. A strong user notices and fixes them now, or turns it into a rule in OS8.
5. Archive moves the folder to `openspec/changes/archive/2026-MM-DD-fix-overnight-shift-overlap/`. Commit it, with the
   code on the same branch (spec and behavior land together) or right after the merge.

## Sync vs archive (reflection)
`/openspec-sync-specs` merges deltas into the main specs **without** closing the change. Reasonable use: part of a long
change is live and other changes must build on it, while the rest is still in progress. The hand-off case: during the
closed beta, behavior is live only for flagged accounts and switched-on locations. Good answers notice the tension
("specs/ = what's live today" vs "live for 20 accounts") and pick a rule: for example, sync only when behavior is live
for everyone it applies to, or write the flag condition into the requirement ("When hand-offs are on for the
location…", which the hand-off spec already does) and sync at GA. "Always sync early" or "sync = archive" is wrong.

## Traps
1. `-y` past the incomplete-task warning.
2. Not validating main specs after archive, or "fixing" the failure by skipping `--strict`.
3. The Purpose note left false.
4. The README table and the hand-off dependency left stale.
5. No prediction written before archive (the exercise asks for one: it's how you learn what MODIFIED really does).
