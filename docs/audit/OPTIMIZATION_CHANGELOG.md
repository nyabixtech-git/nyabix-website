# Optimization & Security Changelog

**Audit Date:** 2026-12-25

| File | Change Type | Summary of Change | Verified |
|---|---|---|---|
| `src/components/ErrorBoundary.jsx` | Added | Created React ErrorBoundary with reload and home recovery actions | `npm run build` passed |
| `src/App.jsx` | Modified | Wrapped routes in `<ErrorBoundary>` + `<Suspense>`; lazy-loaded `CaseStudyPage` and `NotFound` | `npm run build` passed (-19.15 kB initial JS, -24.69 kB initial CSS) |
| `src/v2/ProposalPanel.jsx` | Modified | Removed PII `console.log`, success log, and raw error log; added EmailJS env-var guard; trimmed inputs; scoped `Escape` listener to `open === true`; used `company.email` | `npm run build` passed |
| `src/v2/Sections.jsx` | Modified | Added EmailJS env-var guard; trimmed inputs; removed raw error `console.error`; used `company.email` | `npm run build` passed |
| `src/components/Contact.jsx` | Modified | Replaced silent `// TODO` fake submission with real `@emailjs/browser` submission, env-var guard, loading state, and error alert | `npm run build` passed |
| `src/data/content.js` | Modified | Fixed invalid space in `phoneHref` (`tel:+923001692249`) | `npm run build` passed |
| `src/v2/Header.jsx` | Modified | Added `aria-expanded`, `aria-controls="mobile-menu"`, and `id="mobile-menu" aria-hidden={!menuOpen}` | `npm run build` passed |
| `public/.htaccess` | Added | Apache cPanel config: HTTPS enforcement, SPA rewrite, security headers, gzip, cache-control, `-Indexes` | Included in `dist/` |
| `public/robots.txt` | Added | Baseline crawler policy with live sitemap placeholder | Included in `dist/` |
| `.gitignore` | Modified | Added `.env.*` and `!.env.example` | Verified |
