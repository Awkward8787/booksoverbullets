import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const dist = path.resolve("dist");
const origin = (process.env.PUBLIC_SITE_URL || "").replace(/\/$/, "");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith(".html") && entry.name !== "404.html") files.push(full);
  }
  return files;
}

function routeFor(file) {
  const rel = path.relative(dist, file).split(path.sep).join("/");
  if (rel === "index.html") return "/";
  const trimmed = rel.replace(/index\.html$/, "");
  return `/${trimmed}`;
}

const urls = (await walk(dist)).map((file) => `${origin}${routeFor(file)}`).sort();
const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
  ...urls.map((loc) => `  <url><loc>${loc}</loc></url>`),
  `</urlset>`,
  ``,
].join("\n");

await writeFile(path.join(dist, "sitemap.xml"), xml);
console.log(`Wrote sitemap.xml with ${urls.length} urls`);
