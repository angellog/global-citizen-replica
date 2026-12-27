# Architecture Snapshot

_Generated as part of the autonomous audit run, 2026-07-06._

## What this is

A single-page marketing + lead-gen site for a citizenship-by-investment (CBI) / residency-by-investment (RBI) advisory business ("Global Citizen"), built on Lovable (AI website builder — see `.lovable/plan.md`, `lovable-tagger` devDependency, and commit history of `Save plan in Lovable` / `Update plan`). Visual direction was explicitly reverse-engineered from a competitor ("Replicate wealthyexpat visuals", commit `dcb8bde`) and the current run's INSPO reference is citizenshipinvest.com.

## Stack

- **Framework**: React 18.3 + TypeScript 5.8, built with Vite 5.4 (`@vitejs/plugin-react-swc`)
- **Routing**: react-router-dom 6.30 (client-side only, `BrowserRouter`)
- **UI**: shadcn/ui (Radix primitives) + Tailwind CSS 3.4 + `tailwindcss-animate`
- **Data/forms**: TanStack Query 5.83, react-hook-form 7.61 + zod 3.25
- **Backend**: Supabase (Postgres + Auth + RLS) — no custom server, no edge functions (`supabase/functions` doesn't exist), all data access is direct client → Supabase via `@supabase/supabase-js` 2.89
- **Package manager**: both `bun.lock`/`bun.lockb` and `package-lock.json` are committed (see Phase 3 for the conflict this creates)

Current stable vs. installed (directionally, not pinned to the day): React 19 and Vite 6/7 are current stable; this repo is one major behind on both. Not urgent — React 18 and Vite 5 are still maintained — but worth planning for (see `UPGRADE_ROADMAP.md`).

## Entry points

- `index.html` → `src/main.tsx` → `src/App.tsx`
- `src/App.tsx` defines all routes: `/`, `/about`, `/contact`, `/legal`, `/programs`, `/programs/:slug`, `/services`, `/case-studies`, `/case-studies/:slug`, `/quiz`, `/auth`, `/admin`, `*` (404)
- `/admin` is a client-gated dashboard (`src/pages/Admin.tsx`) for managing programs, leads, team, newsletter, quiz responses, and case studies

## Build / run / deploy

- `npm run dev` — Vite dev server
- `npm run build` / `npm run build:dev` — production / dev-mode builds
- `npm run lint` — ESLint 9 flat config
- **No test script, no test runner installed** (no vitest/jest/playwright in `package.json`)
- **No CI/CD**: no `.github/workflows`, no other CI config found anywhere in the repo
- **No deploy config in-repo**: no `vercel.json`, `netlify.toml`, Dockerfile, etc. Given the Lovable provenance, deployment is almost certainly via Lovable's own "Publish" flow (see `README.md`), not a repo-driven pipeline — meaning this Git repo is not necessarily the source of truth for what's live.

## Environment variables in use (names only)

From `.env` (see Phase 2 for why this file itself is a finding) and `src/integrations/supabase/client.ts`:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_PROJECT_ID` (used by tooling/config, e.g. `supabase/config.toml` project ref)

All three are client-side (`VITE_`-prefixed, bundled into the browser build). No server-side secrets exist in this codebase — there is no server.

## External services

- **Supabase** (project ref `lgvcrjsjumzpkgfcraga`): Postgres, Auth (email/password), RLS. Tables: `profiles`, `user_roles`, `programs`, `contact_submissions`, `team_members`, `case_studies`, `quiz_responses`, `site_settings`, `newsletter_subscribers`.
- **Google Fonts** (Inter), loaded via `@import` in `src/index.css`
- **Calendly** — referenced via `CONTACT.calendlyUrl` (currently a placeholder URL, see `ARCHAEOLOGY.md`)
- **WhatsApp** click-to-chat — referenced via `CONTACT.whatsappNumber` (currently a placeholder number)
- No analytics, error-tracking (Sentry etc.), or email-sending service integrated anywhere in the codebase

## Data model summary

Nine tables, all RLS-enabled. Public-readable: `programs`, `team_members`, `case_studies` (published only), `site_settings`. Public-insertable (lead capture): `contact_submissions`, `quiz_responses`, `newsletter_subscribers`. Everything else admin-gated via a `has_role()` `SECURITY DEFINER` function keyed off `user_roles`. Full detail in `SECURITY_AUDIT.md`.

## What's notably absent

- No CI, no automated tests, no server/API layer, no analytics, no error monitoring, no rate limiting on public-facing writes, no email/notification pipeline for new leads (leads land in a table an admin has to manually check).
