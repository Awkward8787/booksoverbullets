import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { mkdir } from "node:fs/promises";
import puppeteer from "puppeteer-core";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");
const dist = path.resolve("dist");
const artifacts = "/opt/cursor/artifacts";
const port = 4177;

const routes = [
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
  "/404.html",
];

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".xml": "application/xml",
  ".webmanifest": "application/manifest+json",
  ".txt": "text/plain; charset=utf-8",
};

function fileFor(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]);
  const rel = clean.replace(/^\//, "");
  const file = clean.endsWith("/") ? path.join(dist, rel, "index.html") : path.join(dist, rel);
  if (!file.startsWith(dist)) return null;
  return file;
}

const server = createServer(async (req, res) => {
  try {
    const file = fileFor(req.url || "/");
    const body = await readFile(file);
    const ext = path.extname(file);
    res.writeHead(200, { "content-type": types[ext] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("missing");
  }
});

await new Promise((resolve) => server.listen(port, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${port}`;
const failures = [];

function fail(message) {
  failures.push(message);
  console.error(message);
}

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome-stable",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

async function open(page, route) {
  const response = await page.goto(`${origin}${route}`, { waitUntil: "networkidle0", timeout: 30000 });
  if (!response || response.status() >= 400) fail(`${route} status ${response?.status()}`);
  await page.evaluate(async () => {
    if (document.fonts) await document.fonts.ready;
  });
}

async function measure(page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const sw = document.documentElement.scrollWidth;
    const bad = [];
    for (const el of document.body.querySelectorAll("*")) {
      const rect = el.getBoundingClientRect();
      if (rect.width < 1 && rect.height < 1) continue;
      if (rect.right > vw + 1 || rect.left < -1) {
        bad.push({
          tag: el.tagName,
          className: String(el.className).slice(0, 90),
          left: Math.round(rect.left),
          right: Math.round(rect.right),
        });
      }
    }
    return { sw, vw, bad: bad.slice(0, 6) };
  });
}

try {
  const page = await browser.newPage();
  await mkdir(artifacts, { recursive: true });

  for (const width of [280, 390, 768, 1280]) {
    await page.setViewport({ width, height: 900, deviceScaleFactor: 1 });
    for (const route of routes) {
      await open(page, route);
      const box = await measure(page);
      if (box.sw > box.vw + 1 || box.bad.length) {
        fail(`overflow ${width} ${route} scroll ${box.sw} client ${box.vw} ${JSON.stringify(box.bad)}`);
      }
      if (width === 390 || width === 1280) {
        await page.addScriptTag({ path: axePath });
        const violations = await page.evaluate(async () => {
          const result = await window.axe.run(document, { resultTypes: ["violations"] });
          return result.violations.map((item) => ({
            id: item.id,
            impact: item.impact,
            nodes: item.nodes.slice(0, 2).map((node) => node.target.join(" ")),
          }));
        });
        if (violations.length) fail(`axe ${width} ${route} ${JSON.stringify(violations)}`);
      }
    }
  }

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await open(page, "/");
  await page.click(".menu-toggle");
  const expanded = await page.$eval(".menu-toggle", (el) => el.getAttribute("aria-expanded"));
  const menuLink = await page.$eval("#site-menu a", (el) => getComputedStyle(el).display !== "none");
  if (expanded !== "true" || !menuLink) fail("mobile menu did not open");
  await page.keyboard.press("Escape");
  const closed = await page.$eval(".menu-toggle", (el) => el.getAttribute("aria-expanded"));
  if (closed !== "false") fail("mobile menu did not close on Escape");
  await page.focus(".skip");
  const skipBox = await page.$eval(".skip", (el) => {
    const rect = el.getBoundingClientRect();
    return { top: rect.top, height: rect.height, width: rect.width };
  });
  if (skipBox.top < 0 || skipBox.height < 24 || skipBox.width < 24) fail(`skip link not visible ${JSON.stringify(skipBox)}`);

  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await open(page, "/programs/");
  const motion = await page.evaluate(() => getComputedStyle(document.body).scrollBehavior);
  if (motion === "smooth") fail("reduced motion still smooth-scrolls");

  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  await open(page, "/donate/");
  await page.click('input[name="fund"][value="books"]');
  await page.click('input[name="amount"][value="50"]');
  await Promise.all([page.waitForNavigation({ waitUntil: "networkidle0" }), page.click('button[type="submit"]')]);
  const review = await page.evaluate(() => document.body.innerText);
  if (!review.includes("Books and materials") || !review.includes("$50") || !review.includes("Write to us")) {
    fail("gift follow-up missing selection");
  }
  if (/payment successful|thank you for your donation|nothing has been charged/i.test(review)) fail("gift follow-up claims a payment");
  await page.screenshot({ path: path.join(artifacts, "gift-review.png"), fullPage: true });

  await open(page, "/shop/badge-tee-ivory/");
  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle0" }),
    page.click('a[href="/shop/hold/?piece=badge-tee-ivory"]'),
  ]);
  const hold = await page.evaluate(() => document.body.innerText);
  if (!hold.includes("Ivory tee") || !hold.includes("Write to us")) fail("shop inquiry missing");
  if (/order confirmed|payment successful|not an order/i.test(hold)) fail("shop inquiry claims an order");
  await page.screenshot({ path: path.join(artifacts, "shop-selection.png"), fullPage: true });

  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  await open(page, "/");
  await page.screenshot({ path: path.join(artifacts, "home-desktop.png"), fullPage: true });
  await open(page, "/donate/");
  await page.screenshot({ path: path.join(artifacts, "donate-desktop.png"), fullPage: true });
  await open(page, "/shop/");
  await page.screenshot({ path: path.join(artifacts, "shop-desktop.png"), fullPage: true });

  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
  await open(page, "/");
  await page.screenshot({ path: path.join(artifacts, "home-mobile.png"), fullPage: true });
  await open(page, "/donate/");
  await page.screenshot({ path: path.join(artifacts, "donate-mobile.png"), fullPage: true });
  await open(page, "/shop/");
  await page.screenshot({ path: path.join(artifacts, "shop-mobile.png"), fullPage: true });
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  await open(page, "/programs/");
  await page.screenshot({ path: path.join(artifacts, "programs-desktop.png"), fullPage: true });

  await open(page, "/contact/");
  await page.type("#contact-form input[name='name']", "Ada Lovelace");
  await page.type("#contact-form input[name='email']", "ada@example.com");
  await page.type("#contact-form textarea[name='note']", "A note about programs.");
  await page.click("#contact-form button[type='submit']");
  const contact = await page.$eval("#contact-form [data-note-status]", (el) => el.innerText);
  if (!contact.includes("We will be in touch.")) fail(`contact note failed: ${contact}`);

  await open(page, "/");
  await page.type("#newsletter-email", "reader@example.com");
  await page.click("#newsletter-form button[type='submit']");
  const news = await page.$eval("#newsletter-status", (el) => el.innerText);
  if (!news.includes("We'll keep you posted.")) fail(`newsletter failed: ${news}`);
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error(`\n${failures.length} UI failure(s)`);
  process.exit(1);
}
console.log("UI checks passed");
