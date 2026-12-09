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

`src/lib/selection.js` exports `processor.startCheckout`. It is `null`. A visitor can choose a designation and an amount. The review page states that nothing has been charged. The site does not collect card numbers and does not link to a payment service.

To connect a processor later, set `startCheckout` to a function that accepts the parsed gift (`fundId`, `fundLabel`, `amount`, `named`) and returns a URL. The review page will add a Continue link to that URL. Keep the sentence that nothing has been charged on this website. Do not add card fields to these pages.

Suggested amounts are 25, 50, 100, and 250 dollars, plus a whole-dollar amount from 1 to 1,000,000. There is no price on merchandise.

## Collection

Pieces live in `PRODUCTS` in `src/lib/selection.js`. They have no price and no stock count. The hold page states that nothing has been ordered. Add a price only when it is a real price.

## Notes, newsletter, and contact

The newsletter form, the volunteer note, and the contact note show the visitor’s entry back on the page. They do not send it anywhere. The sentences on those pages say so.

Connecting a mailbox means replacing that behavior in `src/components/Footer.astro` and `src/scripts/note-form.js`, and changing the visible sentences so the site never claims a message was sent when it was not.
