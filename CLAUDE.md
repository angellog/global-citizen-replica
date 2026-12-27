# CLAUDE.md

Guidance for future Claude Code sessions working in this repo.

## What this is

A React 18 + TypeScript + Vite marketing/lead-gen site for a citizenship-by-investment (CBI) / residency-by-investment (RBI) advisory business, backed by Supabase (Postgres + Auth + RLS, no custom server). Built originally via Lovable (see `.lovable/plan.md`, `lovable-tagger` dependency) — see `ARCHITECTURE_SNAPSHOT.md` for the full map.

## Non-negotiables (from `specs/next-horizon/constitution.md` — apply repo-wide, not just to that package)

1. **No secrets in git.** `.env*` is gitignored; only `.env.example` (names, no values) is tracked. If a server-side secret is ever introduced, it lives in the deploy environment's secret store, never in a committed file.
2. **RLS on every table holding user or business data**, with an explicit policy per operation (SELECT/INSERT/UPDATE/DELETE). Use the existing `has_role(auth.uid(), 'admin')` pattern (`SECURITY DEFINER`, defined in the first migration) for admin-gated writes — don't write a new recursive-risk check.
3. **No fabricated numbers in customer-facing copy.** If you touch `src/lib/constants.ts`'s `SITE_STATS` or any trust-signal copy, it must trace to a real source or stay explicitly marked as a placeholder — see `ARCHAEOLOGY.md` and `BUSINESS_REALITY.md` for why this one is non-negotiable, not stylistic.
4. **Every merge carries a changelog entry** in `CHANGELOG.md` (Keep a Changelog format).
5. **CI gates every PR** once `specs/next-horizon/`'s CI package lands — lint, typecheck, build, and tests must pass before merge.
6. **Migrations are additive by default.** Prefer new columns/tables; anything destructive needs an explicit rollback statement and a called-out warning in the PR.
7. **Live database and production credential changes are never bundled silently into a merge.** Migration files get written and reviewed in-repo; applying them to the live Supabase project (ref in `supabase/config.toml`) is a separate, explicit, human action.

## Current architecture

Full detail in `ARCHITECTURE_SNAPSHOT.md`. Key points a new session needs fast:
- All routes are lazy-loaded from `src/App.tsx` (`React.lazy` + `Suspense`) — add new routes the same way, don't revert to static imports.
- Toasts: **Sonner only** (`import { toast } from "sonner"`). The old `use-toast`/`Toaster` system was removed as of this run — don't reintroduce it.
- Package manager: **npm** (`package-lock.json` is the source of truth). Don't commit `bun.lock`/`bun.lockb`/`yarn.lock`/`pnpm-lock.yaml` — they're gitignored on purpose.
- No CI yet, no test runner yet — both are specified and ready to build in `specs/next-horizon/` (spec-kit package: constitution → spec → plan → tasks). Read that before adding either from scratch.
- No server/API layer — all data access is direct Supabase client calls governed by RLS. If you're tempted to add a backend endpoint, check whether an RLS policy + client query solves it first.

## Known open items (don't re-discover these — check the roadmap first)

- `src/lib/constants.ts`'s `CONTACT` and `SITE_STATS` are placeholders — see `ARCHAEOLOGY.md`. This is the single highest-priority fix in the repo and is a business/legal task, not an engineering one.
- Public insert endpoints (`contact_submissions`, `quiz_responses`, `newsletter_subscribers`) have no CAPTCHA/rate-limiting yet — flagged in `SECURITY_AUDIT.md`, deferred pending a provider decision.
- A migration adding an index on `user_roles(user_id, role)` exists in `supabase/migrations/` but has **not** been applied to the live project — check with whoever owns the Supabase project before assuming it's live.
- Full prioritized list: `UPGRADE_ROADMAP.md` (Now/Next/Later) and `RUN_REPORT.md` for this run's complete findings.

## Docs map

`ARCHITECTURE_SNAPSHOT.md` (stack/structure) · `ARCHAEOLOGY.md` (debt/decisions) · `SECURITY_AUDIT.md` · `CODE_REVIEW.md` · `BUSINESS_REALITY.md` · `UPGRADE_ROADMAP.md` · `specs/next-horizon/` (spec-kit package for CI/tests/lead-notifications) · `NEXT_BIG_BET.md` · `RUN_REPORT.md` (this run's full summary).
