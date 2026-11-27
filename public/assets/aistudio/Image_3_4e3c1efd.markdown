---
name: Warm Artisanal Hearth
colors:
  surface: '#fff8ef'
  surface-dim: '#e0d9ce'
  surface-bright: '#fff8ef'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf3e7'
  surface-container: '#f4ede1'
  surface-container-high: '#eee7db'
  surface-container-highest: '#e8e2d6'
  on-surface: '#1e1b14'
  on-surface-variant: '#424843'
  inverse-surface: '#333028'
  inverse-on-surface: '#f7f0e4'
  outline: '#727973'
  outline-variant: '#c2c8c1'
  surface-tint: '#496553'
  primary: '#193325'
  on-primary: '#ffffff'
  primary-container: '#2f4a3a'
  on-primary-container: '#9bb9a4'
  inverse-primary: '#afceb9'
  secondary: '#815500'
  on-secondary: '#ffffff'
  secondary-container: '#feba51'
  on-secondary-container: '#714b00'
  tertiary: '#492502'
  on-tertiary: '#ffffff'
  tertiary-container: '#643b15'
  on-tertiary-container: '#e0a677'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cbead4'
  primary-fixed-dim: '#afceb9'
  on-primary-fixed: '#052013'
  on-primary-fixed-variant: '#314d3c'
  secondary-fixed: '#ffddb2'
  secondary-fixed-dim: '#feba51'
  on-secondary-fixed: '#291800'
  on-secondary-fixed-variant: '#624000'
  tertiary-fixed: '#ffdcc3'
  tertiary-fixed-dim: '#f7ba8a'
  on-tertiary-fixed: '#2e1500'
  on-tertiary-fixed-variant: '#663d17'
  background: '#fff8ef'
  on-background: '#1e1b14'
  surface-variant: '#e8e2d6'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 60px
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 42px
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 42px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 30px
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '700'
    lineHeight: 20px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: 18px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-mobile: 0.75rem
  margin: 2.5rem
  margin-mobile: 1rem
  space-xs: 0.375rem
  space-sm: 0.75rem
  space-md: 1.25rem
  space-lg: 2rem
  space-xl: 3.5rem
---

## Brand & Style

This design system embodies the warmth, aroma, and artisanal craftsmanship of a premium bakery and ovenhouse. It caters to food enthusiasts seeking genuine Levantine and Eastern pastries, fresh manakish, and authentic bakery items. 

The visual style blends **Organic Warmth** with **Modern Culinary Editorial**:
- **Homely & Appetite-Inducing:** Tactile, natural textures and comforting, golden tones create an intuitive emotional connection to woodfired ovens and hand-kneaded dough.
- **Airy & Uncluttered:** Generous negative space balances rich culinary photography without sensory overload, distinguishing the experience from typical fast-food aggregator layouts.
- **RTL-Native Ergonomics:** Built from the foundation up for Arabic typography and reading habits, prioritizing frictionless conversion to WhatsApp-based ordering.

## Colors

The palette draws directly from natural ovenhouse ingredients: deep wild thyme (za'atar) and olive groves, toasted golden saffron crusts, and warm stone-milled wheat flour.

- **Deep Olive (#2F4A3A):** Anchors navigation, critical brand tags, and foundational structural elements. Expresses authentic heritage and agricultural richness.
- **Golden Saffron (#E2A23B):** Reserved for primary interactive touchpoints, conversion buttons, order triggers, and active badges. Evokes warmth, buttered crusts, and instant engagement.
- **Cream Background (#F6EFE3):** The all-encompassing canvas color. Replaces sterile digital white with a soothing, flour-dusted stone backdrop.
- **Charcoal Ink (#222222):** Delivers sharp, accessible contrast for typography against cream and golden surfaces.
- **Oven Toast Accent (#764A23):** Used for subtle borders, secondary labels, and descriptive culinary notes.

## Typography

The design system maps standard font assignments directly to **Readex Pro** in Arabic-first environments, paired with modern geometric sans characteristics for Latin glyphs.

- **Weight Hierarchy:** Headlines prioritize Bold (`700`) and ExtraBold (`800`) to anchor culinary titles against light backgrounds. Body copy adheres to Regular (`400`) and Medium (`500`) with generous line-height to maintain comfortable eye tracking across Arabic glyphs.
- **RTL Fluidity:** Arabic numerals and Arabic diacritics maintain proportional metric scaling without baseline distortion.
- **Action Labels:** Compact, punchy weights (`600` and `700`) provide instant legibility inside WhatsApp conversion triggers and menu category filters.

## Layout & Spacing

A structured fluid layout provides consistent breathing room across all viewports, ensuring content never feels cramped or overly dense.

- **Desktop (1024px+):** 12-column fluid grid system bounded by `margin: 2.5rem` with `gutter: 1.25rem`. Hero layouts split cleanly 50/50 between prominent bakery imagery and typography. Menu catalog adheres to a responsive 3-column or 4-column layout.
- **Mobile (320px - 767px):** 4-column responsive grid with `margin-mobile: 1rem` and `gutter-mobile: 0.75rem`. Item listings switch smoothly into single-column or comfortable 2-column cards.
- **Bottom Clearance Rule:** On mobile viewports, the bottom layout includes mandatory padding (`space-xl` + 56px) to keep content unblocked by the persistent WhatsApp quick-order bar.

## Elevation & Depth

Visual hierarchy uses warm, sun-kissed tonal layers combined with diffused ambient shadows rather than stark digital drop shadows.

- **Tonal Base Layer:** The `#F6EFE3` canvas sits at base level. Content containers and product cards rely on pure white (`#FFFFFF`) or tinted ivory (`#FDFCFA`) cards to emerge gently above the table.
- **Soft Ambient Bloom:** Card shadows carry a warm earthy tint: `0 8px 24px -4px rgba(47, 74, 58, 0.07), 0 2px 6px -1px rgba(118, 74, 35, 0.04)`.
- **Active & Sticky Elevation:** Floating WhatsApp order buttons and persistent bottom bars utilize an elevated golden bloom: `0 12px 32px -4px rgba(226, 162, 59, 0.35)`.
- **Low-Contrast Borders:** Subtle borders use low-opacity olive tone (`rgba(47, 74, 58, 0.08)`) to maintain clean structure without sharp geometric harshness.

## Shapes

The shape system draws from the organic contours of freshly baked dough and traditional round hearth stones.

- **Default Element Radius:** `0.5rem` (8px) on inputs, thumbnail enclosures, and secondary containers.
- **Card & Large Container Radius (`rounded-lg`):** `1rem` (16px) for item cards, image wrappers, and informational blocks.
- **Pill & Interaction Elements (`rounded-xl` / Fully Rounded):** Filter category pills, hero badges, and direct conversion action buttons utilize complete pill radius (`9999px`) to invite natural touch engagement on mobile devices.

## Components

### Buttons
- **Primary Order Button (WhatsApp Conversion):** Background `#E2A23B` with `#222222` or deep olive text, fully rounded pill shape (`9999px`), bold label font. Accompanied by the authentic WhatsApp glyph on the leading side (right in RTL).
- **Secondary Action Button:** Deep olive outline (`#2F4A3A`) over transparent background, transitioning to soft cream fill on hover.
- **Persistent Mobile Order Bar:** Fixed bottom bar floating over the viewport with `margin: 1rem`, containing product summary and an instant "Order via WhatsApp" button pre-filled with cart selections.

### Category Chips & Filters
- **Default State:** Transparent or soft cream background with subtle olive border (`rgba(47, 74, 58, 0.12)`), text in `#222222`.
- **Active State:** Solid Deep Olive (`#2F4A3A`) background with warm cream text (`#F6EFE3`) and pill contour.

### Food & Item Cards
- **Card Container:** `#FFFFFF` background with `1rem` corner rounding, warm ambient shadow, and clean vertical stacking.
- **Card Imagery:** 4:3 or 1:1 aspect ratio with natural top lighting showcasing golden pastry crusts, za'atar textures, and steam.
- **Meta Block:** Item title in bold `#222222`, appetizing one-line culinary description in muted olive, clear bold price tag, and an integrated quick-add or instant order button.

### Form Inputs & Search
- **Field Styling:** Background `#FFFFFF`, border `1.5px solid rgba(47, 74, 58, 0.15)`, text `#222222`, placeholder `#764A23` at 50% opacity.
- **Focus State:** Border shifts cleanly to `#E2A23B` with an ambient golden glow ring (`3px rgba(226, 162, 59, 0.2)`).

### Branch & Info Badges
- **Status Chips:** Light olive wash container (`rgba(47, 74, 58, 0.08)`) with deep olive text for branch hours and oven fresh schedules.