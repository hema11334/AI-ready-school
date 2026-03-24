# Figma Guide: AI Ready School Homepage

This file is a Figma-ready handoff for the homepage redesign already built in code. It is designed to help recreate the same vision quickly in Figma for submission.

## Goal

Create a high-fidelity homepage mockup that matches the built direction:

- Cleaner navigation
- Stronger hero hierarchy
- Structured product overview
- Clear CTA flow for school leaders
- Polished dark AI/edtech visual system

The primary audience is a school principal, academic head, or decision-maker comparing vendors.

## Suggested Figma File Structure

Use 1 page with these sections:

1. `Cover`
2. `Styles`
3. `Components`
4. `Desktop Homepage`
5. `Mobile Homepage`

## Frame Setup

### Desktop

- Frame width: `1440`
- Use a centered content container: `max width 1200`
- Outer margins: `120`
- 12-column grid
- Gutter: `24`
- Margin: `120`

### Tablet

- Frame width: `1024`
- 8-column grid
- Margin: `48`
- Gutter: `20`

### Mobile

- Frame width: `390`
- 4-column grid
- Margin: `20`
- Gutter: `16`

## Design Direction

Tone:
- premium
- futuristic
- trustworthy
- school-friendly, not intimidating

Visual approach:
- dark navy background
- glassmorphism panels
- cyan and violet glow accents
- large type for headline authority
- restrained but polished animation cues

## Color Styles

Create these as Figma color styles:

- `Background / Base`: `#030014`
- `Text / Primary`: `#F8FAFC`
- `Text / Secondary`: `#9CA3AF`
- `Brand / Primary`: `#00F0FF`
- `Brand / Accent`: `#FF007F`
- `Surface / Glass`: `rgba(255,255,255,0.05)`
- `Border / Subtle`: `rgba(255,255,255,0.10)`
- `Glow / Cyan`: `rgba(0,240,255,0.30)`
- `Glow / Pink`: `rgba(255,0,127,0.20)`

Suggested gradients:

- `Hero Text Gradient`: `#00F0FF -> #A855F7 -> #FF007F`
- `Section Glow Left`: cyan at low opacity
- `Section Glow Right`: pink at low opacity

## Typography Styles

Use `Inter`.

Create these text styles:

- `Display / Hero`: 72, Bold, 110% line height
- `Heading / Section`: 48, Bold, 115%
- `Heading / Card`: 24, Bold, 120%
- `Body / Large`: 20, Regular, 160%
- `Body / Default`: 16, Regular, 160%
- `Label / Small`: 12, SemiBold, uppercase, wide tracking
- `Button / Primary`: 16, Bold
- `Button / Secondary`: 16, Medium

## Spacing System

Use an 8px base system:

- `8`
- `12`
- `16`
- `24`
- `32`
- `48`
- `64`
- `96`
- `120`

## Components To Build In Figma

Create reusable components for:

1. `Navbar`
2. `Primary Button`
3. `Secondary Button`
4. `Section Label Pill`
5. `Product Card`
6. `Platform Hub Card`
7. `Testimonial Card`
8. `Footer Link Column`

## Homepage Section Order

### 1. Navbar

Content:

- Logo: `AI Ready School`
- Links: `Ecosystem`, `Philosophy`, `Testimonials`
- Secondary CTA: `Sign In`
- Primary CTA: `Book a Free Demo`

Design notes:

- Fixed transparent nav
- Very subtle blur
- Stronger emphasis on the demo CTA
- Plenty of horizontal breathing room

### 2. Hero

Headline:

`Master Every Subject. Master the Future.`

Supporting copy:

`Your personal AI companion for homework, creative projects, and the skills that matter. Not just a tool — it's your unfair advantage to stay ahead of the curve.`

Actions:

- `Get Started Now`
- `Explore Your Tools`

Design notes:

- Keep the hero centered
- Add 2–3 blurred radial glows in the background
- Headline must dominate the screen
- Supporting paragraph should be narrower and easy to scan
- Buttons should sit on one row on desktop and stack on mobile

### 3. Product Overview

Section heading:

`A Full AI Ecosystem. Built for Your Success.`

Cards:

- `Cypher`
- `Morpheus`
- `Zion`
- `NEO`
- `Matrix`

Each card should include:

- product name
- short descriptor
- 2–3 line summary
- visual icon or symbol

Design notes:

- Use a card grid, not stacked text links
- Cards should feel distinct but consistent
- Strong visual hierarchy between product name and description

### 4. Our AI Platform

Cards:

- `Learning Hub`
- `Creative Hub`
- `Project Hub`
- `Research Hub`

Design notes:

- Keep these cards simpler than the main product cards
- This section should feel like a supporting ecosystem layer

### 5. Testimonials

Heading:

`Loved by Teachers & Students`

Design notes:

- Avoid long walls of text
- Use 3–4 quote cards
- Show role and name clearly
- Keep quotes short and scannable

### 6. Bottom CTA

Heading:

`Ready to lead the AI era?`

Supporting copy:

`Join the 10,000+ top schools already using AI Ready School to rethink education.`

CTA:

- `Schedule a Strategy Call`

Design notes:

- Strong separation from the rest of the page
- Use a gradient or glow background
- Single clear CTA

### 7. Footer

Columns:

- `AI Ready School`
- `Our AI Platform`
- `Other Links`
- `Quick Access`

Keep the footer content aligned to the built version in code.

## Recommended Auto Layout Setup

For fast Figma building:

- Every section: vertical auto layout
- Navbar: horizontal auto layout with `space between`
- Hero content group: vertical auto layout, centered
- Buttons: horizontal auto layout on desktop, vertical on mobile
- Card grids: use layout grid for placement, auto layout inside cards

## Effects

Use these consistently:

- Card blur: `background blur 16–20`
- Card fill: `white 5%`
- Border: `white 10%`
- Soft shadow: low opacity, large blur
- Hero glow: large radial blur at 20–30% opacity

Do not overuse heavy shadows or too many different gradients.

## What To Show In The Figma Submission

At minimum, include:

1. Desktop homepage
2. Mobile homepage
3. Component strip for nav/buttons/cards

Optional but helpful:

4. color styles page
5. text styles page
6. notes on what was prioritized due to time limit

## Suggested Cover Frame

Title:

`AI Ready School - Homepage Redesign`

Subtitle:

`UI/UX Design Assessment | Navigation, Hero, Product Overview, CTA`

Small note:

`Focused on clarity, trust, and decision-making for school leaders`

## Submission Note You Can Reuse

You can paste something like this into your README or submission:

`I focused on the navigation, hero, and product overview first because those are the most important trust and conversion sections for a school leader visiting the homepage. The redesign simplifies decision-making, gives the five core products stronger structure, and creates clearer CTA hierarchy. If I had more time, I would deepen the testimonial system, add stronger ROI storytelling, and refine accessibility and micro-interactions further.`

## Fastest Way To Build This In Figma

1. Create the desktop frame at `1440`.
2. Build the navbar as a reusable component.
3. Build the hero block with centered auto layout.
4. Build one product card, then duplicate it 5 times.
5. Build one platform card, then duplicate it 4 times.
6. Build one testimonial card, then duplicate it 4 times.
7. Add CTA and footer.
8. Duplicate the whole page into a mobile frame and simplify spacing and stacking.

## Important

Do not redesign everything from scratch in Figma if your code already captures the intended direction. The Figma file only needs to clearly show the thinking, hierarchy, and design system behind the build.
