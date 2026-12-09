import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");

const required = [
  "/",
  "/about/",
  "/programs/",
  "/projects/",
  "/notes/",
  "/notes/reading-in-public/",
  "/notes/pride-that-makes-room/",
  "/notes/culture-belongs-in-the-lesson/",
  "/get-involved/",
  "/donate/",
  "/donate/summary/",
  "/shop/",
  "/shop/badge-tee-white/",
  "/shop/badge-tee-ivory/",
  "/shop/badge-tee-black/",
  "/shop/crewneck-black/",
  "/shop/carryall-tote/",
  "/shop/hold/",
  "/contact/",
  "/privacy/",
  "/terms/",
];

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

function routeToFile(route) {
  const clean = route.split("#")[0].split("?")[0];
  const rel = clean.replace(/^\//, "");
  if (clean.endsWith("/")) return path.join(dist, rel, "index.html");
  return path.join(dist, rel);
}

const htmlFiles = walk(dist).filter((file) => file.endsWith(".html"));

test("required routes and the 404 exist", () => {
  for (const route of required) {
    assert.equal(statSync(routeToFile(route)).isFile(), true, route);
  }
  assert.equal(statSync(path.join(dist, "404.html")).isFile(), true);
  assert.equal(statSync(path.join(dist, "sitemap.xml")).isFile(), true);
  assert.equal(statSync(path.join(dist, "og.png")).isFile(), true);
  assert.equal(statSync(path.join(dist, "favicon.ico")).isFile(), true);
});

test("supplied seal is unchanged", () => {
  const png = createHash("sha256").update(readFileSync(path.join(root, "public/brand/logo.png"))).digest("hex");
  const jpg = createHash("sha256").update(readFileSync(path.join(root, "public/brand/logo-original.jpg"))).digest("hex");
  assert.equal(png, "074500cd4259b50f91d126e24ce80f327f648dec752b10a0d8aa50cec9b41a5f");
  assert.equal(jpg, "e7256a1527a039150e6e7736da93d8deb6324acee49a255ef6f278e1c045877a");
});

test("sitemap lists the public routes", () => {
  const xml = readFileSync(path.join(dist, "sitemap.xml"), "utf8");
  for (const route of required) assert.match(xml, new RegExp(route.replaceAll("/", "\\/")));
  assert.doesNotMatch(xml, /404/);
});

test("every page has chrome, meta, and a single heading", () => {
  assert.ok(htmlFiles.length >= required.length);
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    const name = path.relative(dist, file);
    assert.match(html, /<html lang="en">/, name);
    assert.match(html, /<title>[^<]+<\/title>/, name);
    assert.match(html, /<meta name="description" content="[^"]{40,200}"/, name);
    assert.match(html, /<meta property="og:image"/, name);
    assert.match(html, /<link rel="canonical"/, name);
    assert.match(html, /href="#main"/, name);
    assert.match(html, /<main id="main"/, name);
    assert.match(html, /<header class="site-header"/, name);
    assert.match(html, /<footer class="site-footer"/, name);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, name);
    assert.match(html, /Books Over Bullets/, name);
  }
});

test("public pages avoid unfinished or borrowed claims", () => {
  const banned = [
    /lorem(?:\s+ipsum)?/i,
    /\bipsum\b/i,
    /\btodo\b/i,
    /\bfixme\b/i,
    /\btbd\b/i,
    /coming soon/i,
    /placeholder/i,
    /crenshaw/i,
    /paypal/i,
    /4371/,
    /mailto:/i,
    /payment successful/i,
    /thank you for your donation/i,
    /order confirmed/i,
    /you(?:'|’)re subscribed/i,
    /add to cart/i,
    /\bin stock\b/i,
    /nothing has been charged/i,
    /not been charged/i,
    /does not collect/i,
    /card number/i,
    /not an order/i,
    /not a receipt/i,
    /mailing list/i,
    /does not receive/i,
    /has not been sent/i,
    /does not deliver/i,
    /not been purchased/i,
    /school badge/i,
    /this page shows/i,
    /does not take payment/i,
    /hold an address/i,
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,
  ];
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    for (const pattern of banned) {
      assert.equal(pattern.test(html), false, `${path.relative(dist, file)} matched ${pattern}`);
    }
  }
});

test("the shop states no price and the gift review states no charge", () => {
  for (const file of htmlFiles) {
    if (!file.includes(`${path.sep}shop${path.sep}`)) continue;
    const html = readFileSync(file, "utf8");
    assert.equal(/\$\d/.test(html), false, path.relative(dist, file));
  }
  const summary = readFileSync(routeToFile("/donate/summary/"), "utf8");
  const hold = readFileSync(routeToFile("/shop/hold/"), "utf8");
  assert.match(summary, /Write to us/);
  assert.match(summary, /talk with you/);
  assert.match(hold, /Write to us/);
  assert.doesNotMatch(summary, /checkoutUrl/);
});

test("internal links and images resolve", () => {
  const attr = /(?:href|src)="([^"]+)"/g;
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    for (const match of html.matchAll(attr)) {
      const value = match[1];
      if (value.startsWith("#") || value.startsWith("http:") || value.startsWith("https:") || value.startsWith("data:")) continue;
      const target = routeToFile(value);
      assert.equal(statSync(target, { throwIfNoEntry: false })?.isFile(), true, `${path.relative(dist, file)} -> ${value}`);
    }
  }
});

test("readme documents the processor hook and the license is AGPL", () => {
  const readme = readFileSync(path.join(root, "README.md"), "utf8");
  const license = readFileSync(path.join(root, "LICENSE"), "utf8");
  assert.match(readme, /checkoutUrl/);
  assert.match(readme, /PUBLIC_SITE_URL/);
  assert.match(readme, /npm run dev/);
  assert.match(license, /GNU AFFERO GENERAL PUBLIC LICENSE/);
});
