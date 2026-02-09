

## Frontend Review and Fix Plan

### Issues Found

After a thorough audit of every page, component, link, and button, here are all the issues identified:

---

### 1. Outdated Year Badge on Programs Page
- The Programs page hero says "Updated for 2025" but the current date is 2026. Needs to be updated to 2026.

### 2. Outdated Program Count in Hero
- The Hero section says "15+ Vetted Programs" but we now have 21 programs. Update to "20+ Vetted Programs."

### 3. Duplicated Stats/Data Across Components
Several components display the same stats with slightly different values, causing inconsistency:
- **TrackRecord** says "$300M+ Invested" and "$50B+ Combined Net Worth"
- **StatsTicker** shows the same stats in a scrolling ticker
- **FounderSpotlight** repeats "$300M+ Investments Facilitated", "1,000+ Clients Served"
- **About page** shows "15+ Vetted Programs" (outdated), "1,000+ Families Served", "30+ Countries", "98% Success Rate"
These need to be made consistent and ideally sourced from a single data file.

### 4. "Coming Soon" Program Cards Link to "#"
- ProgramCard links coming_soon programs to `"#"` which scrolls to page top. It should either disable the link entirely or link to a waitlist/contact page instead.

### 5. Footer Links All Point to Same Route
- All 4 legal links (Privacy Policy, Terms of Service, Disclaimer, Cookie Policy) all go to `/legal`, which only has a generic disclaimer page with no sections for each. They should link with hash anchors and the Legal page should have separate sections.

### 6. Footer Category Filter Links Don't Work
- Footer links like `/programs?category=citizenship` don't actually apply the filter on the Programs page since the page doesn't read the `category` query parameter.

### 7. Placeholder Contact Info
- **WhatsApp**: phone number is `"1234567890"` (placeholder)
- **CalendlyButton**: URL is `"https://calendly.com/globalcitizen/strategy-call"` (placeholder)
- **Footer email**: `info@globalcitizen.com` (placeholder)
- **Footer phone**: `+1 (234) 567-890` (placeholder)
- **Social links**: point to bare `https://linkedin.com`, `https://twitter.com`, etc. (no actual profiles)
These should be marked with clear TODO comments or use configurable constants so they're easy to update.

### 8. Newsletter Doesn't Save to Database
- The Newsletter component just simulates an API call with `setTimeout` and never actually saves the email. It should insert into a `newsletter_subscribers` table.

### 9. Share Button Does Nothing
- CaseStudyDetail has a "Share" button that has no `onClick` handler. It should copy the URL or open a share dialog.

### 10. Quiz "Explore All Programs" Button Broken
- On the quiz results page, the "Explore All Programs" button navigates to `"/#programs"` which doesn't properly scroll to the programs section on the home page after navigation with react-router.

### 11. Case Study Detail Markdown Parsing Issues
- The markdown parser in CaseStudyDetail is very basic. Bold text like `**Initial Assessment**` is not rendered as bold. Numbered list items with bold text (e.g., `1. **Step** - description`) lose their bold formatting.

### 12. App.css Conflicts with Tailwind
- `App.css` has a `#root { max-width: 1280px; margin: 0 auto; padding: 2rem; }` rule that could interfere with full-width layouts. This file appears to be leftover from the Vite template and should be removed.

### 13. NotFound Page Missing Layout
- The 404 page doesn't use the `Layout` component, so it lacks the header and footer. It also uses a plain `<a>` tag instead of React Router's `Link`.

### 14. Unused NavLink Component
- `src/components/NavLink.tsx` is imported nowhere and is unused code.

### 15. "text-gradient" Same Color Issue
- The `text-gradient` CSS class uses `from-primary to-accent`, but `--primary` and `--accent` are both the same blue color (`217 91% 60%`), so there's no visible gradient effect.

---

### Implementation Plan

**File Changes:**

1. **Delete `src/App.css`** - Remove the conflicting Vite template styles
2. **Delete `src/components/NavLink.tsx`** - Remove unused component

3. **Fix `src/pages/Programs.tsx`**:
   - Update "2025" to "2026"
   - Read `category` query param from URL and apply filter on load

4. **Fix `src/components/home/Hero.tsx`**:
   - Update "15+ Vetted Programs" to "20+ Vetted Programs"

5. **Fix `src/components/programs/ProgramCard.tsx`**:
   - Change coming_soon link from `"#"` to `/contact` with a message, or make it non-clickable with a tooltip

6. **Fix `src/pages/Legal.tsx`**:
   - Add separate sections with IDs for Privacy Policy, Terms of Service, Disclaimer, Cookie Policy

7. **Fix `src/components/layout/Footer.tsx`**:
   - Update legal links to use hash anchors (`/legal#privacy`, `/legal#terms`, etc.)

8. **Fix `src/pages/NotFound.tsx`**:
   - Wrap in `Layout` component
   - Use React Router `Link` instead of `<a>` tag

9. **Fix `src/components/home/Newsletter.tsx`**:
   - Create a `newsletter_subscribers` table
   - Save email to database on submit

10. **Fix `src/pages/CaseStudyDetail.tsx`**:
    - Improve markdown parser to handle bold text (`**text**`)
    - Share button should use `navigator.clipboard` or Web Share API

11. **Fix `src/pages/Quiz.tsx`**:
    - Change "Explore All Programs" to navigate to `/programs` instead of `/#programs`

12. **Fix `src/index.css`**:
    - Make `--accent` a different color from `--primary` so the gradient is visible (e.g., a lighter blue or teal)

13. **Create a constants file** (`src/lib/constants.ts`):
    - Centralize placeholder contact info (WhatsApp number, Calendly URL, email, phone, social links) in one file for easy updating

14. **Update WhatsAppButton, CalendlyButton, Footer, Contact** to import from constants

---

### Technical Details

- **New database table**: `newsletter_subscribers` with columns: `id` (uuid), `email` (text, unique), `created_at` (timestamptz)
- **Total files modified**: ~14 files
- **Files deleted**: 2 (App.css, NavLink.tsx)
- **Files created**: 1 (constants.ts)
- **Database migration**: 1 (newsletter_subscribers table)

