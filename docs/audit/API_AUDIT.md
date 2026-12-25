# API Call Optimization Audit

**Audit Date:** 2026-12-25  
**Scope:** All network communication in `D:\Nyabix\nyabix-website\src\`

## 1. Networking Inventory
Searches across `src/` for `fetch(`, `axios`, `XMLHttpRequest`, `WebSocket`, React Query, Redux, and `emailjs` confirmed:
- **No REST/GraphQL backend API calls** exist in this codebase.
- **No polling, background refetching, React Strict Mode double-fetch loops, or navigation-triggered API requests** exist.
- **Only external network call:** `@emailjs/browser` (`emailjs.send`) triggered exclusively by user form submissions.

## 2. Issues Identified & Fixed

### Issue 1: Missing Env-Var Guard & PII Console Logging in Proposal Form
- **Endpoint:** EmailJS (`emailjs.send`)
- **Source:** `src/v2/ProposalPanel.jsx:41-64`
- **Current Behavior (Baseline):** Logged `{ serviceID, templateID, publicKey, templateParams }` (including user name, email, phone, and message) and success/raw error objects to the browser console. Did not validate that `VITE_EMAILJS_*` variables exist before issuing a network call. Hardcoded `to_email` string instead of reading `company.email`.
- **Recommended Behavior:** Remove all console logs, trim inputs, guard against missing env vars before making the network request, and use `company.email`.
- **Fix Implemented:** Applied in `src/v2/ProposalPanel.jsx`. Prevents wasted failed network requests when env vars are missing and eliminates console PII leaks.
- **Verification:** Verified via `npm run build` (clean build, zero errors).

### Issue 2: Missing Env-Var Guard & Raw Error Logging in Home Contact Form
- **Endpoint:** EmailJS (`emailjs.send`)
- **Source:** `src/v2/Sections.jsx:370-395`
- **Current Behavior (Baseline):** Sent `emailjs.send(...)` without checking env vars and logged raw error object to console on failure.
- **Recommended Behavior:** Guard against missing env vars, trim inputs, use `company.email`, and suppress raw error logs.
- **Fix Implemented:** Applied in `src/v2/Sections.jsx`.
- **Verification:** Verified via `npm run build`.

### Issue 3: Silent Fake Submission on Case Study Contact Form
- **Endpoint:** None (placeholder `// TODO`) → EmailJS (`emailjs.send`)
- **Source:** `src/components/Contact.jsx:14-18` (rendered on every `CaseStudyPage` at line 341)
- **Current Behavior (Baseline):** Called `setSent(true)` immediately on submit without sending any email or network request — silently dropping real client leads from case study pages.
- **Recommended Behavior:** Connect to the same EmailJS flow with env-var validation, loading state, disabled submit button (prevents duplicate submissions), and user-facing error feedback.
- **Fix Implemented:** Rewrote submit handler in `src/components/Contact.jsx` to use `@emailjs/browser`.
- **Verification:** Verified via `npm run build` (`CaseStudyPage` chunk includes EmailJS handler cleanly).

## 3. Remaining Recommendations
- **Rate Limiting / Bot Protection:** Because EmailJS runs client-side with a public key, enable EmailJS reCAPTCHA / hCaptcha and domain allowlisting in the EmailJS dashboard to prevent spam/quota exhaustion.
- **Duplicate Submission Guard:** Submit buttons are now disabled while `loading` is `true`, preventing accidental double clicks.
