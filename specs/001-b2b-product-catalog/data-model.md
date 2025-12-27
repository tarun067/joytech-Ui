# data-model.md

## Entities

- Product
  - id: string (slug or UUID)
  - name: string (required)
  - brand: string (required)
  - category: string (required)
  - short_description: string
  - part_number: string
  - spec_summary: string
  - datasheet_url: string (optional, URL)
  - contact_note: string (optional)
  - images: array of strings (URLs)

- Category
  - id: string (slug)
  - name: string
  - description: string (optional)

- Brand
  - id: string (slug)
  - name: string
  - logo_url: string (optional)

- ContactMethod (UI representation)
  - email: string
  - whatsapp_number: string (E.164 format)

## Validation Rules

- `Product.name`, `Product.brand`, and `Product.category` are required.
- `datasheet_url` if present must be a valid http(s) URL.
- `images` should be relative URLs under `assets/images/` or absolute CDN URLs.

## Extensibility

- Adding a new category: add an entry to category listing or simply introduce products with a new `category` value; UI should surface categories dynamically from product data.
