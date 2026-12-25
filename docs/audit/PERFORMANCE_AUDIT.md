# React Performance Audit

**Audit Date:** 2026-12-25  
**Scope:** Bundle splitting, rendering behavior, hooks, assets, fonts, and preloader

## 1. Before vs. After Production Build Metrics (`npm run build`)
| Asset / Metric | Baseline | Optimized | Change |
|---|---:|---:|---:|
| Initial JS (`index-*.js`) | 253.30 kB | 234.15 kB | **-19.15 kB (-7.6%)** |
| Initial JS (gzip) | 78.28 kB | 74.46 kB | **-3.82 kB (-4.9%)** |
| Initial CSS (`index-*.css`) | 66.91 kB | 42.22 kB | **-24.69 kB (-36.9%)** |
| Lazy `CaseStudyPage-*.js` | bundled upfront | 17.46 kB (gzip 4.33 kB) | deferred |
| Lazy `CaseStudyPage-*.css` | bundled upfront | 24.69 kB (gzip 5.32 kB) | deferred |
| Lazy `NotFound-*.js` | bundled upfront | 0.81 kB (gzip 0.51 kB) | deferred |
| `index.html` | 27.99 kB | 27.99 kB (gzip 20.45 kB) | unchanged |
| `assets/nyabix-logo-*.png` | 57.49 kB | 57.49 kB | unchanged |
| Vite build time | 2.80s | 1.55s | **-1.25s** |

*Note: Lighthouse CLI is not installed in this environment, so Lighthouse scores (FCP, LCP, INP, CLS, TBT) were NOT fabricated and should be measured locally in Chrome DevTools / Lighthouse after deployment.*

## 2. Optimizations Implemented
- **Route-based code splitting (`src/App.jsx`):** Converted `CaseStudyPage` and `NotFound` to `React.lazy()` wrapped in `<Suspense>` + `<ErrorBoundary>`, cutting initial CSS by 36.9% and initial JS by 7.6% on the landing page.
- **Event listener scoping (`src/v2/ProposalPanel.jsx`):** Scoped global `keydown` (`Escape`) listener so it is only registered when `open === true`.
- **Caching & Compression (`public/.htaccess`):** Enabled Apache `mod_deflate` gzip compression and immutable 1-year `Cache-Control` headers for hashed static assets.

## 3. High-Impact Findings Remaining (Manual Follow-Up)
1. **Inline Base64 Preloader & 1800ms Delay (`index.html:36`, `src/main.jsx:13`):**
   - `index.html` embeds a large base64 PNG logo (~25 kB uncompressed) and `runPreloader(1800)` holds an opaque overlay for at least 1.8 seconds even when the page is already loaded.
   - **Impact:** Directly degrades FCP/LCP perception and inflates `index.html` to 27.99 kB.
   - **Recommendation:** Reduce `minMs` to `0–400ms` (or remove the blocking preloader completely) and reference the logo file instead of inline base64.
2. **Oversized & Unused Images in `public/`:**
   - `public/ai-hero.png` (**1.41 MB**) — **0 references in `src/`** (safe to delete).
   - `public/saudi-cargo-logo.svg.webp` (4.7 KB) — **0 references in `src/`** (safe to delete).
   - `public/ai-hero-2.png` (**1.25 MB**) — actively used on homepage hero (`src/data/homeV2.js:58`); convert to WebP/AVIF (~100–180 kB target).
   - `public/hand-phone-app.png` (**360 KB**) — actively used (`src/data/homeV2.js:70`); convert to WebP.
   - `public/indus-motors-logo.jfif` (15 KB) — rename/convert to `.jpg` or `.webp` for consistent MIME-type handling across CDNs/proxies.
3. **Hooks & Rendering Notes:**
   - `src/hooks/useCountUp.js`: Properly cancels `requestAnimationFrame` on unmount.
   - `src/hooks/useInView.js`: Properly disconnects `IntersectionObserver` on unmount. Uses an inline default object parameter and `eslint-disable-line react-hooks/exhaustive-deps`; works safely for current static threshold usage.
   - `src/v2/Header.jsx` and `src/v2/FooterV2.jsx`: Both attach passive `scroll` listeners with proper cleanup functions.
