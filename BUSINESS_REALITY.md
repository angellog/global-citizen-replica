# Business Reality Check

_Read as diligence on the business this codebase serves, not the code quality. The product: a lead-generation and advisory front-end for citizenship-by-investment (CBI) and residency-by-investment (RBI) programs — Malta, Caribbean, Turkey, Portugal, UAE Golden Visa, etc. — with a qualification quiz, program catalog, case studies, and an admin CRM-lite for managing leads (`src/pages/Quiz.tsx`, `src/pages/Programs.tsx`, `src/pages/Admin.tsx`)._

## The site cannot currently generate a real lead

**`src/lib/constants.ts:1-23`** — every contact channel is a placeholder (fake WhatsApp number, generic email, a Calendly URL that isn't provisioned for this business, dead-root social links). A prospective client who fills out the contact form, books "a Strategy Call," or messages via WhatsApp today reaches nothing. This isn't a rough edge — for a high-ticket advisory business (six-to-seven-figure client investments), the entire point of the site is the top-of-funnel handoff to a human, and that handoff is currently non-functional. Everything else about the build — quiz logic, program pages, admin dashboard — is downstream of a broken first step.

## Fabricated trust signals are a specific, named legal exposure, not just "bad copy"

**`src/lib/constants.ts:26-34`**, rendered in `TrackRecord.tsx`, `StatsTicker.tsx`, `FounderSpotlight.tsx` — "$300M+ invested," "$50B+ combined net worth," "98% success rate," "1,000+ clients." CBI/RBI is a regulated advisory vertical: several program-issuing jurisdictions (Malta, several Caribbean nations) license and audit the agents who bring them clients, and false claims of track record are exactly the kind of thing that gets an agent delisted or sanctioned, separate from ordinary false-advertising exposure in the agent's own jurisdiction. This isn't a "polish it later" item — it's the single highest-consequence finding in this entire audit, and it's live on the homepage.

## No differentiation from category leaders, and the reference point is a competitor's site, not a strategy

Commit `dcb8bde` — "Replicate wealthyexpat visuals" — and the INSPO for this run (citizenshipinvest.com) both point at the same pattern: the product's visual and structural identity was derived by copying incumbents, not by articulating why a prospective client should choose this firm over Henley & Partners, Latitude, CS Global Partners, or the very sites it's modeled on. Those incumbents have decades of government relationships, published due-diligence track records, and brand recognition. Nothing in the current build — copy, program data, or positioning — states a reason to pick this firm instead. "Looks like the established players" is a reasonable *starting* point for a new entrant's design; it is not a substitute for a differentiation story, and there isn't one anywhere in the codebase (no unique-value-prop copy, no proprietary process, no exclusive program access called out).

## The business cannot currently tell if any of this is working

No analytics, no conversion tracking, no error monitoring anywhere in the codebase (confirmed in `ARCHITECTURE_SNAPSHOT.md`). The admin dashboard (`src/pages/Admin.tsx`) shows raw counts — leads, quiz responses, newsletter signups — but nothing about funnel conversion, traffic source, or which of the 20+ programs actually drives inquiries. Marketing spend or content effort aimed at this site is flying blind.

## Monetization mechanics are entirely undefined in the product

Nothing in the schema or UI models how the business actually gets paid: no commission/fee structure per program, no deal-stage tracking beyond "a row exists in `contact_submissions`," no document/KYC intake, no payment or escrow integration. For a business whose entire value is advisory + facilitation on investments in the hundreds of thousands to millions of dollars, the product currently stops at "collect an email and a message" — everything from qualified-lead handoff through closed deal is off-platform and invisible to this system.

## What kills this in 18 months if untouched

1. **Regulatory/reputational**: the fabricated stats get noticed — by a journalist, a competitor, or the licensing body of one of the CIU programs listed — before the business has real numbers to replace them with.
2. **Zero lead capture, indefinitely**: because the placeholders in `constants.ts` have already survived one commit explicitly titled "Update site info for publish," there's a real chance this ships live with a dead funnel and nobody notices until a client tries to reach out and can't.
3. **No moat**: a site that's visually a clone of two competitors, with no analytics to iterate on and no differentiated positioning, competes purely on ad spend against firms with 10-20x the brand recognition and government relationships. That's not a survivable position without a distinct wedge (a specific program specialization, a geography, a client segment) that doesn't currently exist anywhere in the product.

## What's genuinely solid

The RLS/data model underneath this is well-built (see `SECURITY_AUDIT.md`) and the program/quiz/case-study content model is flexible enough to support real content operations once real content exists. The technical foundation is not the risk here — the business substance behind it is.
