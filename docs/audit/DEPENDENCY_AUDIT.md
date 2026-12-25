# Dependency & Package Audit

**Audit Date:** 2026-12-25  
**Source:** `package.json` & `npm audit --json`  
**Note:** `npm outdated` failed offline (`ENOTFOUND registry.npmjs.org`) because registry access was not available in the local shell sandbox.

## 1. `npm audit` Summary
| Severity | Count |
|---|---:|
| Critical | 1 |
| High | 1 |
| Moderate | 2 |
| Low | 0 |
| Info | 0 |
| **Total** | **4** |

## 2. Vulnerable Packages
1. **`vite` (Critical — devDependency)**
   - Advisories: Path traversal in optimized deps `.map` handling; Windows `launch-editor` NTLMv2 hash disclosure, `%` escaping, CLI flag misinterpretation, `fs.existsSync()` bypass; cross-origin script execution via custom middleware; `server.fs.allow` / `server.fs.deny` bypasses; network-exposed dev server RCE; transitive `esbuild`.
   - Production Impact: Low/none on static `dist/` hosted on Nexus.pk Apache; **relevant to local dev machine**.
   - Action: Upgrade `vite` (and verify `@vitejs/plugin-react` compatibility) when online.
2. **`esbuild` (Moderate — transitive via `vite`)**
   - Advisory: Enables any website to send requests to the dev server and read the response.
   - Action: Resolved via upgrading `vite`.
3. **`react-router` (High — transitive via `react-router-dom`)**
   - Advisories: Open redirect via backslash in `<Link>` and `useNavigate` (CVE-2025-68470 bypass); Arbitrary Constructor Injection via `deserializeErrors()` in SSR hydration (N/A for pure CSR); Open redirect via tab character in `redirect()` paths (CVE-2026-53669 / CVE-2026-40181 bypass); ReDoS in `matchPath`/`matchRoutes` trailing-slash handling.
   - Action: Upgrade `react-router-dom` within patched 6.x (test all routes after upgrade) when online.
4. **`react-router-dom` (Moderate — prod dependency)**
   - Advisory: Transitive dependency on `react-router`.

## 3. Unused Dependency Identified
- **`simple-icons` (`^16.38.1`)**: Declared in `dependencies` in `package.json`, with **0 references** in `src/`.
- **Recommendation:** Run `npm uninstall simple-icons` (not removed automatically to avoid altering `package-lock.json` while offline from npm registry).

## 4. Production Footprint
- Minimal direct dependency count (only 4 actively used runtime packages: `react`, `react-dom`, `react-router-dom`, `@emailjs/browser`).
- No duplicate state-management or icon libraries detected.
