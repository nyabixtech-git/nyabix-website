# Accessibility & SEO Audit

**Audit Date:** 2026-12-25  
**Scope:** Semantic HTML, ARIA, keyboard interaction, links, metadata, and crawler files

## 1. Accessibility Findings & Fixes
- **Mobile Menu ARIA (`src/v2/Header.jsx`):**
  - **Issue:** Burger toggle button lacked `aria-expanded` and `aria-controls`; mobile drawer lacked `id` and `aria-hidden`.
  - **Fix:** Added `aria-expanded={menuOpen}`, `aria-controls="mobile-menu"`, and `id="mobile-menu" aria-hidden={!menuOpen}`.
- **Global Escape Key Handling (`src/v2/ProposalPanel.jsx`):**
  - **Issue:** `Escape` listener stayed active even when the proposal panel was closed.
  - **Fix:** Registered the listener only when `open === true`.
- **Invalid `tel:` URI (`src/data/content.js:11`):**
  - **Issue:** `phoneHref: 'tel:+92300 1692249'` contained a whitespace character.
  - **Fix:** Changed to valid RFC 3966 URI `tel:+923001692249`.
- **Existing Good Practices Observed:**
  - Skip link present (`<a href="#main-content" className="skip-link">Skip to main content</a>`).
  - `prefers-reduced-motion` media query respected in `index.html` preloader CSS and `src/preloader.js`.
  - Form errors use `role="alert"` (`ProposalPanel.jsx`, `Contact.jsx`).
- **Remaining Accessibility Recommendations:**
  - Add focus trapping and return-focus to the trigger button when `ProposalPanel` opens/closes.
  - Replace dead `href="#"` placeholders in `src/v2/FooterV2.jsx:78-84` (Privacy Policy, Terms of Service, social links) with real URLs (and `rel="noopener noreferrer"` for external links opening in new tabs).

## 2. SEO Findings & Fixes
- **`public/robots.txt` (Created):** Added baseline crawler allowance with a commented placeholder for the live production `Sitemap:` URL.
- **Metadata Verified (`index.html`):**
  - `<html lang="en">`, `<meta name="viewport">`, `<meta name="theme-color" content="#111827">`, `<meta name="description">`, and `<title>` are present.
  - Dynamic `document.title` updates on `Home`, `CaseStudyPage`, and `NotFound`.
- **Remaining SEO Recommendations:**
  - Add `public/sitemap.xml` containing `/` and all 6 case study slugs once the production domain URL is finalized:
    - `/case-studies/automated-dealer-invoicing-credit-portal`
    - `/case-studies/greenfield-sap-mdg-data-governance`
    - `/case-studies/sap-ewm-warehouse-po-integration`
    - `/case-studies/greenfield-sap-s4hana-rollout`
    - `/case-studies/custom-sap-hr-payroll-schema-automation`
    - `/case-studies/enterprise-fiori-bopf-application-delivery`
  - Add Open Graph (`og:title`, `og:description`, `og:image`, `og:type`) and Twitter Card meta tags plus a `<link rel="canonical">` tag in `index.html`.
