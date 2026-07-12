---
name: Kindred Pet
colors:
  surface: '#f8f9ff'
  surface-dim: '#d1dbec'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dfe9fa'
  surface-container-highest: '#d9e3f4'
  on-surface: '#121c28'
  on-surface-variant: '#4e4449'
  inverse-surface: '#27313e'
  inverse-on-surface: '#eaf1ff'
  outline: '#807479'
  outline-variant: '#d1c3c9'
  surface-tint: '#765469'
  primary: '#765469'
  on-primary: '#ffffff'
  primary-container: '#fbcfe8'
  on-primary-container: '#78566b'
  inverse-primary: '#e5bad3'
  secondary: '#45607e'
  on-secondary: '#ffffff'
  secondary-container: '#c1dcff'
  on-secondary-container: '#46617f'
  tertiary: '#4953bc'
  on-tertiary: '#ffffff'
  tertiary-container: '#d6d8ff'
  on-tertiary-container: '#4a55bd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffd8ed'
  primary-fixed-dim: '#e5bad3'
  on-primary-fixed: '#2c1325'
  on-primary-fixed-variant: '#5c3d51'
  secondary-fixed: '#d0e4ff'
  secondary-fixed-dim: '#adc9eb'
  on-secondary-fixed: '#001d35'
  on-secondary-fixed-variant: '#2d4965'
  tertiary-fixed: '#e0e0ff'
  tertiary-fixed-dim: '#bdc2ff'
  on-tertiary-fixed: '#000767'
  on-tertiary-fixed-variant: '#2f3aa3'
  background: '#f8f9ff'
  on-background: '#121c28'
  surface-variant: '#d9e3f4'
typography:
  headline-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Be Vietnam Pro
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Be Vietnam Pro
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Be Vietnam Pro
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Be Vietnam Pro
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 24px
  gutter: 16px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style
The design system centers on a brand personality that is caring, organized, and reliable. It is designed to alleviate the stress of pet ownership by providing a calm, structured environment for health tracking and vaccine scheduling. 

The aesthetic is **Modern Minimalist with a Soft Touch**, prioritizing high legibility and a welcoming atmosphere. By utilizing generous whitespace and a gentle color palette, the UI feels approachable rather than clinical. The emotional response should be one of "gentle competence"—users should feel that their pet's health is in safe, organized hands.

## Colors
The palette is built on a foundation of clean white backgrounds to ensure a sense of hygiene and clarity. 

- **Primary Accent (Soft Pink):** Used for nurturing actions, female pet profiles, and wellness highlights.
- **Secondary Accent (Soft Blue):** Used for medical records, male pet profiles, and vaccine-related categories.
- **Tertiary (Indigo):** Reserved for high-priority calls to action and critical reminders to ensure they stand out against the pastel accents.
- **Neutrals:** Text is rendered in soft grays rather than pure black to maintain the gentle aesthetic while ensuring high legibility.

## Typography
This design system uses **Be Vietnam Pro** to provide excellent support for both Latin and Vietnamese characters while maintaining a friendly, contemporary feel. Its open counters and slightly rounded terminals mirror the soft visual language of the brand.

- **Headlines:** Use Bold weights with slight negative letter spacing for a modern, "chunky" look that feels sturdy.
- **Body:** Use Regular weights with generous line heights to ensure long medical descriptions or instructions remain easy to read.
- **Labels:** Use SemiBold or Medium weights in smaller sizes for clear categorization within pet profiles and timelines.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a heavy emphasis on "Safe Zones." 

- **Desktop:** 12-column grid with 24px gutters. A fixed-width navigation sidebar (280px) sits to the left, while the main content area expands.
- **Tablet:** 8-column grid with 16px gutters. The sidebar collapses into a bottom navigation bar or a hamburger menu.
- **Mobile:** 4-column grid with 16px margins. Content is strictly stacked vertically to prioritize focus on one pet or one reminder at a time.

Spacing follows an 8px rhythmic scale. Use `stack-lg` to separate major sections like "Pet Overview" and "Upcoming Appointments."

## Elevation & Depth
To achieve a "friendly and elevated" feel, this design system avoids harsh borders. Instead, it uses **Ambient Shadows** to create depth.

- **Level 1 (Base Cards):** Used for pet profile cards and list items. 0px x, 4px y, 20px blur, with a 5% black opacity tinted with the primary or secondary color.
- **Level 2 (Modals/Popovers):** Used for adding a new vaccine or pet. 0px x, 10px y, 30px blur, 10% black opacity.
- **Interactive States:** On hover, cards should slightly lift (increase Y-offset and blur) to provide tactile feedback without looking aggressive.

## Shapes
The shape language is defined by high-radius curves to evoke a sense of softness and safety.

- **Standard Elements:** Buttons and input fields use a 0.5rem (8px) radius.
- **Containers:** Pet profile cards and timeline blocks use `rounded-xl` (1.5rem / 24px) to create a "pillowy" look that feels inviting.
- **Avatars:** Pet photos should always be contained within a circular mask or a very high-radius squircle.

## Components

- **Pet Profile Cards:** These are the primary interface elements. They feature a large avatar, the pet's name in `headline-md`, and a soft-colored background (Pink or Blue) depending on the pet's profile.
- **Timeline/Calendar:** Use a vertical "trail" line in soft gray. Completed vaccines use a checkmark icon with a Soft Blue background; upcoming ones use an outline style.
- **Buttons:** 
  - *Primary:* Solid Indigo with white text for "Add Pet" or "Confirm."
  - *Secondary:* Soft Pink or Soft Blue backgrounds with darker text for "Edit" or "View Details."
- **Input Fields:** Use a subtle 1px gray-200 border. On focus, the border should transition to a 2px Soft Blue glow with a matching ambient shadow.
- **Chips:** Small, high-radius (pill-shaped) labels used for "Overdue," "Upcoming," or "Completed" status. Use high-contrast text against very pale versions of the status color.
- **Navigation Sidebar:** Clean white background with a subtle right-hand border. Active states are indicated by a vertical "pill" indicator in the primary accent color.