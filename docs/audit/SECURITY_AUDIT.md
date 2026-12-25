# Website Security Audit

**Audit Date:** 2026-12-25  
**Scope:** Static source review, dependency audit (`npm audit`), git secret check, and HTTP header configuration

## 1. Executive Summary
- **No XSS sinks** (`dangerouslySetInnerHTML`, `innerHTML`, `eval()`, `new Function`) found in `src/`.
- **No sensitive browser storage usage** (`localStorage`, `sessionStorage`) found in `src/`.
- **No backend / SQL / NoSQL / auth endpoints** exist in this repository.
- **No committed `.env` files** found in git history (`git log --all --full-history --stat -- .env ".env.*"` returned empty).
- **Automated DAST (OWASP ZAP):** Not installed in this environment; not run.

## 2. Issues Found & Fixed

| Severity | Finding | Location | Status |
|---|---|---|---|
| **High (Privacy)** | `console.log({ serviceID, templateID, publicKey, templateParams })` leaked user PII (`from_name`, `from_email`, `phone`, `message`) and EmailJS identifiers to browser console | `src/v2/ProposalPanel.jsx:45,55` | **Fixed** (removed) |
| **Low (Info Disclosure)** | Raw error objects logged via `console.error('Email sending failed:', err)` | `src/v2/ProposalPanel.jsx:61`, `src/v2/Sections.jsx:390` | **Fixed** (removed) |
| **Medium (Config Hygiene)** | `.gitignore` only excluded `.env`, not `.env.*` (e.g., `.env.local`, `.env.production`) | `.gitignore` | **Fixed** |
| **Medium (Missing Headers)** | No HTTP security headers or HTTPS enforcement for Apache cPanel hosting | `public/.htaccess` | **Fixed** |
| **Low (Missing Resilience)** | No `ErrorBoundary` wrapping routes | `src/App.jsx` | **Fixed** |

## 3. HTTP Security Headers Configured (`public/.htaccess`)
- `Strict-Transport-Security: max-age=31536000; includeSubDomains` (HTTPS only)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: geolocation=(), microphone=(), camera=()`
- `Options -Indexes` (disables directory listing)
- **Recommended next step:** Add a tested `Content-Security-Policy` header after verifying exact allowed origins (Google Fonts `fonts.googleapis.com` / `fonts.gstatic.com`, EmailJS API `api.emailjs.com`).

## 4. Remaining Security Advisories (`npm audit`)
- **`vite` (Critical — Dev-Only):** Path traversal in optimized deps `.map` handling, Windows `launch-editor` issues, cross-origin script execution on dev middleware, `server.fs.deny` bypass. **Does not affect static `dist/` production files**, but affects local development servers — upgrade Vite carefully when online.
- **`esbuild` (Moderate — Dev-Only):** Dev server cross-origin read advisory.
- **`react-router` (High) / `react-router-dom` (Moderate):** Open redirect via backslash/tab in `<Link>`/`useNavigate`, SSR hydration `deserializeErrors` constructor injection (not applicable to this pure CSR app), and polynomial-time ReDoS in `matchPath`/`matchRoutes` trailing-slash handling. Upgrade `react-router-dom` to latest patched 6.x release when online.

## 5. Client-Side EmailJS Security Reminders
- `VITE_EMAILJS_PUBLIC_KEY`, `VITE_EMAILJS_SERVICE_ID`, and `VITE_EMAILJS_TEMPLATE_ID` are **intentionally public** in frontend bundles (Vite inlines `VITE_*` variables at build time). Never place private SMTP passwords or secret API keys in `VITE_*` variables.
- Configure **domain restriction / allowed origins** and **CAPTCHA** in the EmailJS dashboard to prevent abuse.
