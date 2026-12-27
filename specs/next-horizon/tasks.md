# Tasks: Operational Readiness Package

Ordered by real dependency. Tasks marked **[P]** have no dependency on each other and can run in parallel.

## User Story 2 — Test coverage (do first: CI needs this to gate anything)

1. **[P]** Install `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom` as devDependencies. Add `vitest.config.ts` (reuse the existing Vite config's aliases via `vite-tsconfig-paths` or duplicate the `@/` alias). Add `"test": "vitest run"` and `"test:watch": "vitest"` to `package.json` scripts.
   - *Independently testable*: `npm test` runs and reports "no tests found" cleanly, proving the harness works before any test is written.
2. Write `src/components/forms/ContactForm.test.tsx`: happy path (valid submit → success toast, form reset), validation errors (empty/invalid fields block submit with the existing zod messages), Supabase error path (mock `supabase.from().insert()` rejecting → error toast, fields retain values).
   - *Independently testable*: runs and passes in isolation via `npm test -- ContactForm`.
3. **[P]** Write `src/pages/Quiz.test.tsx`: each question advances `currentStep` on selection, progress bar percentage matches step count, and each of the defined answer combinations in `recommendations` produces its documented program list.
4. **[P]** Write `src/pages/Auth.test.tsx`: sign-in/sign-up form validation (zod schema in `authSchema`) blocks submission on invalid input with correct field-level errors; a mocked `supabase.auth.signInWithPassword` rejection surfaces the existing "Invalid email or password" toast.

## User Story 1 — CI (depends on Task 1 existing so `npm test` is a real command)

5. Add `.github/workflows/ci.yml`: triggers on `pull_request` targeting `main`; steps are `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm test`; Node version pinned to match `package.json` engines (or 22.x, matching this environment).
   - *Independently testable*: push a throwaway branch with a deliberate lint error, confirm the workflow fails; revert, confirm it passes.
6. **Manual follow-up, not an agent task**: enable a branch-protection rule on `main` requiring the `ci.yml` workflow to pass before merge. This is a repository-settings change outside this run's GitHub write scope — flagged in `RUN_REPORT.md` for you to enable directly.

## User Story 3 — Lead notification (independent of 1-2, can run in parallel with either)

7. **[P]** Pick and provision an email provider (plan.md recommends Resend for Supabase Edge Function fit); obtain an API key.
8. Write `supabase/functions/notify-new-lead/index.ts`: parses the webhook payload, resolves `program_id` → program title if present, sends the notification email, logs (not throws) on provider failure.
   - *Independently testable*: invoke locally via `supabase functions serve` with a sample payload, confirm an email arrives and a forced-failure (bad key) logs without crashing the function.
9. **Manual follow-up, not an agent task**: run `supabase secrets set RESEND_API_KEY=...` against the live project, deploy the function (`supabase functions deploy notify-new-lead`), and configure the Database Webhook on `contact_submissions` INSERT in the Supabase dashboard. All three touch the live project and are out of scope for this run to execute unilaterally (constitution point 7).

## Analyze pass (read-only cross-check, done before any of the above is built)

- **Gap check**: none found — every user story in `spec.md` has at least one task above, and every task traces back to an acceptance criterion.
- **Contradiction check**: none — the "no live DB changes without review" constitution point (7) is honored by explicitly marking tasks 6 and 9 as manual/human, not silently skipped.
- **Constitution violation check**: none — no new table lacks RLS (none is created), no secret is planned for commit, CI is additive.
- **Sizing check**: Task 2 (ContactForm tests) is the largest single task given three distinct scenarios; if it needs splitting, split by scenario (happy path / validation / error path) as three sub-tasks rather than shrinking coverage.
