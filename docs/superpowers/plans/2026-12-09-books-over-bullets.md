# Books Over Bullets website implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a static, accessible, multi-page Books Over Bullets site with honest donate and shop states and no invented facts.

**Architecture:** Astro static pages share one layout. Gift and merchandise rules live in `src/lib/selection.js` and are unit-tested. Browser scripts read query strings and form fields and write with `textContent`. Brand images are generated from the supplied seal.

**Tech Stack:** Astro 5, vanilla CSS, Fraunces, Public Sans, node:test, Puppeteer Core against system Chrome, axe-core.

## Global Constraints

- Do not copy another organization's text, photos, address, email, team, events, or statistics.
- Do not invent statistics, testimonials, staff, partners, addresses, phones, emails, prices, stock, or donation totals.
- No lorem ipsum, TODO, placeholder labels, or coming-soon text on public pages.
- No payment processor, no PayPal, no card fields.
- Gold `#d6a327` is an accent, not body text on light backgrounds.
- Logo source of truth is `public/brand/logo.png`.
- Processor hook stays in code and the README, never on a page.
- Public pages must not show setup instructions.
- AGPLv3 LICENSE.
- No secrets in the repo.
- Responsive from 280px with no horizontal overflow.
- Accessible landmarks, focus, alt text, contrast, 44px targets, reduced motion.

---

### Task 1: Brand files

**Files:** `public/brand/logo.png`, `public/brand/logo-original.jpg`, favicons, `public/og.png`, `scripts/brand.py`, `LICENSE`

- [ ] Copy the supplied PNG and JPG into `public/brand/`.
- [ ] Generate icons and the Open Graph image from the PNG only.
- [ ] Add the AGPLv3 license text.

### Task 2: Selection logic

**Files:** `src/lib/selection.js`, `tests/selection.test.mjs`

- [ ] Write failing tests for funds, amounts, product lookup, and rejected input.
- [ ] Implement the parser until the tests pass.
- [ ] Keep `processor.startCheckout` null.

### Task 3: Site shell and pages

**Files:** Astro config, layout, header, footer, global CSS, every page listed in the spec, README, sitemap script

- [ ] Build the shared chrome and all pages with original copy.
- [ ] Wire gift review, shop hold, newsletter, volunteer, and contact states.
- [ ] Add titles, descriptions, canonicals, sitemap, and robots.

### Task 4: Verification

**Files:** `tests/site.test.mjs`, `tests/ui-check.mjs`

- [ ] Build and assert routes, meta, banned phrases, and internal links.
- [ ] Open every page at 280, 390, 768, and 1280. Fix overflow and axe violations.
- [ ] Exercise donate, shop, menu, and forms.
- [ ] Save home, donate, and shop screenshots.

### Task 5: Pull request

- [ ] Review the diff for secrets, fake facts, and copied material.
- [ ] Push `cursor/books-over-bullets-site-762d` and open a PR against `main`. Do not merge.
