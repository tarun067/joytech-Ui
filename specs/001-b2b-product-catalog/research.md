# research.md

## Decisions

- Decision: Use Angular (latest stable) for the frontend SPA.
  - Rationale: Angular provides an integrated framework (routing, CLI, AOT builds, TypeScript) that is well-suited for maintainable, large frontends. The CLI produces reproducible static builds and is broadly supported.

- Decision: Store product & brand data as static JSON/Markdown files under `assets/data/`.
  - Rationale: Keeps site fully static, easy to update content, and simple to version in repo. Enables immediate publishing to static hosts without a backend.

- Decision: Expose contact-for-pricing via `mailto:` and WhatsApp business links. WhatsApp pattern: `https://wa.me/<number>?text=<url-encoded message>` (or `https://api.whatsapp.com/send?phone=<number>&text=<message>`).

- Decision: Responsive-first design; WhatsApp CTA visually primary on mobile, email available as fallback.

## Alternatives Considered

- React (CRA/Vite) — lighter runtime but requires choosing additional libraries for routing/CLI conventions; Angular chosen for integrated tooling.
- Static Site Generators (Hugo, Eleventy) — good for pure content sites; rejected because product UI may benefit from client-side interactivity (filters, prefilled contact messages) with Angular easier to evolve into a richer app.

## Implementation Notes

- Data format: JSON array for `/assets/data/products.json` with Product objects matching data-model.md schema.
- Hosting: Netlify, Vercel, or S3+CloudFront recommended. Ensure single-page fallback to `index.html`.
- CI: `npm ci`, `npm run build`, smoke-check for `index.html` and at least one product page.

## Rationale Summary

Angular + static JSON provides a predictable developer experience, easy content updates, and a path to incremental enhancement without a backend. WhatsApp + email contact links maximize conversion for mobile and enterprise buyers.
