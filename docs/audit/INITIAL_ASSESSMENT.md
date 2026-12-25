# Initial Project Assessment

**Project:** `nyabix-website` (v1.0.0)  
**Path:** `D:\Nyabix\nyabix-website`  
**Audit Date:** 2026-12-25  
**Target Hosting:** Nexus.pk cPanel (Apache static hosting)

## 1. Framework & Build Architecture
- **UI Framework:** React `^18.3.1` / `react-dom` `^18.3.1`
- **Build Tool:** Vite `^5.4.11` with `@vitejs/plugin-react` `^4.3.4` (installed: `vite@5.4.21`)
- **Module System:** ES Modules (`"type": "module"`)
- **Routing:** `react-router-dom` `^6.28.0` (`<BrowserRouter>`, pure client-side routing)
- **Root Base Path:** `base: '/'` in `vite.config.js`
- **Runtime Environment (Local):** Node.js `v26.15.1`, npm `11.21.3`

## 2. Installed Dependencies (`package.json`)
| Package | Declared Version | Type | Purpose / Status |
|---|---|---|---|
| `@emailjs/browser` | `^5.0.3` | prod | Client-side contact & proposal email submission |
| `react` | `^18.3.1` | prod | Core UI library |
| `react-dom` | `^18.3.1` | prod | DOM renderer |
| `react-router-dom` | `^6.28.0` | prod | Client-side SPA routing |
| `simple-icons` | `^16.38.1` | prod | **Unused** (0 imports in `src/`) |
| `@vitejs/plugin-react` | `^4.3.4` | dev | Vite React fast refresh & JSX transform |
| `vite` | `^5.4.11` | dev | Dev server and production bundler |

Total dependency tree (per `npm audit`): 11 prod, 105 dev, 50 optional (115 total reported).

## 3. Available Scripts
- `npm run dev` — starts Vite dev server
- `npm run build` — compiles production bundle to `dist/`
- `npm run preview` — serves `dist/` locally
- **Missing:** No `lint`, `test`, `test:e2e`, or `typecheck` scripts configured.

## 4. Routing & Frontend Architecture
- Entry point: `index.html` → `src/main.jsx` → `src/App.jsx`
- Preloader: `src/preloader.js` (controls `#preloader` overlay with embedded base64 PNG logo in `index.html`)
- Primary routes in `src/App.jsx`:
  - `/` (`Home`)
  - Redirects to home anchors: `/about`, `/services`, `/capabilities`, `/industries`, `/sectors`, `/solutions`, `/clients`, `/contact`, `/work`, `/case-studies`
  - `/case-studies/:slug` (`CaseStudyPage` — 6 static case studies in `src/data/caseStudies.js`)
  - `*` (`NotFound`)
- State management: Local React `useState` / `useEffect` only (no Redux, Zustand, React Query, or global Context API).
- Backend services: **None** (100% static frontend SPA; forms send directly via `@emailjs/browser`).

## 5. Environment Variables & Deployment Config
- Required Vite build-time env vars: `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`.
- Git history check (`git log --all --full-history --stat -- .env ".env.*"`): **No `.env` files committed.**
- `.github/workflows/deploy.yml`: Currently configured to build on Node 22 and deploy to **GitHub Pages** (`actions/deploy-pages@v4`). Copies `dist/index.html` to `dist/404.html`. Note mismatch with Nexus.pk cPanel target hosting.
- Baseline `public/` contents: 10 static files (`ai-hero.png`, `ai-hero-2.png`, `favicon.svg`, `hand-phone-app.png`, `indus-motors-logo.jfif`, `moonshot-logo.webp`, `parco-logo.png`, `pso-logo.png`, `saudi-cargo-logo.svg.webp`, `web-hero.webp`). No `.htaccess`, `robots.txt`, or `sitemap.xml` existed at baseline.

## 6. Testing Frameworks & Baseline Metrics
- Installed globally/locally: `eslint`, `vitest`, `playwright`, `lighthouse`, and `OWASP ZAP` are **NOT installed**.
- Baseline production build (`npm run build`):
  - `dist/index.html`: 27.99 kB
  - `dist/assets/nyabix-logo-D0a4jxkY.png`: 57.49 kB
  - `dist/assets/index-D91vTM6u.css`: 66.91 kB
  - `dist/assets/index-DCXmFNdB.js`: 253.30 kB (gzip: 78.28 kB)
  - Build duration: 2.80s
