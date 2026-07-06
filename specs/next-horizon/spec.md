# Spec: Operational Readiness Package

## Why now

`ARCHITECTURE_SNAPSHOT.md` established there is no CI, no test suite, and no notification pipeline for inbound leads. `CODE_REVIEW.md` found and fixed real regressions (an untracked `.env`, a dead 637-line component, a CSS bug that silently broke font loading) that a CI gate would have caught automatically instead of requiring a manual audit to surface. `BUSINESS_REALITY.md` found that leads currently sit silently in a table until an admin remembers to check the dashboard — in a high-ticket advisory business, slow response to an inbound lead is a direct revenue loss, not just an inconvenience. This package closes all three gaps together because they share infrastructure (the CI pipeline needs the test suite to have something to run; the notification pipeline needs the same Supabase project the tests validate against).

## In scope

### User Story 1 — CI blocks a broken build from merging
**As a** maintainer, **I want** every PR to automatically run lint, typecheck, build, and tests, **so that** regressions like the ones found in this audit (dead code, broken CSS, dependency CVEs) are caught before merge instead of during the next manual audit.

Acceptance criteria:
- A GitHub Actions workflow runs on every PR against `main`: `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build`, `npm test`.
- A red run blocks merge (branch protection rule — requires repo admin to enable, flagged as a manual follow-up since this run's GitHub access doesn't extend to repo settings).
- Workflow completes in under 5 minutes on a cold cache.

### User Story 2 — The revenue-critical flows have real test coverage
**As a** developer changing the contact form, quiz, or auth flow, **I want** automated tests covering the happy path and the main failure modes, **so that** I'm not relying on manual QA to know I didn't break lead capture.

Acceptance criteria:
- Vitest + React Testing Library installed and configured.
- `ContactForm`: submits valid data → success toast + form reset; validation errors shown for invalid input; Supabase error → error toast, form retains values.
- `Quiz`: each step advances on selection; final step produces a recommendation matching the answer combination; progress bar reflects `currentStep`.
- `Auth`: sign-in and sign-up both validate via the existing zod schema before calling Supabase; invalid-credentials error surfaces the existing toast copy.
- All new tests run in CI (User Story 1) and pass locally via `npm test`.

### User Story 3 — New leads notify a human within minutes, not "whenever someone checks the dashboard"
**As a** business owner, **I want** an email/notification the moment a `contact_submissions` row is inserted, **so that** speed-to-contact stops depending on someone remembering to open `/admin`.

Acceptance criteria:
- A Supabase Edge Function triggers on `contact_submissions` INSERT (via a database webhook or `pg_net`/trigger) and sends an email to a configurable recipient with the lead's name, email, phone, message, and program.
- Failure to send (bad API key, provider outage) is logged, not silently swallowed, and does not block the insert itself.
- The email provider API key lives in Supabase's Edge Function secrets, never in this repo.

## Out of scope for this package (deferred to `UPGRADE_ROADMAP.md`'s later items)

- Deal-stage/CRM pipeline modeling beyond the existing `contact_submissions` table — that's a schema-design exercise of its own.
- The React 19 / Vite 6-7 upgrade — independent of testing/CI infra, and risky enough to warrant its own dedicated pass rather than riding along with this package.
- CAPTCHA/rate-limiting on public forms — flagged in `SECURITY_AUDIT.md` as needing a product decision (which provider) before it can be planned here.
- Analytics/conversion tracking — a separate integration decision (Plausible vs. PostHog vs. custom), not bundled into this package.

## Clarify pass

Ambiguities resolved before planning, resolved by taking the reversible option per this run's protocol (no one was available to ask):

- **Test runner choice**: Vitest over Jest — it shares Vite's config and transform pipeline already in this repo, avoiding a second bundler config to maintain. Reversible: swapping test runners later doesn't touch application code, only test files.
- **Email provider for lead notifications**: left as a named placeholder (`RESEND_API_KEY`-shaped) rather than picked — this is exactly the kind of external-service credential decision that shouldn't be made unilaterally. `plan.md` names Resend as the default recommendation (simplest Supabase Edge Function integration, generous free tier) but the task is written provider-agnostically.
- **Where CI config lives**: `.github/workflows/ci.yml`, the GitHub-standard location, since GitHub is already the repo host — no ambiguity here, noted for completeness.
