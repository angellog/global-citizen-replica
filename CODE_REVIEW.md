# Code Review

_Ran the actual tools, not just read-through: `npm run lint`, `npx tsc --noEmit`, `npm run build`, and a Playwright smoke pass over `/`, `/programs`, `/contact`, `/auth` against the production build. Priority order: security → performance → correctness → maintainability._

## Security
Covered in full in `SECURITY_AUDIT.md`. Nothing additional found during this pass.

## Performance

**🟠 Single 1.2MB JS bundle, no code splitting** (`src/App.tsx`, was static imports for all 13 routes)
- **Problem**: every route, including the admin dashboard (which pulls in Recharts for `AdminAnalytics`), was bundled into one `dist/assets/index-*.js` at 1,207 KB (342 KB gzip). A first-time visitor to the marketing homepage downloaded the entire admin dashboard's JS.
- **Fix (applied)**: converted all route imports in `App.tsx` to `React.lazy()` behind a single `<Suspense>` boundary. Verified with `npm run build`: the main entry chunk is now 469 KB (140 KB gzip), `Admin` is its own 478 KB chunk that only loads when an admin visits `/admin`, and every other route is a 4-30 KB chunk. Re-verified with `tsc --noEmit` (clean) and a Playwright pass hitting `/`, `/programs`, `/contact`, `/auth` against the built `dist/` output — all four rendered correctly, no `pageerror` events.

**🟡 Missing index on `user_roles(user_id, role)`** (`supabase/migrations/20260106183223_...sql:14-20`)
- **Problem**: `has_role()`, called from nearly every RLS policy in the schema, filters `user_roles` by `user_id` and `role` on every check. Postgres doesn't auto-index foreign-key columns, so this was a sequential scan on every RLS-gated query. Harmless today at a handful of rows; it's the kind of thing that becomes a real cost once the user base isn't trivial, and by then it's a "why did admin queries get slow" investigation instead of a one-line fix.
- **Fix**: added `supabase/migrations/20260706120000_add_user_roles_lookup_index.sql` (`CREATE INDEX IF NOT EXISTS idx_user_roles_user_id_role ON public.user_roles (user_id, role)`). **Not applied to the live database** — this run only writes migration files to the repo; running it against the live Supabase project is a call for you to make (see `RUN_REPORT.md`).

## Correctness

**🟡 CSS `@import` ordered after `@tailwind` directives** (`src/index.css`, was lines 1-5)
- **Problem**: the Google Fonts `@import` for Inter sat *after* the three `@tailwind` directives. Per the CSS spec, `@import` must precede all other statements (barring `@charset`) — Vite's build flagged this explicitly (`[vite:css] @import must precede all other statements`). Depending on the browser/PostCSS pipeline this either gets silently dropped or reordered, meaning the site's primary typeface can fail to load and silently fall back to the browser default sans-serif.
- **Fix (applied)**: moved the `@import` above the `@tailwind` directives. Rebuilt clean, warning gone.

## Maintainability

**🟡 637-line dead component + its only consumer hook**
- **Problem**: `src/components/ui/sidebar.tsx` (637 lines — the single largest file in `src/`) was never imported anywhere outside itself. Its only other consumer, `src/hooks/use-mobile.tsx`, had no other callers either. Stock shadcn scaffolding that was never wired into the app (there's no sidebar-driven layout anywhere in the routes).
- **Fix (applied)**: deleted both files. Verified no remaining references (`grep` across `src/`) and confirmed the build/lint/typecheck still pass.

**🟡 Two parallel toast systems, both mounted** (see `ARCHAEOLOGY.md` for how this happened)
- **Fix (applied)**: standardized on Sonner. Migrated the two real call sites (`src/components/home/Newsletter.tsx`, `src/components/forms/ContactForm.tsx`) from `useToast()`/`toast({title, description, variant})` to Sonner's `toast()`/`toast.success()`/`toast.error()`, matching the pattern already used in `src/pages/Admin.tsx`. Deleted `src/components/ui/toaster.tsx`, `src/hooks/use-toast.ts`, and the dead re-export shim `src/components/ui/use-toast.ts`. Removed the `<Toaster />` mount from `App.tsx`, keeping only `<Sonner />`.

**🟡 Two lint errors: empty interfaces** (`src/components/ui/command.tsx:24`, `src/components/ui/textarea.tsx:5`)
- **Fix (applied)**: `interface X extends Y {}` → `type X = Y;` in both files (ESLint's `@typescript-eslint/no-empty-object-type`). No behavior change.

**⚪ `require()`-style import in a TypeScript config file** (`tailwind.config.ts:127`, was `plugins: [require("tailwindcss-animate")]`)
- **Fix (applied)**: converted to a top-level `import tailwindcssAnimate from "tailwindcss-animate"`.

**⚪ Duplicate/conflicting lockfiles** — see `ARCHAEOLOGY.md`. **Fix (applied)**: removed `bun.lock`/`bun.lockb`, standardized on `package-lock.json`, added the bun/yarn/pnpm lockfile names to `.gitignore` so this doesn't silently resurface.

**⚪ Remaining lint warnings (7, all pre-existing shadcn scaffold pattern)**
`react-refresh/only-export-components` in `badge.tsx`, `button.tsx`, `form.tsx`, `navigation-menu.tsx`, `sonner.tsx`, `toggle.tsx`, `useAuth.tsx` — these files export a constant/variant-helper alongside a component, which is the standard shadcn/ui pattern and just means Fast Refresh will do a full reload instead of a hot patch when editing those specific files. Not worth splitting into extra files for a dev-experience warning with zero production impact. Left as-is.

## What wasn't found

No N+1 query patterns (every Supabase call in `Admin.tsx` and the page components is a single scoped query via TanStack Query, no per-row fetching in a loop), no race conditions (no concurrent mutation of shared client state beyond what TanStack Query's cache already serializes), and no missing/stale test coverage to call out — because there is no test suite at all (see `ARCHITECTURE_SNAPSHOT.md`). That absence is itself the finding: it's called out once, here, rather than repeated per-file.

## Verified clean after all fixes above
`npm run lint` → 0 errors, 7 pre-existing warnings (documented above). `npx tsc --noEmit` → 0 errors. `npm run build` → succeeds, no chunk-size warning. Playwright smoke pass over 4 routes against the built output → all render, zero `pageerror` events (only sandboxed-network `ERR_CONNECTION_RESET`/`ERR_TUNNEL_CONNECTION_FAILED` on outbound Supabase/Google Fonts calls, expected in this environment and not an application bug).
