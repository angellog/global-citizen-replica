

## Programs Pages Visual Polish Plan

Applying the same level of visual depth from the homepage polish to the Programs listing and detail pages.

### 1. Programs Listing Page (`Programs.tsx`)
- Add animated gradient orbs and grid dot overlay to hero (matching homepage hero style)
- Add glassmorphism with glow effect to the stat cards
- Add staggered fade-in-up animations to program cards as they render
- Add a subtle shimmer effect on the "Updated for 2026" badge

### 2. Program Card Enhancement (`ProgramCard.tsx`)
- Add a gradient border glow on hover using `before` pseudo-element
- Add glassmorphism to the bottom info bar
- Improve the "Learn More" hover CTA with an arrow animation and primary glow

### 3. Program Filters Polish (`ProgramFilters.tsx`)
- Add a glassmorphism container background behind the filter pills
- Add smooth transition animation when switching filters with a subtle underline indicator

### 4. Program Detail Hero (`ProgramDetail.tsx`)
- Add animated gradient orbs and grid dot overlay matching homepage
- Add glassmorphism to the CTA card with a subtle glow border
- Add a shimmer effect on the "Government Approved" badge
- Add fade-in-up animation to hero content elements with staggered delays

### 5. Sticky Stats Bar Polish (`ProgramDetail.tsx`)
- Add glassmorphism background with backdrop blur
- Add subtle separator lines between stat items
- Add hover glow effect on individual stat items

### 6. Country Overview Enhancement (`CountryOverview.tsx`)
- Add glassmorphism background with gradient border
- Add icon background glow matching homepage WhyUs card style
- Add hover scale on individual info items

### 7. Benefits Grid Polish (`BenefitsGrid.tsx`)
- Add staggered fade-in animation on scroll
- Enhance hover state with a subtle glow matching each category color
- Add a small animated checkmark icon transition

### 8. Process Timeline Enhancement (`ProcessTimeline.tsx`)
- Add animated dashed connector line (matching homepage ProcessSteps)
- Add pulse animation on step numbers
- Add hover lift + glow on step content cards

### 9. Investment Option Cards (`InvestmentOptionCard.tsx`)
- Add glassmorphism background
- Add animated gradient border on hover
- Enhance the "Most Popular" badge with a pulsing glow

### 10. Related Programs Section (`RelatedPrograms.tsx`)
- Add gradient background to the section
- Add a decorative gradient orb behind the section heading

---

### Technical Details
- **Files modified**: `Programs.tsx`, `ProgramDetail.tsx`, `ProgramCard.tsx`, `ProgramFilters.tsx`, `CountryOverview.tsx`, `BenefitsGrid.tsx`, `ProcessTimeline.tsx`, `InvestmentOptionCard.tsx`, `RelatedPrograms.tsx`
- **No new dependencies** -- all CSS animations and Tailwind utilities
- **No database changes**
- **Reuses existing custom classes**: `hero-gradient`, `glass-card-dark`, `glow-primary`, `bg-grid-pattern`, and the custom keyframes already in `tailwind.config.ts`

