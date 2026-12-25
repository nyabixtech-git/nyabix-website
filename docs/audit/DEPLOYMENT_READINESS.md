# Deployment Readiness Checklist (Nexus.pk cPanel)

**Audit Date:** 2026-12-25  
**Target Environment:** Nexus.pk shared hosting with cPanel / Apache  
**Routing Mode:** Root path (`base: '/'`, `<BrowserRouter>`)

## 1. Ready & Verified
- [x] `vite.config.js` configured with `base: '/'`.
- [x] `<BrowserRouter>` configured with explicit root routes and subroute redirects in `src/App.jsx`.
- [x] `public/.htaccess` created with:
  - HTTPS enforcement (`301` redirect)
  - SPA fallback rewrite to `/index.html` for all non-file/non-directory routes
  - Security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
  - `mod_deflate` gzip compression
  - Long-term immutable caching for hashed static assets; `no-cache` for HTML
  - Directory listing disabled (`Options -Indexes`)
- [x] `public/robots.txt` added.
- [x] Clean `npm run build` succeeds in `1.55s`.
- [x] `.gitignore` updated to ignore `.env.*` (while allowing `!.env.example`).

## 2. Pre-Deployment Checklist (Required Before Upload)
1. **Set Production Env Vars Before Building:** Ensure local `.env` contains valid:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
   *(Vite embeds these into `dist/` at build time — rebuild after setting them.)*
2. **Upload `dist/` Contents:** Upload all contents of `dist/` (including hidden `.htaccess` — enable "Show Hidden Files" in cPanel File Manager) directly into `public_html/`.
3. **Verify Apache Modules on Nexus.pk:** Confirm `mod_rewrite`, `mod_headers`, and `mod_deflate` are active by loading a subroute (e.g., `/case-studies/greenfield-sap-s4hana-rollout`) directly and refreshing.
4. **Resolve CI/CD Mismatch (`.github/workflows/deploy.yml`):** Currently deploys to GitHub Pages, not Nexus.pk cPanel. Either remove/disable it if hosting solely on Nexus.pk, or connect a custom domain to GitHub Pages.
5. **Post-Deploy Verification:**
   - Test direct refresh on `/` and `/case-studies/greenfield-sap-s4hana-rollout`.
   - Test all 3 inquiry forms (`ProposalPanel`, home `ContactBand`, case study `Contact`).
   - Run Chrome Lighthouse against the live HTTPS URL to record real FCP, LCP, INP, CLS, and TBT scores.
   - Verify no console errors or console-logged PII.
   - Enable EmailJS domain allowlisting + CAPTCHA.
