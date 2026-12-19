# Kumamoto — A No-Rush Weekend Guide

A one-page, responsive editorial travel guide for **Kumamoto & Mt. Aso, Japan**, designed for **first-time weekend visitors**. Built for the Beyontrix Website Development Internship Round 2 challenge.

## Tech Stack
- **HTML5** (semantic markup)
- **CSS3** (custom properties, CSS Grid, Flexbox, responsive `clamp()` type scale, gradient scrim, transitions)
- **Vanilla JavaScript** (`requestAnimationFrame` scroll parallax + `IntersectionObserver` reveal, respecting `prefers-reduced-motion`)
- **Typography:** [Satoshi](https://www.fontshare.com/fonts/satoshi) via Fontshare CDN

Zero frameworks, zero build step, fast initial load.

## Design Decisions
- **Layered parallax hero:** `Hero-bg.jpg` (caldera & clouds), the `Mt. Aso / KUMAMOTO` display headline, and `Hero-fg.png` (exact `2400×1594` transparent cutout of the volcanic cone and pine trees) are stacked at the same aspect ratio with `object-fit: cover; object-position: center bottom`. On scroll, the headline glides gently behind the volcano cone while a bottom transparent-to-70%-black scrim keeps the `Explore Highlights ↓` CTA crisp and high-contrast.
- **Alternating editorial highlights:** Three balanced destinations—**Kumamoto Castle**, **Suizenji Jojuen Garden**, and **Kurokawa Onsen**—alternate image/text sides on desktop and collapse cleanly to image-on-top stacks down to `375px` mobile.
- **Scannable practical tips:** Each highlight separates its audience-specific tip into a tinted callout with a forest-green left border so first-time visitors can scan opening hours, transit, and planning notes at a glance.

## File Structure
```text
├── index.html          # Main one-page layout
├── styles.css          # Design tokens, hero stack, highlights & responsive rules
├── script.js           # Subtle hero scroll parallax & scroll-reveal animation
├── Hero-bg.jpg         # Mt. Aso caldera background (2400×1594)
├── Hero-fg.png         # Foreground volcano & pines cutout (2400×1594)
├── castle.jpg          # Kumamoto Castle & Josaien photo
├── garden.jpg          # Suizenji Jojuen Garden photo
├── hotsprings.avif     # Kurokawa Onsen photo
└── README.md
```

## Run Locally
Open `index.html` directly in your browser, or serve the folder with any static server:
```bash
npx serve .
```

## Credits
- **Typography:** Satoshi (Fontshare)
- **Photography:** Unsplash & Pexels
