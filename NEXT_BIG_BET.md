# Next Big Bet: The Eligibility & Cost Intelligence Engine

## The problem

`BUSINESS_REALITY.md` identified the two things most likely to kill this business in 18 months: no differentiation from incumbents (the site is visually a clone of two competitors, per commit `dcb8bde` and the citizenshipinvest.com reference), and a credibility layer built on fabricated numbers that carries real regulatory risk. Both of those are symptoms of the same root cause — this product has nothing genuinely its own. The `Quiz` (`src/pages/Quiz.tsx`) is the closest thing to a differentiated asset in the codebase, and today it's a 5-question static lookup table (`recommendations`, hardcoded) that returns 2-3 program names and a canned message. It's a lead-capture gate, not a product.

## Why now

The data model is already most of the way there. `programs` (`supabase/migrations/20260106184745_...sql`) already carries `investment_options jsonb`, `faqs jsonb`, `benefits`/`requirements`/`process_steps` arrays, `timeline`, `visa_free_countries`, `languages` — structured enough to drive real computation, not just display copy. The technical foundation from this audit (RLS reviewed and solid, routes now code-split, CI/test package specified in `specs/next-horizon/`) means the next build doesn't have to happen on unstable ground. And the business need is immediate: paid-ad competition against Henley & Partners-tier brand recognition is not survivable without an organic acquisition channel, and this is the most plausible one available given what already exists.

## The pitch

Turn the static quiz into a public, genuinely useful **Eligibility & Cost Intelligence Engine**: a free interactive tool where a visitor enters their nationality, family size, liquid budget, and timeline urgency, and gets back a real, computed comparison across every active program — actual investment thresholds, real processing timelines, visa-free country counts, side-by-side — not a canned 2-3 program recommendation from a lookup table. This becomes:

1. **The differentiation story that's currently missing.** Nobody else in this space (including the sites this one was modeled on) leads with a free, specific, numbers-driven comparison tool as the front door. It's the wedge that gets this site mentioned and linked to instead of just outspent on ads.
2. **A real content/SEO moat.** Each computed comparison result is effectively a unique, specific page (e.g., "options for a family of 4 with a $400K budget wanting EU access within 12 months") — the kind of long-tail, high-intent query incumbents' static program pages don't target.
3. **The fix for the fabricated-stats problem, for real this time.** Once this tool has real usage, "X,XXX eligibility comparisons run this month" or "the N most-compared programs for your profile" are *actual* numbers the business can stand behind — replacing the "$50B+ combined net worth" claim `ARCHAEOLOGY.md` flagged, with something both true and more relevant to a prospective client's decision.
4. **A materially richer lead.** A visitor who completes a full comparison has handed over budget, timeline, and family composition — a qualified lead an advisor can act on immediately, instead of "someone submitted the contact form."

## Rough scope

- **Data**: extend `programs`' existing `investment_options`/`requirements` JSON shape to include structured eligibility rules (min/max budget bands, nationality restrictions if any, family-size cost multipliers) — additive columns, no breaking change to the current schema.
- **Engine**: a pure client-side computation over the `programs` query already in place (no new backend needed for v1 — this is filtering/scoring logic over data already fetched in `Programs.tsx`'s pattern), with the richer input captured to `quiz_responses` (already exists) for lead follow-up.
- **UI**: replaces `src/pages/Quiz.tsx`'s canned-recommendation final screen with a real comparison table/cards, shareable via a URL (so results are linkable — SEO plus lets a client forward it to a spouse).
- **Effort**: 2-3 weeks for a v1 that's genuinely computed rather than static, building on the existing quiz flow and program data rather than a rebuild.

## What it would actually take

This only works if the underlying program data (thresholds, timelines, eligibility rules) is accurate and kept current — which means someone on the business side owns maintaining it as programs change, the same way the placeholder-content problem in `constants.ts` needs a real owner. The engineering lift is the smaller half of this bet; the data-accuracy commitment behind it is the half that actually determines whether it becomes a credibility asset or a second version of the same "numbers nobody can verify" problem this audit just flagged.
