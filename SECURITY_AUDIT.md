# Security Audit

_Scope: full repo, Supabase schema (4 migrations), client code. No production credentials were read beyond the anon/publishable key already present in the repo._

## 🟠 High — `.env` was tracked in git

**`.env` (git history: commit `6f241ed`), `.gitignore:10-13`**
- **Problem**: `.env` was a tracked file, not gitignored, containing `VITE_SUPABASE_URL`, `VITE_SUPABASE_PROJECT_ID`, and `VITE_SUPABASE_PUBLISHABLE_KEY`.
- **Impact, precisely scoped**: the key is Supabase's `anon`/publishable JWT (`"role":"anon"` in the token payload) — this key is *designed* to be public; it ships in every browser bundle regardless, and the only thing standing between it and your data is Row-Level Security (audited below, and it's solid). So this is not a leaked secret in the classic sense. It's still a real finding: (1) committing `.env` normalizes committing secrets, and the day someone adds a `service_role` key or a third-party API secret to this same file, it goes straight into git with it; (2) it exposes the Supabase project ref, which is a reconnaissance aid.
- **Fix (applied)**: added `.env` / `.env.*` to `.gitignore` (keeping `.env.example` allowed), removed `.env` from git tracking (`git rm --cached`), and added `.env.example` with the variable names only.
- **Not done, and why**: did not rewrite git history to purge the old commit. That requires a force-push and coordination with anyone else who has this repo cloned — exactly the kind of irreversible, shared-state action this run defers rather than guesses on. Given the key is a public-by-design anon key, there is no urgency to rotate it; if you want the history scrubbed anyway (e.g. to remove the project ref), that's a deliberate call for you to make, not an autonomous one.

## 🟡 Medium — no abuse protection on public write endpoints

**`supabase/migrations/20260106183223_...sql:131-133`, `20260209205126_...sql:12-16`, `20260106184745_...sql:65-67`**
- **Problem**: `contact_submissions`, `newsletter_subscribers`, and `quiz_responses` all have `WITH CHECK (true)` INSERT policies — correct for a public lead-capture form, but there is no rate limiting, no CAPTCHA/Turnstile, and no server-side validation beyond what Postgres column constraints enforce (`NOT NULL`, `UNIQUE` on `newsletter_subscribers.email`).
- **Impact**: any script can mass-insert rows into all three tables directly against the Supabase REST API (bypassing the React form entirely) — spam in the admin's leads inbox, junk quiz data polluting `AdminAnalytics`, and a trivial email-enumeration/harvesting vector via the `newsletter_subscribers.email` unique constraint (a `23505` conflict response confirms an email is already subscribed).
- **Fix**: not applied directly — this needs a product decision (which CAPTCHA provider, whether to add a Supabase Edge Function in front of inserts) that shouldn't be made unilaterally. Flagged as a Now-horizon item in `UPGRADE_ROADMAP.md`.

## 🟡 Medium — dependency CVEs (fixed where safe)

- **Before**: `npm audit` reported 17 vulnerabilities (11 high, 6 moderate), including a high-severity React Router XSS-via-open-redirect (`GHSA-2w69-qvjg-hvjx`, affecting `react-router-dom` 6.0–6.30.3 — this app is on 6.30.1) and a lodash prototype-pollution/code-injection chain.
- **Fix (applied)**: ran `npm audit fix` (no `--force`). This resolved all issues fixable within existing semver ranges — react-router-dom, lodash, ws, postcss, rollup, and yaml transitive versions all bumped. `package.json` itself is untouched (all fixes landed in `package-lock.json` as transitive-range bumps); `npm run build` and `tsc --noEmit` both verified clean afterward.
- **Left open, on purpose**: one moderate esbuild/Vite advisory (`GHSA-67mh-4wv8-2f99`, dev-server-only — a malicious page can proxy requests through your local Vite dev server) requires `npm audit fix --force`, which would jump Vite 5 → 8, a breaking major-version change to the build tool. Not something to force through unattended. Flagged in `UPGRADE_ROADMAP.md`.

## ✅ Row-Level Security — reviewed, no gaps found

All 9 tables have RLS enabled. The `has_role()` check (`supabase/migrations/20260106183223_...sql:68-81`) is correctly implemented as `SECURITY DEFINER` reading from `user_roles`, which avoids the classic recursive-RLS bug (a naive policy that queries `user_roles` from within a `user_roles` policy). Every admin-only table (`programs` write, `contact_submissions` read/delete, `team_members`/`case_studies`/`site_settings` write, `newsletter_subscribers` read/delete, `quiz_responses` read/delete) is gated through it correctly, and public read/write scope matches what the UI actually needs (e.g. `case_studies` SELECT is scoped to `published = true`, not all rows). `user_roles` itself cannot be self-escalated: `handle_new_user()` (`...1b268aa8...sql:144-159`) always inserts `role = 'user'` on signup, and only existing admins can INSERT/DELETE roles. This is genuinely well-built — noting it so it isn't buried under the findings above.

## ✅ No secrets in application code

No `service_role` key, no hardcoded API secrets, no `eval`/`new Function`, and the only `dangerouslySetInnerHTML` in the codebase (`src/components/ui/chart.tsx:70`) is shadcn's stock Recharts theme-injection helper, rendering CSS the component itself constructs — not user input.

## ✅ Auth/session handling

Session persisted via Supabase's own `localStorage` + `autoRefreshToken` (`src/integrations/supabase/client.ts:12-16`) — standard practice for a Supabase SPA, not a custom (likely-buggy) token scheme. Sign-up/sign-in both validated with zod (`src/pages/Auth.tsx`).

## ⚪ Low — password minimum is weak for the account tier involved

**`src/pages/Auth.tsx:15`** — `password: z.string().min(6, ...)`. Six characters is Supabase's own default floor, but `/auth` is the same signup flow that (indirectly, via manual role grant) leads to admin access to leads and case-study content. Recommend raising to 10+ with a complexity hint, and there's no MFA option offered anywhere for the admin account specifically. Not fixed directly — changing the client-side minimum without also checking Supabase Auth's server-side password policy setting would give a false sense of the fix being complete; flagged for the roadmap.

## No API surface beyond Supabase's own

There are no custom endpoints, no Edge Functions, no webhooks to verify signatures on, and no custom CORS configuration in this codebase — all traffic is direct browser → Supabase REST/Auth, governed entirely by RLS. This significantly narrows the attack surface compared to a typical full-stack app; it also means every security guarantee lives in the 4 migration files, which is why they got the closest read in this audit.

## Infra / logging

No secrets or PII observed in `console.log`/`console.error` call sites (one occurrence total in `src/`, unrelated to user data). No exposed ports, default credentials, or server config in-repo — there is no server.
