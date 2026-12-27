# Archaeology: Debt, Backlog, and the Decisions Being Dodged

## What got cut for optimization

Nothing. This is a Lovable-scaffolded project with a single linear commit history (`bebc3a2` → `1b9afc8`, 27 commits, one branch) — no evidence of an alternative architecture, tool, or dependency being tried and abandoned. There's no removed code, no reverted commits, no CHANGELOG. This section is genuinely empty; there's no cut corner to evaluate.

## The stalled feature: placeholder content shipped as if it were real

**`src/lib/constants.ts:1-23`**
- **Problem**: Every contact channel on the site is a placeholder — `whatsappNumber: "1234567890"`, `email: "info@globalcitizen.com"`, a `calendlyUrl` pointing at a Calendly slug that doesn't belong to this business, a fake `phoneDisplay`/`phoneHref`, and four social links that all point at the bare root of their respective platforms (`https://linkedin.com`, `https://twitter.com`, etc.). Every single one carries an explicit `// TODO: Replace...` comment.
- **The tell**: commit `1b9afc8`, the most recent commit on the branch, is literally titled **"Update site info for publish"** — and it did not touch `constants.ts`. Whatever "site info" got updated in that commit, it wasn't this. The TODO has survived a commit whose entire purpose was to resolve exactly this class of issue.
- **Compounding it**: `SITE_STATS` in the same file (`clients: "1,000+"`, `invested: "$300M+"`, `netWorth: "$50B+"`, `successRate: "98%"`, `taxSaved: "$30M+"`) has no TODO marker at all, but is exactly as fabricated — these numbers are rendered as hero-section credibility claims in `TrackRecord.tsx`, `StatsTicker.tsx`, and `FounderSpotlight.tsx`. Unlike the contact info, nobody flagged these as placeholders, which is worse: a future editor has no signal to catch them before launch.
- **Call**: **Finish it, don't kill it** — this isn't a feature to abandon, it's the last mile of the build. Before this site takes real traffic: replace every `CONTACT` value with a real channel, and either replace `SITE_STATS` with real, defensible numbers or remove the claims. In a regulated advisory vertical (citizenship/residency-by-investment), publishing fabricated performance and AUM-style statistics ("$300M+ invested," "$50B+ combined net worth," "98% success rate") is a real regulatory and consumer-protection exposure, not just a cosmetic gap — most CBI/RBI jurisdictions and ad-standards bodies treat unsubstantiated financial claims as actionable misrepresentation. This is flagged again in `SECURITY_AUDIT.md` and `BUSINESS_REALITY.md` because it sits at the intersection of both.
- **README.md** also still reads `https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID` (two occurrences) — same pattern, lower stakes: template metadata that was never swapped for the real project ID.

## The dodged decision: two toast systems, never reconciled

**`src/App.tsx:1-2, 27-28`**
```tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
...
<Toaster />
<Sonner />
```
- **Problem**: Both shadcn's original `use-toast`-backed `Toaster` and `sonner`'s `Toaster` are mounted simultaneously. This is the stock shadcn-ui scaffold default (it ships both so you can pick one), and nobody ever picked. Usage has since split down the middle: 5 files use `useToast`/`use-toast`, 10 files import `toast` from `sonner` directly (e.g. `src/pages/Admin.tsx:12`).
- **Impact**: two toast notification systems can independently fire, stack, and render with different visual styling and positioning at the same time. It's not broken today only because nothing calls both for the same event — it's latent, not resolved.
- **Recommendation**: standardize on **Sonner** (it already has the majority of call sites and is the more actively maintained of the two in the shadcn ecosystem) and delete `src/components/ui/toaster.tsx`, its `use-toast` hook, and the `<Toaster />` mount, migrating the 5 remaining call sites. This is a Now-horizon item in `UPGRADE_ROADMAP.md`.

## The dodged decision: two package managers, three lockfiles

**`bun.lock`, `bun.lockb`, `package-lock.json`** (repo root)
- **Problem**: all three are committed. `bun.lockb` (binary) is bun's legacy lockfile format, superseded by the text `bun.lock` — having both is redundant even within bun alone. Having `package-lock.json` *and* bun lockfiles committed side by side means the two package managers will silently drift out of sync the moment either is used to install, and whoever runs `npm install` vs `bun install` next will get different resolved versions without any error.
- **Recommendation**: pick one (bun, given the project's Lovable/Vite-era tooling doesn't require npm specifically) and delete the other lockfile(s) plus add the loser to `.gitignore`. Low effort, real payoff — this is the kind of thing that causes "works on my machine" bugs months from now for no good reason. Now-horizon item.

## What's genuinely absent, not dodged

No feature flags exist in the codebase (`grep` for `featureFlag`/`isEnabled` returns nothing), no half-finished routes, no orphaned components referencing tables that don't exist. The `.lovable/plan.md` "Programs Pages Visual Polish Plan" documented in-repo was fully executed (`git log`: `5334498`/`9850b3a` "Polished Programs pages UI" land after the plan commit `d9749c6`). This is a small, coherent codebase for what it is — the debt here is narrow and named above, not diffuse.
