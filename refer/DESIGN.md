---
name: Emerald Sovereign
colors:
  surface: '#f8faf4'
  surface-dim: '#d8dbd5'
  surface-bright: '#f8faf4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4ee'
  surface-container: '#ecefe8'
  surface-container-high: '#e6e9e3'
  surface-container-highest: '#e1e3dd'
  on-surface: '#191d19'
  on-surface-variant: '#404941'
  inverse-surface: '#2e312d'
  inverse-on-surface: '#eff2eb'
  outline: '#707970'
  outline-variant: '#c0c9be'
  surface-tint: '#2a6a3f'
  primary: '#003215'
  on-primary: '#ffffff'
  primary-container: '#004b23'
  on-primary-container: '#79bb87'
  inverse-primary: '#93d6a0'
  secondary: '#56642b'
  on-secondary: '#ffffff'
  secondary-container: '#d6e7a1'
  on-secondary-container: '#5a682f'
  tertiary: '#1c2c39'
  on-tertiary: '#ffffff'
  tertiary-container: '#324250'
  on-tertiary-container: '#9eaebf'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#aef2bb'
  primary-fixed-dim: '#93d6a0'
  on-primary-fixed: '#00210c'
  on-primary-fixed-variant: '#0b5229'
  secondary-fixed: '#d9eaa3'
  secondary-fixed-dim: '#bdce89'
  on-secondary-fixed: '#161f00'
  on-secondary-fixed-variant: '#3e4c16'
  tertiary-fixed: '#d4e4f6'
  tertiary-fixed-dim: '#b8c8da'
  on-tertiary-fixed: '#0d1d2a'
  on-tertiary-fixed-variant: '#394857'
  background: '#f8faf4'
  on-background: '#191d19'
  surface-variant: '#e1e3dd'
typography:
  h1:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Noto Serif
    fontSize: 36px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Noto Serif
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.1em
  button:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
  section-gap: 120px
---

## Brand & Style

This design system is built upon a "Contemporary Heritage" aesthetic. It balances the rugged, organic beauty of the Irish landscape with a polished, editorial sophistication. The brand personality is authoritative yet welcoming, designed to bridge the gap between high-level diplomatic travel requirements and the aspirational desires of luxury tourists.

The visual style follows a **Minimalist-Modern** approach with **Tactile** influences. It utilizes expansive white space to denote premium quality, layered with high-fidelity photography that captures the atmospheric depths of Ireland. Navigation is intuitive and rhythmic, favoring clarity and understated elegance over loud visual effects. The overall impression should be one of "Quiet Luxury"—reliable, timeless, and meticulously curated.

## Colors

The palette is rooted in the natural tones of the Irish coast and countryside. 

- **Deep Shamrock Green** serves as the primary anchor, used for headers, primary actions, and brand identification to signal stability and heritage.
- **Soft Moss Green** acts as a secondary tonal variant for subtle backgrounds or success states, softening the visual weight.
- **Slate Grey** provides a sophisticated neutral for secondary text and borders, mimicking the limestone cliffs and misty skies.
- **Warm Gold** is used sparingly as a high-end accent for call-to-actions, premium membership badges, and decorative flourishes that suggest a "Royal" tier of service.
- **Clean White and Off-White** backgrounds ensure the interface feels breathable and modern, allowing high-quality imagery to provide the primary "color" of the experience.

## Typography

This design system employs a pairing of **Noto Serif** and **Plus Jakarta Sans** to communicate its dual identity. 

- **Headings (Noto Serif):** Used for all major headlines to evoke the feel of a classic broadsheet or a luxury travel magazine. It establishes immediate trust and an intellectual, authoritative tone.
- **Body & Interface (Plus Jakarta Sans):** Selected for its modern, friendly, and highly legible character. It ensures that complex itineraries and booking forms remain approachable and easy to navigate.
- **Hierarchy:** Use tight leading for headlines to create impact, and generous line height for body text to ensure readability for longer travel descriptions. Upper-case labels with increased letter spacing should be used for small metadata and category tags to maintain an organized, systematic feel.

## Layout & Spacing

The layout philosophy follows a **Fixed-Width Centered Grid** for desktop to maintain a boutique, editorial feel, while transitioning to a flexible fluid model for smaller breakpoints.

- **Grid:** A 12-column grid system is used with generous 24px gutters. This allows for diverse content compositions—such as offset imagery and overlapping text—without sacrificing structural integrity.
- **Rhythm:** An 8px base unit drives all padding and margin decisions. 
- **White Space:** Intentional "breathing room" is a core component. Section gaps are intentionally large (120px+) to distinguish different travel packages or editorial stories, reinforcing the premium nature of the service.

## Elevation & Depth

Hierarchy is established through **Tonal Layering** and **Ambient Shadows** rather than heavy borders.

- **Depth levels:** Surfaces use very soft, diffused shadows with a slight Deep Shamrock Green tint (#004B23 at 5-10% opacity) to make them feel integrated with the brand.
- **Glassmorphism:** Navigation bars and image overlays should utilize a backdrop blur (20px) with a semi-transparent white tint. This creates a "misty" effect reminiscent of Irish weather while maintaining legibility.
- **Interactive States:** Elements should subtly lift on hover using a slightly larger shadow radius and a tiny scale increase (1.02x), providing a tactile, responsive feel for the user.

## Shapes

The shape language is organic and approachable.

- **Corner Radius:** A standard radius of 0.5rem (8px) is applied to most UI components (buttons, input fields). 
- **Cards & Large Containers:** A more pronounced `rounded-lg` (16px) or `rounded-xl` (24px) is used for travel destination cards and modal containers. This softens the formal nature of the serif typography and makes the interface feel more inviting to tourists.
- **Imagery:** Photos should always feature rounded corners to match the UI elements, avoiding sharp, clinical edges.

## Components

- **Buttons:** Primary buttons use Deep Shamrock Green with white text. Premium or "Book Now" buttons may use the Warm Gold accent with dark text. All buttons feature a 0.5rem radius and medium font weight.
- **Cards:** Travel destination cards utilize high-quality imagery as the background or top-half, with a white content area below. They should include a subtle ambient shadow and a 16px corner radius.
- **Input Fields:** Search and booking fields use a 1px Slate Grey border that thickens and turns Deep Shamrock Green on focus. Backgrounds should be pure white.
- **Chips/Tags:** Used for "Best Seller," "Eco-Certified," or "Luxury Tier." These should be small, capitalized, and use Soft Moss Green or Slate Grey backgrounds with low-contrast text.
- **Navigation:** The top-tier navigation is clean and minimalist, using Plus Jakarta Sans. Active states are indicated by a subtle gold underline or a Shamrock Green weight change.
- **Itinerary Timeline:** A custom vertical line component using the Slate Grey color, with Shamrock Green dots representing stops along the Irish journey.