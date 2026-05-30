---
name: Precision Organic
colors:
  surface: '#faf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#faf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f4f0'
  surface-container: '#efeeea'
  surface-container-high: '#e9e8e4'
  surface-container-highest: '#e3e2df'
  on-surface: '#1b1c1a'
  on-surface-variant: '#414753'
  inverse-surface: '#2f312e'
  inverse-on-surface: '#f2f1ed'
  outline: '#717785'
  outline-variant: '#c1c6d6'
  surface-tint: '#005cbb'
  primary: '#0059b5'
  on-primary: '#ffffff'
  primary-container: '#0071e3'
  on-primary-container: '#fcfbff'
  inverse-primary: '#abc7ff'
  secondary: '#5f5e60'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfe1'
  on-secondary-container: '#636264'
  tertiary: '#5b5c5c'
  on-tertiary: '#ffffff'
  tertiary-container: '#747474'
  on-tertiary-container: '#fdfbfb'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d7e2ff'
  primary-fixed-dim: '#abc7ff'
  on-primary-fixed: '#001b3f'
  on-primary-fixed-variant: '#00458f'
  secondary-fixed: '#e4e2e4'
  secondary-fixed-dim: '#c8c6c8'
  on-secondary-fixed: '#1b1b1d'
  on-secondary-fixed-variant: '#474649'
  tertiary-fixed: '#e3e2e2'
  tertiary-fixed-dim: '#c7c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#faf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e3e2df'
typography:
  display-lg:
    fontFamily: Fraunces
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Fraunces
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Fraunces
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Fraunces
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Nunito Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Nunito Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Nunito Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Nunito Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style
The design system balances high-performance utility with an organic, humanistic soul. It is tailored for professional environments that value clarity without sacrificing character. The aesthetic merges **Corporate Modern** precision—characterized by crisp edges and functional color application—with **Tactile** organicism, utilizing asymmetric radii and a physical "rice paper" base. 

The goal is to evoke a sense of focused calm: the interface should feel as reliable as a high-end tool but as approachable as a well-crafted physical object. It rejects the sterility of standard SaaS platforms in favor of a textured, intentional experience.

## Colors
The palette is anchored by a high-contrast interaction model. 

- **Primary (#0071E3):** A precision blue reserved exclusively for purposeful action. It denotes interactivity, progress, and focus.
- **Surface (#FDFCF8):** The "Rice Paper" base provides a warm, non-glare canvas that softens the digital experience, distinguishing it from standard "white-label" software.
- **Typography:** Deep Gray (#1D1D1F) ensures maximum legibility for core content, while Medium Gray (#777777) handles meta-data and decorative elements.
- **Structure:** Borders and dividers use a subtle Light Gray (#E5E5E7) to define space without creating visual noise.

## Typography
This design system employs a sophisticated typographic pairing to signal the intersection of editorial quality and functional utility.

- **Headlines (Fraunces):** Used for all primary headings. This soft-serif face adds an academic and premium feel. It should be typeset with tighter letter-spacing for large displays.
- **Body & UI (Nunito Sans):** Used for all functional text, inputs, and long-form body copy. Its high x-height and rounded terminals complement the organic shape language while maintaining professional legibility.
- **Hierarchy:** Use weight over color to establish hierarchy. Reserve the Primary Blue for text only when it is a link or a high-priority status indicator.

## Layout & Spacing
The layout follows a **Fluid Grid** philosophy with generous, breathable margins to reinforce the premium feel.

- **The 8px Rhythm:** All spacing increments must be multiples of 8px. Use 24px (md) for standard component padding and 48px (lg) for section vertical spacing.
- **Grid:** Use a 12-column grid for desktop with 24px gutters. On mobile, transition to a single-column layout with 16px side margins.
- **Negative Space:** Content should be clustered into "organic islands" (cards) with significant whitespace between them to prevent the UI from feeling congested.

## Elevation & Depth
Depth is communicated through **Tonal Layers** rather than heavy shadows, preserving the "flat paper" aesthetic.

- **Planes:** The background rice paper is the lowest plane. Secondary surfaces (cards, panels) sit immediately above it.
- **Definition:** Instead of traditional shadows, use 1px solid borders in `#E5E5E7`. 
- **Active Elevation:** Only use shadows for transient elements (modals, dropdowns). These should be "Ambient Shadows": very long blur (32px), low opacity (8%), tinted with the Primary Blue to create a subtle glow rather than a dark void.

## Shapes
The defining characteristic of this design system is its **Organic Blob/Asymmetric** geometry.

- **Asymmetry:** Avoid perfect uniform corners for large containers. Apply slight variations (e.g., `top-left: 16px, top-right: 24px, bottom-right: 18px, bottom-left: 22px`) to create a hand-drawn, organic feel for cards and large sections.
- **UI Elements:** Buttons and input fields should use a standard `0.5rem` (rounded) corner radius to ensure they remain recognizable as functional components.
- **Masks:** Profile images and decorative icons should utilize "squircle" or fluid blob masks to break the rigid grid.

## Components
- **Buttons:** Primary buttons use a solid `#0071E3` fill with white text. Secondary buttons use a 1px border of `#E5E5E7` with `#1D1D1F` text. Both use `rounded-md` (8px) corners.
- **Input Fields:** Use a subtle `#FDFCF8` fill (matching the background) with an `#E5E5E7` border. On focus, the border transitions to `#0071E3` with a 1px inner glow.
- **Cards:** The hallmark component. Cards must use the asymmetric radius philosophy. Use a white background to lift slightly from the rice paper base.
- **Chips/Tags:** Small, pill-shaped elements using a 10% opacity tint of the Primary Blue for active states or Light Gray for neutral states.
- **Lists:** Separated by thin 1px `#E5E5E7` dividers. Use ample vertical padding (16px) to maintain the "Rice Paper" breathability.
- **Selection Controls:** Checkboxes and Radios should be custom-styled using the Primary Blue when checked, avoiding the default browser styling to maintain the organic-yet-precise theme.