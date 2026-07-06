# Constitution

Non-negotiable principles for this project. Any plan or task that violates one of these needs an explicit, written exception before it proceeds — not a silent workaround.

1. **No secrets in git, ever.** `.env*` stays gitignored (enforced as of this run). If a `service_role` key, third-party API secret, or any server-side credential is ever introduced, it lives in the deploy environment's secret store, never in a committed file. `.env.example` documents variable names only.

2. **RLS on every table that holds user or business data.** No table ships without `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` and an explicit policy for every operation it supports (SELECT/INSERT/UPDATE/DELETE) — "no policy" is not an acceptable default-closed assumption to rely on implicitly; state it.

3. **No fabricated numbers in customer-facing copy.** Every stat, testimonial, or track-record claim rendered to a visitor must trace to a real, current source. A placeholder value gets a build-time guard or a visible "TODO" state, never a shipped number that looks real.

4. **Every merge carries a changelog entry.** `CHANGELOG.md` (Keep a Changelog format) gets an entry in the same PR as the change it describes — not batched later, not skipped for "small" changes.

5. **CI gates every PR before merge.** Lint, typecheck, and build must pass. Once a test suite exists (this package's first deliverable), tests join that gate — no merging past a red CI run.

6. **Migrations are additive by default.** Prefer new columns/tables over altering existing ones destructively. Any migration that drops a column, changes a type in a lossy way, or deletes data ships with an explicit rollback statement in the same file and calls out the destructive step in its PR description.

7. **Nothing that touches the live database or production credentials merges without a human reviewing the diff.** Migration files are written and reviewed; applying them to the live Supabase project is a separate, explicit action — never bundled silently into a merge.
