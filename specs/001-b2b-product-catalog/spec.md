# Feature Specification: B2B Product Catalog — Joytech Gear

**Feature Branch**: `001-b2b-product-catalog`  
**Created**: 2025-12-26  
**Status**: Draft  
**Input**: User description: "Build a B2B ecommerce site for Joytech Gear: bulk-order focused product catalog with no backend or checkout initially. Include contact-for-pricing (email and WhatsApp business link), sleek modern design, product categories (Electrical Products, Electric Motors, Safety Products, IT Products), brand lists, PAN India supply, quick turnaround, technical support, and industry target list. Site is static-only; no dynamic checkout or user accounts."

## User Scenarios & Testing *(mandatory)*

<!--
  IMPORTANT: User stories should be PRIORITIZED as user journeys ordered by importance.
  Each user story/journey must be INDEPENDENTLY TESTABLE - meaning if you implement just ONE of them,
  you should still have a viable MVP (Minimum Viable Product) that delivers value.
  
  Assign priorities (P1, P2, P3, etc.) to each story, where P1 is the most critical.
  Think of each story as a standalone slice of functionality that can be:
  - Developed independently
  - Tested independently
  - Deployed independently
  - Demonstrated to users independently
-->


## User Scenarios & Testing (mandatory)

### User Story 1 - Discover & Request Pricing (Priority: P1)

As a procurement buyer, I need to discover products and request pricing/contact so I can procure bulk quantities from Joytech Gear.

Why this priority: Primary business flow for B2B customers — discovers products and initiates purchase conversations.

Independent Test: Open the site, find a product, and activate a contact-for-pricing action (email or WhatsApp) that populates a context-aware message.

Acceptance Scenarios:
1. Given the homepage, when the buyer navigates to a category and selects a product, then the product page shows a clear "Contact for Pricing" action with email and WhatsApp links.
2. Given a product page, when the buyer clicks the WhatsApp link, then a WhatsApp business chat opens (or the correct URL is opened) with a prefilled message referencing the product.
3. Given a product page, when the buyer clicks the email link, then the user's mail client opens with subject and product reference prefilled.

---

### User Story 2 - Browse Catalog & Brands (Priority: P2)

As a procurement or technical buyer, I need to browse products by category and brand so I can shortlist compatible items from known manufacturers.

Why this priority: Enables product discovery and builds trust through brand listings.

Independent Test: From the homepage or navigation, select a category and verify product lists and brand filters work and that brand names are visible on product cards.

Acceptance Scenarios:
1. Given the product listing, when the user filters by brand or category, then the visible items update accordingly.

---

### User Story 3 - View Product Details & Datasheets (Priority: P3)

As a technical buyer, I need to view product specifications and download datasheets so I can validate suitability before requesting pricing.

Why this priority: Technical validation reduces back-and-forth and speeds procurement.

Independent Test: Open a product detail page and verify key attributes (part number, brand, brief specs) and that a datasheet link (PDF) is available.

Acceptance Scenarios:
1. Given a product detail page, when the user clicks the datasheet link, then a PDF downloads or opens in a new tab.

---

### Edge Cases

- Product pages without a datasheet must still show contact options and key specs.
- Long product lists should paginate or lazy-load to avoid unusable pages on low-memory devices.
- WhatsApp link not available for users without WhatsApp: email link remains primary fallback.

## Requirements *(mandatory)*

<!--
  ACTION REQUIRED: The content in this section represents placeholders.
  Fill them out with the right functional requirements.
-->

### Functional Requirements

- **FR-001**: Site MUST present a homepage with clear navigation to product categories (Electrical Products, Electric Motors, Safety Products, IT Products) and featured brands.
- **FR-002**: Site MUST present product listing pages for each category showing product name, brand, short description, and a "Contact for Pricing" action.
- **FR-003**: Site MUST provide a product detail page with key attributes (brand, part number, brief specs) and an optional datasheet download link.
- **FR-004**: Each product detail page MUST expose contact methods: an email `mailto:` link with prefilled subject/body referencing product and a WhatsApp business link with a prefilled message.
- **FR-005**: Site MUST include SEO metadata (title, description, og:image where applicable) for homepage and product pages.
- **FR-006**: Site MUST be responsive and present a usable layout on desktop and mobile viewports.
- **FR-007**: Build process MUST produce a single static output (publishable directory) containing `index.html` and all referenced assets.
- **FR-008**: CI pipeline MUST run a reproducible build and a smoke-check that verifies `index.html` and product pages exist.

*Clarifications / Notes*: No user accounts, no checkout, and no server-side pricing — contact-for-pricing is the intended conversion.

### Key Entities

- **Product**: Represents a catalog item. Key attributes: `id`, `name`, `brand`, `category`, `short_description`, `part_number`, `spec_summary`, `datasheet_url` (optional), `contact_note`.
- **Category**: Represents product grouping (e.g., Wires & Cables, Motors). Key attributes: `id`, `name`, `description`.
- **Brand**: Represents manufacturer/trusted brand. Key attributes: `id`, `name`.
- **ContactMethod**: Represents contact options surfaced on product pages (email address, WhatsApp business link, phone number for display).

## Success Criteria *(mandatory)*

<!--
  ACTION REQUIRED: Define measurable success criteria.
  These must be technology-agnostic and measurable.
-->


## Success Criteria (mandatory)

### Measurable Outcomes

- **SC-001**: A buyer can locate a target product and trigger a contact-for-pricing action (email or WhatsApp) within 2 minutes on a typical broadband or mobile connection (manual test).
- **SC-002**: 100% of product pages display at least one contact method (email or WhatsApp); pages without datasheets still show contact options.
- **SC-003**: Homepage and product pages are mobile-usable: primary navigation and contact actions are reachable and operable on common mobile viewports.
- **SC-004**: CI smoke-check confirms that `index.html` and at least one product detail page exist after build.

## Assumptions

- The site is static-only; dynamic pricing and checkout are out of scope for this phase.
- Contact actions (email/WhatsApp) are implemented via client-side links (`mailto:` and WhatsApp URL) — no server required.
- Product data will be provided as static content files (Markdown/JSON) during implementation.

## Dependencies

- Content: product list and brand assets (logos, datasheets) supplied by product team.
- Hosting: static host that supports single-page app fallback for client-side routing.

## Open Questions — Resolved

- Contact display preference: Product pages will show both email and WhatsApp by default. On mobile viewports the WhatsApp action will be visually primary (prominent CTA), while email remains available as the primary fallback for users without WhatsApp. Rationale: supports rapid mobile-first contact while preserving a universal email fallback for enterprise workflows.

## Ready For

- Design handoff for homepage and product page templates
- Content import (product/brand lists)
- CI job to produce and validate static build
