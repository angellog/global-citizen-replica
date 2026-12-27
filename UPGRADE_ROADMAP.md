# Upgrade Roadmap

_Built directly on the findings in `ARCHAEOLOGY.md`, `SECURITY_AUDIT.md`, `CODE_REVIEW.md`, and `BUSINESS_REALITY.md`. Three horizons: Now (days), Next (weeks), Later (months)._

## Now — days, low-risk, high-leverage

| Item | Problem it solves | Effort | Risk of skipping | Risk of doing it |
|---|---|---|---|---|
| Replace all `CONTACT`/`SITE_STATS` placeholders (`src/lib/constants.ts`) | Site currently cannot capture a real lead and carries fabricated, legally risky trust claims | Hours — it's a content fill-in, not an engineering task | **Highest in this report.** Ships with a dead funnel and a regulatory exposure | None — pure content change |
| Public-form abuse protection (CAPTCHA/Turnstile + rate limit on `contact_submissions`/`quiz_responses`/`newsletter_subscribers` inserts) | Anyone can script mass-inserts directly against the Supabase REST API today | 1-2 days (Edge Function + Turnstile) | Spam-polluted leads/analytics, email-harvesting via unique-constraint responses | Adds a dependency (Turnstile/hCaptcha keys) and a new Edge Function to maintain |
| Apply `20260706120000_add_user_roles_lookup_index.sql` to the live project | `has_role()` seq-scans `user_roles` on nearly every RLS check | Minutes, but **requires your go-ahead** — this run only wrote the file, didn't touch the live DB | Slow admin queries as data grows | Essentially none — additive index, no schema/data change |
| Raise Auth password minimum + check Supabase Auth's server-side policy | 6-char minimum guards access to the admin dashboard and lead data | Under an hour | Weak admin credential | None |
| Basic analytics (Plausible/PostHog, or Supabase-native event logging) | Business has zero visibility into whether the quiz/funnel converts | 1 day | Continued blind marketing spend | Adds a third-party script or a lightweight self-hosted option |
| Resolve the moderate esbuild/Vite dev-server CVE | `npm audit`'s one remaining open finding | Half a day — requires bumping Vite 5→8 (breaking) and re-testing the whole build | Dev-only exposure (not exploitable in production builds) | Real: Vite 8 is 3 majors ahead, config/plugin API may have shifted |

## Next — weeks, structural

| Item | Problem it solves | Effort | Risk of skipping | Risk of doing it |
|---|---|---|---|---|
| CI pipeline (lint + typecheck + build on every PR) | No CI exists at all; nothing currently stops a broken build from merging | 2-3 days | Regressions ship silently, exactly like the untracked `.env` and dead `sidebar.tsx` did | Low — standard GitHub Actions, no app risk |
| Test suite for the 3 flows that touch money/leads (Contact form, Quiz, Auth) | Zero test coverage anywhere in the repo | 1-2 weeks for meaningful coverage | Every future change to these flows is unverified by anything but manual QA | Low technical risk; ongoing maintenance cost |
| Lead notification pipeline (Edge Function → email on new `contact_submissions` row) | Leads currently sit silently in a table until an admin manually checks the dashboard | 3-5 days | Slow response to inbound leads in a business where speed-to-contact matters | New Edge Function + email provider (Resend/Postmark) to maintain |
| Deal-stage modeling beyond the flat `contact_submissions` table | Admin dashboard shows raw counts, not funnel/pipeline state | 1-2 weeks (schema + UI) | Business can't see where deals stall | Schema migration — additive, low risk if done as new columns/tables |
| React 18→19, Vite 5→6/7 upgrade | One major version behind current stable on both | 3-5 days incl. regression testing | Growing gap makes the eventual jump harder and loses access to current ecosystem/perf work | Breaking changes across concurrent-rendering behavior, plugin compatibility — needs a dedicated pass, not a drive-by bump |

## Later — months, the bigger bets

| Item | Problem it solves | Effort | Risk of skipping | Risk of doing it |
|---|---|---|---|---|
| A real differentiation strategy (niche/geography/segment specialization + content to back it) | Site currently reads as a clone of two competitors with no stated reason to choose this firm (`BUSINESS_REALITY.md`) | Weeks of positioning work, ongoing content | Competes on ad spend alone against firms with 10-20x brand recognition | None technical — this is a business decision, not a build risk |
| Client operations portal (KYC/document intake, application status tracking, payment/commission tracking) | Product currently stops at "email + message captured"; everything from qualified lead to closed deal is off-platform | Months — this is a second product, not a feature | Business scales past what a spreadsheet/inbox can track, with no system to catch it | Significant — new auth model (client-facing accounts), compliance handling of KYC documents, a much larger security surface than exists today |
| Multi-language/localization for target investor markets (the target buyer for CBI/RBI is rarely an English-first market) | Current site is English-only | Weeks per language, ongoing translation maintenance | Narrower addressable audience than competitors who localize | Low technical risk, real ongoing content-ops cost |

This roadmap's "Next" horizon (CI, test suite, lead notification pipeline) is carried forward into a full spec-driven delivery package in the next section.
