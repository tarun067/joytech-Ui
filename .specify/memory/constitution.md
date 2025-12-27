# Static Web App Constitution

## Purpose
Provide the bare-minimum, opinionated rules and requirements for a static web app built from this template. Keep builds deterministic, deployments simple, and runtime surface minimal.

## Core Principles

- **Simplicity:** The app is static assets only (HTML, CSS, JS, images, fonts). No server-side runtime required.
- **Deterministic builds:** Reproducible output from a single build command.
- **Progressive Enhancement & Accessibility:** Content must be usable without JavaScript where feasible; follow basic WCAG contrast and semantics.
- **Performance-first:** Optimize for fast first-contentful-paint; minimize bundle sizes and use caching-friendly filenames.
- **Secure-by-default:** Avoid exposing secrets; recommend security headers at CDN/host level (CSP, HSTS, X-Frame-Options).

## Minimal Requirements

- **Directory layout:** `index.html`, `assets/` (css/, js/, images/), `public/` (if used for static copy)
- **Build command:** single reproducible command (example: `npm run build` → outputs to `dist/`)
- **Dev server:** lightweight local server for development (example: `npm run dev`)
- **Entry points:** one canonical `index.html` for single-page apps or static site pages
- **Routing:** client-side routing must fallback to `index.html` (config for host/CI)
- **Metadata:** include title, description, and required meta tags for SEO and social previews
- **Assets:** hashed filenames for cache busting in production builds
- **CI:** build + artifact publish step; optional deploy step to chosen static host (Netlify, Vercel, GitHub Pages, S3+CloudFront)

## Quality & Tests (Bare Minimum)

- **Linting:** HTML/CSS/JS linters configured (run via `npm run lint`)
- **Smoke check:** build must produce `index.html` and any referenced assets
- **Link check (optional):** catch broken internal links before deploy

## Security & Privacy

- No credentials or secrets in repo. Secrets only via CI environment variables and host settings.
- Use HTTPS for all asset hosting and enforce secure headers at the CDN/host level.

## Development Workflow

- Work in feature branches. Open PRs for changes to template or app content.
- CI must run `npm ci`, `npm run build`, and basic lint/tests on PRs.
- Merging to `main` triggers a production build and deployment if configured.

## Governance

- Amendments require a PR that updates this file and a successful CI run.
- Small changes (typos, docs) can be merged after one approving review; changes to build or deploy require two approvals.

**Version**: 1.0.0 | **Ratified**: 2025-12-26 | **Last Amended**: 2025-12-26
