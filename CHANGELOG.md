# Changelog

All notable changes to this project are documented in this file. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); this project does not yet publish versioned releases (`package.json` is `"private": true`, version `0.0.0`), so entries are grouped under `[Unreleased]` until that changes.

## [Unreleased]

### Added
- Test suite (Vitest + Testing Library): 14 tests covering the three revenue-critical flows — ContactForm (submit/validation/error paths), Quiz (stepping, back-navigation, recommendation matching, save failure), and Auth (zod validation, sign-in success/failure, sign-up) — per `specs/next-horizon/` tasks 1-4. `npm test` runs them.
- GitHub Actions CI (`.github/workflows/ci.yml`): lint, typecheck, build, and tests on every PR to `main` (task 5).
- `supabase/functions/notify-new-lead/` Edge Function: emails a configurable recipient when a contact submission lands (task 8). **Not deployed** — deploying it, setting `RESEND_API_KEY`/`NOTIFY_EMAIL_TO` secrets, and creating the Database Webhook are manual follow-ups (task 9).
- `.env.example` documenting required environment variables (names only).
- Migration adding an index on `user_roles(user_id, role)` — written but **not yet applied** to the live Supabase project.
- Spec-kit delivery package (`specs/next-horizon/`) for CI, test coverage, and a lead-notification pipeline.
- Full audit trail: `ARCHITECTURE_SNAPSHOT.md`, `ARCHAEOLOGY.md`, `SECURITY_AUDIT.md`, `CODE_REVIEW.md`, `BUSINESS_REALITY.md`, `UPGRADE_ROADMAP.md`, `NEXT_BIG_BET.md`, `RUN_REPORT.md`.
- Animated hero treatment (gradient orbs, grid-dot overlay, staggered fade-in) on the About, Services, Contact, and Case Studies pages, matching the existing Home/Programs design language.

### Changed
- All routes in `src/App.tsx` are now lazy-loaded, cutting the main JS bundle from 1.2MB to ~470KB.
- Consolidated on Sonner for all toast notifications; removed the parallel shadcn `use-toast` system.
- Standardized on npm/`package-lock.json` as the single package manager; removed `bun.lock`/`bun.lockb`.
- `tailwind.config.ts` now uses an ES import instead of `require()` for the `tailwindcss-animate` plugin.

### Fixed
- Patched 5+ dependency CVEs (react-router-dom XSS-via-open-redirect, lodash prototype pollution, and others) via `npm audit fix`, within existing semver ranges.
- `.env` is no longer tracked in git (was previously committed; contained only the public Supabase anon key, not a server-side secret).
- Google Fonts `@import` in `src/index.css` was placed after the `@tailwind` directives, which the CSS spec and Vite both flag as invalid and can cause the import to be silently dropped — moved above them.
- Removed 637 lines of dead code (`src/components/ui/sidebar.tsx`, unused anywhere in the app, plus its only consumer `src/hooks/use-mobile.tsx`).
- Fixed two ESLint errors (`no-empty-object-type` in `command.tsx` and `textarea.tsx`).

### Removed
- `src/components/ui/toaster.tsx`, `src/hooks/use-toast.ts`, `src/components/ui/use-toast.ts` (superseded by Sonner).
- `src/components/ui/sidebar.tsx`, `src/hooks/use-mobile.tsx` (dead code).
- `bun.lock`, `bun.lockb` (redundant lockfiles).
