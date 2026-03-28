

## Homepage Visual Polish Plan

### Current State
The hero and homepage sections work but feel flat. Key issues from the screenshot:
- Hero background pattern is barely visible (opacity-5) and the SVG blob pattern looks amateur
- "Explore Programs" button blends into the dark background (low contrast)
- Trust indicators at the bottom of hero are hard to read
- MediaLogos section uses plain text instead of styled logo treatments
- Sections lack visual variety — most use the same card-in-grid pattern
- No visual depth or layering effects

### Changes

#### 1. Hero Section Enhancement (`Hero.tsx`)
- Replace the SVG blob pattern with an animated gradient orb/glow effect using CSS (radial gradients with subtle animation)
- Add a subtle grid dot pattern overlay for depth
- Increase badge visual impact with a glow effect
- Make "Explore Programs" button more visible with a semi-transparent white background
- Add animated gradient border on the trust indicator cards
- Stagger animations with smoother delays

#### 2. Stats Ticker Polish (`StatsTicker.tsx`)
- Add glass-morphism background with blur
- Increase font size and add a subtle glow to stat values
- Add separator dots with primary color

#### 3. MediaLogos Upgrade (`MediaLogos.tsx`)
- Style each logo with distinct font treatments (letter-spacing, weight) to look more like real publication logos
- Add a subtle grayscale-to-color hover effect
- Use a horizontal auto-scrolling marquee on mobile

#### 4. TrackRecord Section (`TrackRecord.tsx`)
- Add animated counter effect on scroll (numbers count up)
- Add subtle gradient backgrounds to stat cards
- Make icon backgrounds more vibrant

#### 5. ProcessSteps Visual Polish (`ProcessSteps.tsx`)
- Improve the connector line with a dashed/animated style
- Add numbered step badges with gradient backgrounds
- Enhance hover state with scale + shadow

#### 6. WhyUs Cards (`WhyUs.tsx`)
- Add gradient border on hover
- Increase icon size and add background glow
- Add subtle pattern/texture to section background

#### 7. ServicesPreview Polish (`ServicesPreview.tsx`)
- Add glassmorphism effect to service cards
- Improve icon containers with gradient backgrounds
- Add subtle hover animations (lift + glow)

#### 8. QuizCTA and CTA Sections
- Add animated background particles/shapes using CSS
- Improve button contrast and hover states
- Add a subtle pulsing glow on the primary CTA button

#### 9. New Tailwind Animations (`tailwind.config.ts`)
- Add `pulse-glow` keyframe for CTA buttons
- Add `float` keyframe for background decorations
- Add `shimmer` keyframe for gradient effects

#### 10. CSS Updates (`index.css`)
- Add `.hero-gradient` enhancement with animated radial gradient
- Add `.glass-card-dark` variant for dark sections
- Add `.glow-primary` utility for primary-colored glow effects

### Technical Details
- **Files modified**: `Hero.tsx`, `StatsTicker.tsx`, `MediaLogos.tsx`, `TrackRecord.tsx`, `ProcessSteps.tsx`, `WhyUs.tsx`, `ServicesPreview.tsx`, `QuizCTA.tsx`, `CTA.tsx`, `tailwind.config.ts`, `index.css`
- **No new dependencies** — all effects achieved with CSS animations, gradients, and Tailwind utilities
- **No database changes**
- **Performance**: CSS-only animations, no JS animation libraries added

