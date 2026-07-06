# Run Report — Autonomous Audit, Upgrade & Build Run

**Summary**: Audited and patched a Lovable-built CBI/RBI advisory site — fixed 5+ dependency CVEs, untracked a committed `.env`, removed 700+ lines of dead code, cut the JS bundle 60%, and extended the existing design language to 4 under-styled pages, all verified by lint/typecheck/build/Playwright and committed in 10 small commits on this branch. **What needs you**: the site's contact info and homepage trust stats (`$300M+ invested`, `$50B+ net worth`, `98% success rate`) are placeholders that survived a commit literally titled "Update site info for publish" — that's the one finding in this report that matters more than all the others combined, because it means the lead funnel doesn't work and the homepage carries fabricated claims in a regulated advisory vertical. Everything else here is real but secondary to that.

## Before anything else: two things this run flagged, not assumed

1. **Repo mismatch**: the task's template named a `passportcapital-clean` repo; this session is scoped to `angellog/global-citizen-replica`. Confirmed with you at the start that this repo is the intended target — proceeding here was the right call, but noting it since the original prompt pointed elsewhere.
2. **Merge policy**: the master prompt's protocol allowed auto-merging low-risk items (docs, lint, deps) to `main`. This run did not do that — everything landed on `claude/inspiring-gates-j222b3` only, per your explicit confirmation at the start of this session. Nothing in this report is merged; all of it is a draft PR waiting for your review.

## Commits, grouped by phase

**Phase 0 — Orientation** (`e9b673e`): `ARCHITECTURE_SNAPSHOT.md` — stack, routes, env vars, external services, data model.

**Phase 1 — Archaeology** (`7916645`): `ARCHAEOLOGY.md` — no cut/abandoned architecture to evaluate (linear Lovable history); the stalled item is the placeholder contact info/stats; the dodged decisions are two parallel toast systems and three lockfiles for two package managers.

**Phase 2 — Security** (`d283ad9`): `SECURITY_AUDIT.md` + fixes — untracked `.env` (contained only the public Supabase anon key, not a real secret, but shouldn't have been committed), patched 5+ dependency CVEs via `npm audit fix` (react-router-dom XSS-via-open-redirect, lodash prototype pollution, others), all within existing semver ranges and verified against a clean build/typecheck.

**Phase 3 — Code review** (`5b2e071`): `CODE_REVIEW.md` + fixes — lazy-loaded all routes (1.2MB bundle → ~470KB main chunk), fixed a CSS `@import` ordering bug that could silently break font loading, deleted 637 lines of dead code (`sidebar.tsx` + `use-mobile.tsx`), consolidated two parallel toast systems onto Sonner, fixed 2 lint errors, removed duplicate lockfiles. Verified with lint/tsc/build all clean and a Playwright smoke pass across 4 routes against the built output.

**Phase 4 — Business reality** (`146f80b`): `BUSINESS_REALITY.md` — the funnel is currently non-functional (placeholder contact info), the trust stats are a named regulatory exposure, there's no differentiation from the two competitor sites this was modeled on, and no analytics exist to know if any of it is working.

**Phase 5 — Upgrade roadmap** (`2c1c10e`): `UPGRADE_ROADMAP.md` — Now/Next/Later, each item scored for effort and risk, built directly from Phases 1-4.

**Phase 6 — Spec-kit package** (`af9c2eb`): `specs/next-horizon/` — constitution → spec → plan → tasks → analyze for a CI pipeline, test coverage on the 3 revenue-critical flows, and a lead-notification pipeline, plus a standalone `MASTER_PROMPT.md` to hand it to another run.

**Phase 7 — Landing page glow-up** (`2893af8`): extended the existing hero design language (animated gradient orbs, grid-dot overlay, staggered fade-in) from Home/Programs to About, Services, Contact, and Case Studies — the pages that never got that treatment. Explicitly chose "finish the established direction" over inventing a new one, since Home/Programs had already been through two rounds of design polish in this repo's history.

**Phase 8 — Content selection system**: **N/A, architectural.** This repo has no video/content library, no publishing queue, and no FeetBit/So-Sociaals connection — it's a marketing site with static program/case-study content managed through the admin dashboard's own CRUD tabs. Nothing to extend; building one from scratch wasn't in scope and isn't something this business currently needs.

**Phase 9 — Next big bet** (`8b1ab79`): `NEXT_BIG_BET.md` — turn the static 5-question quiz into a real, computed Eligibility & Cost Intelligence Engine using data the `programs` table already carries. Directly targets the two worst Phase 4 findings (no differentiation, fabricated trust signals) with a real, ownable asset instead of either problem.

**Phase 10 — Close-out** (`42827af`): `CLAUDE.md` (conventions + non-negotiables for the next session), `CHANGELOG.md` (Keep a Changelog), README pointer to the full doc set, and this report.

## Every judgment call made without you, and the reasoning

- **Fixed `.env` tracking directly, didn't rewrite git history.** The key involved is Supabase's public anon key (RLS-protected by design), so there's no urgency to rotate it, and rewriting history requires a force-push — irreversible enough to leave for you if you want it (see `SECURITY_AUDIT.md`).
- **Ran `npm audit fix` without `--force`.** Left one moderate esbuild/Vite dev-server-only advisory unpatched because fixing it means a breaking Vite 5→8 jump — too risky to force through unattended.
- **Wrote the `user_roles` index migration but did not apply it to the live Supabase project.** It's additive and low-risk, but touching the live database wasn't something to do without you seeing it first.
- **Deleted `sidebar.tsx`/`use-mobile.tsx` outright rather than flagging them.** Confirmed via grep that nothing outside those two files referenced either — this was a safe, verifiable deletion, not a guess.
- **Consolidated toast systems onto Sonner rather than the older `use-toast`.** Sonner already had the majority of call sites (10 vs 5) and is the more actively maintained option in the current shadcn ecosystem.
- **Picked npm over bun as the single package manager**, removing the bun lockfiles rather than the npm one — the project's tooling (Vite plugin choices, existing `package-lock.json` being more recently touched) didn't require bun specifically.
- **Chose the Eligibility & Cost Intelligence Engine as the one next-big-bet pitch**, not a menu of options, because it's the only idea surfaced that directly answers both of Phase 4's most severe findings using infrastructure that already exists, rather than proposing a new product line from zero.

## Everything waiting on your review, ranked

1. **🔴 Placeholder contact info + fabricated trust stats** (`src/lib/constants.ts`). Nothing else in this list matters if this isn't fixed before real traffic hits the site. This is a content/business task, not something this run could complete on your behalf — the numbers and contact channels have to be real.
2. **🟡 CAPTCHA/rate-limiting on public forms.** Needs a provider decision (Turnstile vs. hCaptcha vs. something else) before it can be built — flagged, not built.
3. **🟡 Apply the `user_roles` index migration to the live project.** File is ready in `supabase/migrations/20260706120000_add_user_roles_lookup_index.sql`; running it against your live Supabase project is your call.
4. **🟡 Enable branch protection requiring CI to pass**, once `specs/next-horizon/`'s CI package is built — this run doesn't have GitHub repo-settings access.
5. **⚪ The remaining moderate esbuild/Vite CVE** — a breaking major-version bump, deliberately not forced through.
6. **⚪ Password minimum (currently 6 chars) for the account tier that includes admin access.**

## Open PRs

One PR from this branch (`claude/inspiring-gates-j222b3` → `main`), opened as a draft, containing every commit above. Nothing has been merged. It contains: the security/dependency fixes, the code-review fixes (bundle size, dead code, CSS bug, toast consolidation), the design extension to 4 pages, and the full audit/roadmap/spec-kit documentation set. It does **not** contain: the placeholder-content fix (business decision, not an engineering change this run could make up), the live-database migration application, or any GitHub repo-settings change.

## The next-big-bet pitch, in one line

Replace the static, canned-recommendation quiz with a real, computed Eligibility & Cost Intelligence Engine driven by data the `programs` table already has — the differentiation story and credibility asset this business currently doesn't have, instead of another round of ad spend competing against incumbents with 10-20x the brand recognition. Full detail in `NEXT_BIG_BET.md`.
