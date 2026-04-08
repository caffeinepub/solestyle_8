# Design Brief

## Tone & Purpose
Premium luxury e-commerce for athletic footwear. Minimal, bold, and refined like Nike/Adidas. Dark-dominant aesthetic with high contrast and strategic electric accents. Commanding visual hierarchy through large typography and clean geometry.

## Visual Differentiation
Electric red-orange accent color (#FF3D00 equivalent) used sparingly but prominently on all promotional elements (discount badges, deal highlights, CTAs). Sharp geometric corners with minimal radius. Sophisticated dark theme with subtle elevation through carefully controlled shadows.

## Color Palette

| Name | Light | Dark | Usage |
|------|-------|------|-------|
| Background | 0.99 0 0 | 0.12 0 0 | Primary page background |
| Foreground | 0.15 0 0 | 0.96 0 0 | Primary text, maximum contrast |
| Card | 0.95 0 0 | 0.16 0 0 | Product cards, elevated surfaces |
| Primary | 0.25 0 0 | 0.15 0 0 | Navigation, primary actions |
| Accent | 0.58 0.26 27 | 0.62 0.28 30 | Discount badges, highlights, CTAs |
| Secondary | 0.88 0 0 | 0.24 0 0 | Supporting UI elements |
| Muted | 0.92 0 0 | 0.22 0 0 | Disabled states, placeholders |
| Border | 0.88 0 0 | 0.26 0 0 | Subtle dividers and edges |

## Typography

| Tier | Font | Size | Weight | Usage |
|------|------|------|--------|-------|
| Display XL | GeneralSans | 48px | 700 | Hero headlines, "DEALS OF THE DAY" |
| Display LG | GeneralSans | 36px | 700 | Section titles, product names |
| Display MD | GeneralSans | 30px | 700 | Card titles, secondary headlines |
| Body | DMSans | 16px | 400 | Descriptive text, product details |
| Small | DMSans | 14px | 400 | Secondary labels, metadata |
| Mono | GeistMono | 14px | 500 | Prices, technical specs |

## Structural Zones

| Zone | Background | Border | Treatment |
|------|-----------|--------|-----------|
| Header/Nav | Primary with muted surface | Bottom border, muted | Sticky, elevated, clear hierarchy |
| Hero Carousel | Dark background with image overlay | None | Full-width, accent badge overlays |
| Product Grid | Background | None | Card-based with subtle gap spacing |
| Product Card | Card with hover elevation | Subtle border | Shadow on hover, accent badge overlay |
| Footer | Muted background | Top border, subtle | Secondary foreground text |

## Component Patterns
- **Buttons**: Primary (dark background, white text), Secondary (border outline), Accent (electric red-orange background)
- **Badges**: "DEALS OF THE DAY", "-40% OFF" in accent color with bold caps
- **Cards**: Minimal radius (4-8px), subtle shadow at rest, elevated shadow on hover
- **Availability Tag**: "In Stock" (success green) / "Out of Stock" (muted) with clear typography

## Motion & Transitions
- Smooth default transition (0.3s cubic-bezier)
- Hover effects on products: scale 1.02x with elevated shadow
- Fade-in animations for lazy-loaded content
- Slide-up for product details panels

## Accessibility
- Foreground-to-background contrast: 11:1 (dark mode), 7:1 (light mode)
- All interactive elements keyboard navigable
- Focus states use ring token with visible border
- Text sizes minimum 14px body, 16px interactive elements

## Signature Detail
Discount badges rendered with absolute positioning and 45-degree rotation in top-right corner of product cards, filled with electric accent color and bold uppercase text. Creates a premium, premium retail feeling reminiscent of luxury brand campaigns.
