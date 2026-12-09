# Books Over Bullets website

Static website for Books Over Bullets, an education and community organization. The code in this repository is licensed under the GNU Affero General Public License v3. See `LICENSE`.

## Run locally

```bash
npm install
npm run dev
```

Astro prints a local address. Open it in a browser.

```bash
npm run build
npm test
npm run check:ui
```

`npm run build` writes the site to `dist/`. `npm test` rebuilds and checks pages, copy rules, and gift logic. `npm run check:ui` opens the built site in Chrome and checks layout, contrast, the menu, the gift review, and the collection.

## Domain

Page canonicals are root-relative, so they follow whatever host serves the files. The public domain is not set in the page copy.

When the domain is known, build with its origin and no trailing slash:

```bash
PUBLIC_SITE_URL=https://the-real-origin npm run build
```

That makes sitemap locations and the Open Graph image URL absolute.

## Seal

The seal on the site is `public/brand/logo.png`. The supplied original on white is `public/brand/logo-original.jpg`. To change the seal later, replace `logo.png` and run:

```bash
python3 scripts/brand.py
```

That regenerates the favicons and `public/og.png` from the PNG. Pillow is required. The script does not redraw the artwork.

## Gifts

`giving.checkoutUrl` in `src/lib/selection.js` is `null`. Visitors choose a designation and an amount, then see a thank-you page with a link to the contact form.

When a processor is ready, set `checkoutUrl` to its URL. The thank-you page will offer a Donate link to that URL and add `fund` and `amount` as query parameters. Do not add card fields to these pages.

Suggested amounts are 25, 50, 100, and 250 dollars, plus a whole-dollar amount from 1 to 1,000,000. Merchandise has no prices.

## Collection

Product photos are in `public/shop/`. They composite `public/brand/logo.png` onto blank studio garments in `assets/blanks/`. Regenerate with:

```bash
python3 scripts/mockups.py
```

Pillow is required. The script does not redraw the seal. Pieces are listed in `PRODUCTS` in `src/lib/selection.js`. Add a price only when it is a real price.

## Newsletter and contact

The public forms thank the visitor and do not describe plumbing. Wiring a real mailbox means replacing the submit behavior in `src/components/Footer.astro` and `src/scripts/note-form.js`.
