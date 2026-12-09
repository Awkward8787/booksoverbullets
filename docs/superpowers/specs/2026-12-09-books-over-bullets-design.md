# Books Over Bullets website

## Purpose

A finished public website for Books Over Bullets, an education and community organization whose work is intellect, study, cultural awareness, and pride in place of violence. The site is original. It does not reuse another organization's text, photographs, address, staff, events, statistics, or donation tools.

## Stack

Astro, static output, no React. Shared layout, self-hosted Fraunces and Public Sans, one CSS file. Selection logic for gifts and merchandise is plain JavaScript with node:test coverage. Pages are static HTML; query values are read in the browser and rendered with `textContent`.

## Brand

- Seal: `public/brand/logo.png` (supplied transparent PNG). `public/brand/logo-original.jpg` is the supplied original on white. Do not redraw the seal.
- Favicons and `public/og.png` are generated from that PNG by `scripts/brand.py`.
- Palette: ink `#141414`, near-black `#12110f`, paper `#f3efe6`, white `#fffcf7`, gold `#d6a327` sampled from the seal.
- Gold fails contrast on white (about 2.3:1). Use it for rules, stripes, and patch borders. Text on paper is ink. Gold text is not used on light backgrounds.
- Gold on `#12110f` is about 9:1 and may be used for short labels on black if a check confirms it. Prefer cream text and a gold rule when in doubt.

## Information architecture

| Path | Role |
| --- | --- |
| `/` | Home |
| `/about/` | Who we are |
| `/programs/` | Program forms |
| `/projects/` | Work a person can resource |
| `/notes/` and three notes | Organizational writing, not a fake news feed |
| `/get-involved/` | Volunteer roles and an interest note |
| `/donate/` and `/donate/summary/` | Gift selection and review |
| `/shop/` , four pieces, `/shop/hold/` | Merchandise presentation and selection |
| `/contact/` | Compose a note |
| `/privacy/`, `/terms/` | General notices, no invented legal entity |
| `404` | Missing address |

## Voice and facts

Institutional, specific, calm. No invented statistics, testimonials, staff names, partners, addresses, phone numbers, email addresses, prices, stock levels, tax status, or city. No lorem ipsum, TODO, placeholder labels, or coming-soon copy on any page. Where a fact is unknown, describe the work's purpose instead of a record of results.

## Giving and merchandise

Suggested gift amounts are 25, 50, 100, and 250 dollars, plus an amount the visitor names (1 through 1,000,000 whole dollars). Designations: books, rooms, culture, and unrestricted. The summary page states that nothing has been charged and that the site does not collect card numbers. It is not a receipt and does not say a payment succeeded.

The shop presents four designed pieces using the current seal on flat garment drawings: ivory badge tee, black badge tee, black crewneck, natural carryall. No prices and no availability claims. The hold page states that nothing has been ordered or purchased.

`processor.startCheckout` in `src/lib/selection.js` stays `null`. A future processor may return a URL from that function. Document the hook in the README only.

Newsletter, volunteer, and contact forms show the visitor's entry back on the page and state that it was not transmitted. They do not claim a subscription or a delivered message.

## Interface

Sticky header with the seal, the name, primary navigation, and a Donate action. Below 900px the same links move into a Menu panel that is keyboard operable, closes on Escape, and traps focus. Footer repeats navigation, carries the newsletter form, and links to Privacy and Terms. Skip link, one `h1`, landmarks, visible focus, 44px targets, no horizontal overflow from 280px up, and `prefers-reduced-motion` respected (no essential motion).

## SEO

Unique titles and meta descriptions, root-relative canonicals, Open Graph image from the seal, `robots.txt`, and a generated sitemap. Set `PUBLIC_SITE_URL` at build time for absolute sitemap and social URLs. The domain is not known and is not invented in the page copy.

## License

The site code is AGPLv3.
