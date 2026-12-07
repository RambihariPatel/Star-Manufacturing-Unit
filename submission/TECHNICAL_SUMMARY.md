# Technical Summary — Star Manufacturing Unit India Landing Page

## Component Architecture
The application is built with React 18 and Vite 6 using semantic HTML5 landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`) and modular, reusable components under `src/components/`:

- `Header` (`src/components/Header/Header.jsx`): Displays the brand star emblem (`/assets/logo.svg`), company lockup (`STAR MANUFACTURING / UNIT INDIA`), and primary anchor navigation (`#home`, `#capabilities`, `#contact`). Stacks cleanly on mobile and aligns horizontally at `>= 768px`.
- `Hero` (`src/components/Hero/Hero.jsx`): Section `#home` containing the eyebrow label, main `<h1>` display heading (`Precision built. Reliability delivered.`), lead summary, `#capabilities` CTA button (`44px` min-height), and `/assets/workcell.svg` illustration with explicit dimensions (`600x420`) and alt text (`"Illustrated industrial machining and control workcell."`).
- `Capabilities` (`src/components/Capabilities/Capabilities.jsx`): Section `#capabilities` rendering the three capability cards (`01 Precision machining`, `02 Fabrication`, `03 Quality inspection`) from centralized data in `src/data/siteContent.js`.
- `Contact` (`src/components/Contact/Contact.jsx`): Section `#contact` with high-contrast `#142D3B` surface, `#81D5C6` eyebrow, project preparation guidance, and an `#E8A64B` CTA linking to the bundled `./inquiry.html` checklist page.
- `Footer` (`src/components/Footer/Footer.jsx`): Displays the brand name, tagline, and repeat section anchor navigation (`Home / Capabilities / Contact`).
- `App` (`src/App.jsx`): Composes a keyboard-accessible skip link (`Skip to main content`), `Header`, `<main id="main-content">`, and `Footer`.

## CSS Tokens & Styling Approach
- All design tokens from `CONTENT_AND_DESIGN.txt` and the supplied design references are defined in `src/styles/tokens.css` as CSS custom properties (`--color-navy`, `--color-teal`, `--color-pale`, `--color-muted`, `--color-amber`, `--color-white`, `--font-sans`, `--gutter`, `--max-content-width`, `--card-gap`, `--radius-card`, `--cta-height`).
- Base resets, typography, `:focus-visible` outlines (`3px solid var(--color-amber)`), `.skipLink`, and `.container` are defined in `src/styles/global.css`.
- Component styling uses CSS Modules (`*.module.css`) with zero hardcoded inline `style` attributes in JSX or HTML.

## Mobile-First Responsive Strategy
- **375px (base mobile)**: `20px` horizontal gutters, stacked header navigation, `32px` hero `<h1>`, hero illustration placed below copy, and single-column capability cards displaying `01 / Precision machining` inline.
- **768px (`min-width: 48rem`)**: `40px` horizontal gutters, horizontal header bar, `46px` hero `<h1>`, hero illustration still stacked below copy per specification, and a 3-column capability card grid (`gap: 16px`) with stacked teal index numbers above card titles.
- **1024px (`min-width: 64rem`)**: Side-by-side two-column hero grid (`1.1fr / 0.9fr`) keeping the `46px` heading unclipped alongside the workcell illustration.
- **1440px (`min-width: 75rem`)**: Centered `1200px` max content container (`--max-content-width`) with `35rem` (`560px`) illustration column matching the desktop design reference.
