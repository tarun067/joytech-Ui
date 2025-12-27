# tasks.md — Implementation Tasks

**Branch**: `001-b2b-product-catalog` | **Phase**: 2 (Development)  
**Spec**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md)  
**Data Model**: [data-model.md](data-model.md) | **Quickstart**: [quickstart.md](quickstart.md)

---

## Task Breakdown

Tasks are ordered by user story priority (P1 → P2 → P3) and mapped to functional requirements (FR).

### Phase P1: Discover & Request Pricing (FR-002, FR-003, FR-004)

**T1.1** — Set up Angular frontend project with routing
- Acceptance: `ng new frontend --routing --style=scss` succeeds; `npm start` opens dev server
- Mapped to: FR-001 (homepage + nav navigation)

**T1.2** — Create TypeScript data model (Product, Category, Brand interfaces)
- Acceptance: `src/models/product.model.ts`, `category.model.ts`, `brand.model.ts` defined per [data-model.md](data-model.md)
- Mapped to: Data structure foundation

**T1.3** — Add sample product JSON data to `src/assets/data/products.json`
- Acceptance: Joytech Gear sample products loaded; at least 2 categories, 3 brands, 5 products
- Mapped to: Static content loading (FR-007)

**T1.4** — Create ProductService to load and filter products
- Acceptance: Service reads `products.json`, exposes `getProducts()`, `getProductById(id)`, `getCategories()`, `getBrands()`
- Mapped to: Data access layer

**T1.5** — Build homepage with navigation to 4 categories
- Acceptance: Homepage displays featured brands, navigation shows Electrical Products, Electric Motors, Safety Products, IT Products; click navigates to category listing
- Mapped to: FR-001

**T1.6** — Create product listing page for each category
- Acceptance: Category page shows product cards with name, brand, short description, "Contact for Pricing" CTA
- Mapped to: FR-002

**T1.7** — Build product detail page
- Acceptance: Shows product name, brand, part number, spec summary, optional datasheet link, contact actions (email + WhatsApp)
- Mapped to: FR-003, FR-004

**T1.8** — Implement email contact action (mailto link with prefilled subject/product reference)
- Acceptance: Clicking "Contact via Email" opens mail client with subject "Product Inquiry: [Product Name]" and message referencing part number and brand
- Mapped to: FR-004 (email half)

**T1.9** — Implement WhatsApp contact action (prefilled message with product details)
- Acceptance: Clicking "Contact via WhatsApp" opens WhatsApp chat (web or app) with message "Hi, I'm interested in [Product Name] ([Part Number]). Can you provide pricing for bulk orders?"
- Mapped to: FR-004 (WhatsApp half)

**T1.10** — Ensure contact actions work on product detail pages
- Acceptance: Email and WhatsApp links present on 100% of product detail pages (even those without datasheets)
- Mapped to: FR-004, edge case requirement

---

### Phase P2: Browse Catalog & Brands (FR-002)

**T2.1** — Add brand filter to category listing page
- Acceptance: Filter UI shows checkboxes or dropdown for available brands in category; selecting brand filters product list
- Mapped to: FR-002 (browsing by brand)

**T2.2** — Display brand names prominently on product cards
- Acceptance: Brand name visible and styled distinctly on each product card in listings
- Mapped to: FR-002 (builds trust)

**T2.3** — Add category filter (if applicable) to listing pages
- Acceptance: User can switch between categories from listing page without returning to homepage
- Mapped to: FR-002 (improved navigation)

**T2.4** — Pagination or lazy-load for long product lists
- Acceptance: Listing pages support pagination (e.g., 20 items per page) or infinite scroll to handle hundreds of products
- Mapped to: Edge case (long product lists)

---

### Phase P3: View Product Details & Datasheets (FR-003)

**T3.1** — Support optional datasheet URL on products
- Acceptance: Product model includes `datasheet_url` field; if present, product detail page shows "Download Datasheet" link that opens PDF in new tab
- Mapped to: FR-003

**T3.2** — Ensure products without datasheets still show contact options
- Acceptance: Contact actions (email + WhatsApp) remain visible even if `datasheet_url` is null
- Mapped to: Edge case requirement

---

### Cross-Cutting: Responsive & Mobile-First (FR-005, FR-006)

**T4.1** — Style homepage for mobile-first responsiveness
- Acceptance: Navigation is readable on phone (320px+), category cards stack vertically, featured brands carousel works on touch
- Mapped to: FR-006

**T4.2** — Style product listings for mobile
- Acceptance: Product cards stack on mobile, filters accessible via hamburger or toggle, no horizontal scroll
- Mapped to: FR-006

**T4.3** — Style product detail page for mobile
- Acceptance: Product image, specs, contact actions all reachable without horizontal scroll; WhatsApp CTA is primary button on mobile (large, contrasting color)
- Mapped to: FR-006, contact display preference

**T4.4** — Make contact CTAs touch-friendly on mobile
- Acceptance: Email and WhatsApp buttons are at least 48×48px tap target; WhatsApp styled as primary (color, size) on mobile
- Mapped to: FR-006, FR-004 (mobile preference)

---

### SEO & Metadata (FR-005)

**T5.1** — Add page titles and meta descriptions to homepage and category/product pages
- Acceptance: Each page has unique `<title>` tag and `<meta name="description">` with SEO keywords (e.g., "Joytech Gear | Electrical Products, Motors & Safety Equipment")
- Mapped to: FR-005

**T5.2** — Add Open Graph meta tags for social sharing
- Acceptance: Homepage and product pages include `og:title`, `og:description`, `og:image` (for product cards/logos)
- Mapped to: FR-005

---

### Build & CI (FR-007, FR-008)

**T6.1** — Configure Angular build for static output
- Acceptance: `npm run build` produces `dist/` directory with `index.html` and all assets; build output is minified and hashed
- Mapped to: FR-007

**T6.2** — Set up single-page app (SPA) fallback for static hosts
- Acceptance: `dist/index.html` is served for all non-file routes (e.g., `/products/123` falls back to `index.html`); Angular routing takes over client-side
- Mapped to: FR-007 (host config)

**T6.3** — Create CI smoke-check script
- Acceptance: CI job runs `npm ci && npm run build`, verifies `dist/index.html` exists, verifies at least one product detail page renders in built output
- Mapped to: FR-008

---

### Testing & Quality (Non-functional)

**T7.1** — Add linting configuration (ESLint, Angular lint)
- Acceptance: `npm run lint` passes with no errors; pre-commit hook runs lint on staged files
- Mapped to: Constitution (linting requirement)

**T7.2** — Write unit tests for ProductService and contact link generation
- Acceptance: Jasmine/Karma tests pass; >80% code coverage for service logic
- Mapped to: Quality gate

**T7.3** — Write E2E tests for user stories (P1, P2, P3)
- Acceptance: Cypress/Playwright tests verify: (1) navigate to product and see contact actions, (2) filter by brand, (3) download datasheet link
- Mapped to: Acceptance scenarios

**T7.4** — Manual mobile testing on iOS/Android devices
- Acceptance: Site loads and functions on common mobile browsers; contact actions open correctly (WhatsApp/email)
- Mapped to: SC-001, SC-003

---

### Deployment & Documentation

**T8.1** — Create deployment guide (Netlify/Vercel/S3+CloudFront)
- Acceptance: README or `DEPLOY.md` includes step-by-step instructions; examples for each host option
- Mapped to: Hosting readiness

**T8.2** — Document data import process for product team
- Acceptance: Guide explains how to add new products/categories/brands to `products.json` and rebuild; includes schema validation tips
- Mapped to: Maintainability (easy to update categories)

**T8.3** — Finalize quickstart for developers
- Acceptance: [quickstart.md](quickstart.md) includes install, dev run, build, deploy steps; tested end-to-end
- Mapped to: Developer onboarding

---

## Acceptance & Sign-Off

- [ ] All T1.x tasks complete (P1 user story MVP)
- [ ] All T2.x tasks complete (P2 user story, browsing)
- [ ] All T3.x tasks complete (P3 user story, datasheets)
- [ ] All T4.x tasks complete (responsive design)
- [ ] All T5.x tasks complete (SEO metadata)
- [ ] All T6.x tasks complete (build & CI)
- [ ] All T7.x tasks complete (testing & quality)
- [ ] All T8.x tasks complete (deployment & docs)
- [ ] Manual acceptance testing passes all user stories
- [ ] Performance testing: FCP <1.5s on 4G mobile, Lighthouse >85
- [ ] Ready for production deployment

