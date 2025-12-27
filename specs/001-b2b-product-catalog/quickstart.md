# quickstart.md

## Quickstart (Angular static SPA)

1. Install Angular CLI (if not installed):

```powershell
npm install -g @angular/cli
```

2. Create the frontend project (from repo root):

```powershell
cd .
ng new frontend --routing --style=scss --skip-git
cd frontend
npm install
```

3. Place product data under `frontend/src/assets/data/products.json`.
   - Follow `data-model.md` schema. The app should load this file at runtime.

4. Run dev server:

```powershell
npm run start
```

5. Build for production:

```powershell
npm run build -- --output-path=dist
```

6. Publish `frontend/dist/` to your static host (Netlify, Vercel, S3+CloudFront).

7. To add a new category: add products with the new `category` value to `products.json` or create a category index file; the frontend should derive category lists from product data.
