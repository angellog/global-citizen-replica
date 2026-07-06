You are implementing the "Operational Readiness Package" for the Global Citizen repo (a CBI/RBI advisory marketing site on React + Vite + Supabase). This is a standalone continuation prompt — read the four files in this directory before doing anything else:

- `constitution.md` — non-negotiable rules for this codebase. Violating one requires a written exception in your PR description, not a silent workaround.
- `spec.md` — the three user stories you're building (CI, test coverage, lead notifications) and what's explicitly out of scope.
- `plan.md` — the technical design, already validated against the constitution.
- `tasks.md` — your ordered task list. Work through it top to bottom within each user story; tasks marked **[P]** in the same story can be done in either order or in parallel.

## Protocol

- Branch: create a new branch off `main` for this work; don't commit directly to `main`.
- Commit small, one logical change per commit.
- A task isn't done until its "independently testable" criterion (stated in `tasks.md`) actually passes — run it, don't assume it.
- Tasks explicitly marked "Manual follow-up, not an agent task" (tasks 6 and 9) are not yours to execute — they touch GitHub repository settings or the live Supabase project. Build everything up to that point completely, then stop and flag those two as ready-and-waiting in your final summary, exactly as this audit run did for its own out-of-scope items.
- If you hit an ambiguity not already resolved in `spec.md`'s "Clarify pass" section, take the reversible option, log the call and your reasoning in your final summary, and keep moving — there is no one to ask mid-run.
- When all tasks 1-5, 7-8 are complete and verified: open a PR, run through the constitution checklist explicitly in the PR description (which points apply, how each is satisfied), and list tasks 6 and 9 as the remaining manual steps required before this package is fully live.

## Definition of done

- `npm test` runs and passes with real coverage over `ContactForm`, `Quiz`, and `Auth`.
- `.github/workflows/ci.yml` exists and a red run (verified by an intentional throwaway break) actually fails the check.
- `supabase/functions/notify-new-lead/index.ts` exists, is locally testable via `supabase functions serve`, and handles provider failure without throwing.
- Nothing in the diff touches the live Supabase project's data, secrets, or dashboard configuration — those three actions are named explicitly in your final summary as waiting on a human.
