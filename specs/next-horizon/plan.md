# Plan: Operational Readiness Package

## Architecture

```
PR opened
  └─ .github/workflows/ci.yml
       ├─ npm ci
       ├─ npm run lint          (existing script)
       ├─ npx tsc --noEmit
       ├─ npm run build         (existing script)
       └─ npm test              (new: vitest run)

contact_submissions INSERT (Supabase Postgres)
  └─ Database Webhook → supabase/functions/notify-new-lead/index.ts
       └─ Resend API (transactional email) → configured recipient
       └─ On failure: console.error + logged to Supabase function logs
          (does NOT roll back the insert — the lead is saved regardless
          of notification success, per constitution point 2's spirit of
          not letting infra concerns block the core write)
```

## Data model changes

None required for User Stories 1-2. User Story 3 needs one new piece of infrastructure, not a schema change:

- **Supabase Database Webhook** on `public.contact_submissions`, event `INSERT`, target: the new Edge Function's URL. Configured via the Supabase dashboard or `supabase/config.toml` — this is infrastructure config, not a SQL migration, so it doesn't get a file in `supabase/migrations/`.
- **New Edge Function**: `supabase/functions/notify-new-lead/index.ts`. Reads the webhook payload (`{ record: { name, email, phone, message, program_id } }`), looks up the program title if `program_id` is set (one `SELECT title FROM programs WHERE id = $1`), and calls the email provider.
- **New secret**: `RESEND_API_KEY` (or equivalent), set via `supabase secrets set` — never in this repo, per constitution point 1.

## Migration / rollback strategy

- **CI workflow**: purely additive, a new file. Rollback = delete the file or set `enabled: false` on the workflow; zero data risk.
- **Test suite**: purely additive (`vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom` as new devDependencies + `vitest.config.ts` + test files). Rollback = remove the devDependencies and test files; zero runtime impact since tests never ship in the production bundle.
- **Edge Function + webhook**: the webhook can be disabled from the Supabase dashboard instantly with no code change if the notification flow misbehaves (e.g., spams the recipient, or the provider integration breaks). The `contact_submissions` table and its RLS policies are untouched — this is additive infrastructure sitting beside the existing write path, not a change to it. No SQL migration, therefore no SQL rollback needed.

## Validation against the constitution

- Point 1 (no secrets in git): the email provider key is a Supabase Edge Function secret, never committed — satisfied by design above.
- Point 2 (RLS on every table): no new tables introduced; existing RLS on `contact_submissions` is unchanged.
- Point 5 (CI gates every PR): this package *is* that gate — satisfied directly, though enabling the GitHub branch-protection rule that actually blocks merges on red CI is a repo-settings action outside this run's GitHub scope and is called out as a manual follow-up in `RUN_REPORT.md`.
- Point 6 (additive migrations): no destructive migrations in this package.
- Point 7 (live DB changes need human review): the Database Webhook is a dashboard/config action, not something this run applies autonomously — `tasks.md` marks it as a task for you to execute, not for the agent to run against the live project.

## Sequencing

Test suite before CI (CI needs `npm test` to be a real, passing command before it's added to the workflow — adding a CI step that runs against zero tests provides no signal). Edge Function work is independent of the other two and can run in parallel.
