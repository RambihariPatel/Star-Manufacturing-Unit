# Testing Checklist — Star Manufacturing Unit India

- **Browser / Runtime**: Headless Chromium 154 (`Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/154.0.0.0 Safari/537.36`) via Playwright against `npm run preview` (`http://localhost:4173`)
- **Date**: 2026-12-07

## Verification Results

- **375px (375x812): layout, overflow, navigation, CTA** — **PASS**
  - `scrollWidth === innerWidth` (`375 === 375`, zero horizontal overflow).
  - Header stacks brand and wrapped navigation (`Home`, `Capabilities`, `Contact`).
  - Hero `<h1>` is `32px`, illustration renders below copy (`top=405.0` vs copy `top=140.0`), capability cards stack vertically, and both CTAs measure `44px` height.
- **768px (768x1024): layout, overflow, navigation, CTA** — **PASS**
  - `scrollWidth === innerWidth` (`768 === 768`, zero horizontal overflow).
  - Horizontal header bar, hero `<h1>` `46px`, illustration below copy (`top=416.6` vs copy `top=116.0`), 3-column capability card grid (`top=1068.2` for all 3 cards, width `218.7px` each).
- **1024px (1024x768): layout, overflow, navigation, CTA** — **PASS**
  - `scrollWidth === innerWidth` (`1024 === 1024`, zero horizontal overflow).
  - Hero switches to side-by-side layout (`copy top=124.7`, `img top=120.0`) with no text clipping or overlap; 3-column capability cards (`304px` wide each).
- **1440px (1440x900): layout, overflow, navigation, CTA** — **PASS**
  - `scrollWidth === innerWidth` (`1440 === 1440`, zero horizontal overflow).
  - Content aligns within `1200px` centered container (`cards left=120.0, 525.3, 930.7`, width `389.3px` each).
- **Keyboard: Tab order, visible focus, Enter activation** — **PASS**
  - Tab sequence progresses cleanly: `Skip to main content` -> Brand `#home` -> `Home` -> `Capabilities` -> `Contact` -> `Explore capabilities` -> `Inquiry checklist` -> Footer `Home` -> Footer `Capabilities` -> Footer `Contact`.
  - Every focusable link displays a `3px solid` focus outline (`:focus-visible`).
  - Pressing `Enter` on `Return to contact section` inside `inquiry.html` navigated back to `http://localhost:4173/#contact`.
- **All navigation anchors, bundled inquiry page and return link** — **PASS**
  - Header `#capabilities`, `#contact`, `#home` anchors updated URL hash as expected.
  - Contact CTA opened `/inquiry.html` (`<h1>Manufacturing inquiry checklist</h1>`), and the return link returned to `/#contact`.
- **Images load and meaningful alt text** — **PASS**
  - `/assets/logo.svg`: `complete=true`, `naturalWidth=44`, `alt="Star Manufacturing Unit India star emblem"`.
  - `/assets/workcell.svg`: `complete=true`, `naturalWidth=600`, `alt="Illustrated industrial machining and control workcell."`.
- **Console: no errors** — **PASS**
  - `console_errors: []`, `page_errors: []` across all four viewports and navigation checks.
- **`npm run build` and `npm run preview`** — **PASS**
  - `vite build` transformed 35 modules and generated `dist/` (`dist/index.html`, `dist/assets/index-DP1jQCqB.css`, `dist/assets/index-CN-S7g9o.js`) in `761ms`.
  - `vite preview` served the production bundle on `http://localhost:4173` with zero errors.
- **Live deployment: page, images, links, mobile layout** — **PASS**
  - Verified `https://star-manufacturing-unit-nine.vercel.app/` in Headless Chromium 154 on 2026-12-07: HTTP `200`, zero horizontal overflow at `375x812` (`375/375`) and `1440x900` (`1440/1440`), `/assets/logo.svg` (`naturalWidth=44`) and `/assets/workcell.svg` (`naturalWidth=600`) loaded cleanly, `Inquiry checklist` opened `https://star-manufacturing-unit-nine.vercel.app/inquiry.html` and `Return to contact section` returned to `https://star-manufacturing-unit-nine.vercel.app/#contact`, zero console or page errors.
- **Private GitHub reviewer access and Drive Viewer sharing** — **PENDING USER ACTION**
  - Confirm repository `https://github.com/RambihariPatel/Star-Manufacturing-Unit` is set to Private with authorized SkillNexa Hub reviewer access, and share the Google Drive submission folder with Viewer access.
