# LibraryHub — Biblioteca web app

React 19 + Vite + Tailwind CSS v4 + TanStack Router, built on the original Lovable design
(same colors, fonts, components and book catalog).

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build in dist/
npm run build:single # one self-contained file in dist-single/index.html
npm run fetch-images # optional: download covers + hero photos into the app (offline / single-file build)
```

## Features
- Home, Books, Audiobooks, Book detail, Shop, Cart, My loans, Wishlist, Sign in, Profile, About, Contact
- Search + filters (genre, age, language, format), sort, grid/list view
- Cart with formats (hardcover / eBook / audio), shipping, checkout → order history
- Borrowing (max 5 titles, 21 days, renew +14 days), reviews with star rating
- Audiobook preview player, wishlist, light/dark theme
- English, Italiano, فارسی (right-to-left)

Data lives in `src/data/books.ts`; user state (cart, loans, wishlist…) is saved in the browser's localStorage
(`src/lib/store.tsx`). Replace these with API calls when you connect a backend.

## Real covers and the live hero photo
- **Book covers** come from [Open Library](https://openlibrary.org/dev/docs/api/covers) (by ISBN, or by title + author search).
  While a cover loads, or if it can't be found, a generated cover is shown instead.
- **Hero photo**: a slow-moving slideshow (Ken Burns zoom + floating dust) of real library interiors — Long Room (Dublin),
  George Peabody Library (Baltimore), Real Gabinete Português de Leitura (Rio), Biblioteca Angelica (Rome), Admont Abbey —
  loaded from Wikipedia / Wikimedia Commons, with a credit link on each photo.
- Run `npm run fetch-images` once to save all of them inside the app (`src/data/images.local.json`), so they work offline
  and get embedded by `npm run build:single`.
