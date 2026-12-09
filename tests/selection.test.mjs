import assert from "node:assert/strict";
import test from "node:test";
import { FUNDS, PRESET_AMOUNTS, PRODUCTS, parseGift, processor, productBySlug } from "../src/lib/selection.js";

test("funds and suggested amounts are the public set", () => {
  assert.deepEqual(FUNDS.map((fund) => fund.id), ["books", "rooms", "culture", "general"]);
  assert.deepEqual(PRESET_AMOUNTS, [25, 50, 100, 250]);
  for (const fund of FUNDS) {
    assert.equal(typeof fund.label, "string");
    assert.ok(fund.label.length > 0);
    assert.equal(Object.hasOwn(fund, "price"), false);
  }
});

test("products have no prices or stock claims", () => {
  assert.equal(PRODUCTS.length, 4);
  const slugs = new Set();
  for (const product of PRODUCTS) {
    assert.equal(slugs.has(product.slug), false);
    slugs.add(product.slug);
    assert.equal(Object.hasOwn(product, "price"), false);
    assert.equal(Object.hasOwn(product, "stock"), false);
    assert.equal(product.name.length > 0, true);
    assert.equal(productBySlug(product.slug)?.slug, product.slug);
  }
  assert.equal(productBySlug("missing"), null);
  assert.equal(productBySlug("hold"), null);
});

test("parseGift accepts a suggested amount", () => {
  const result = parseGift(new URLSearchParams("fund=books&amount=50"));
  assert.deepEqual(result, { ok: true, fundId: "books", fundLabel: "Books and materials", amount: 50, named: false });
});

test("parseGift accepts a named whole-dollar amount", () => {
  const result = parseGift(new URLSearchParams("fund=culture&amount=other&custom=80"));
  assert.equal(result.ok, true);
  assert.equal(result.amount, 80);
  assert.equal(result.named, true);
  assert.equal(result.fundId, "culture");
});

test("parseGift rejects incomplete or hostile input", () => {
  assert.equal(parseGift(new URLSearchParams("")).ok, false);
  assert.equal(parseGift(new URLSearchParams("fund=books")).ok, false);
  assert.equal(parseGift(new URLSearchParams("fund=nope&amount=50")).ok, false);
  assert.equal(parseGift(new URLSearchParams("fund=books&amount=other&custom=0")).ok, false);
  assert.equal(parseGift(new URLSearchParams("fund=books&amount=other&custom=1.5")).ok, false);
  assert.equal(parseGift(new URLSearchParams("fund=books&amount=other&custom=1000001")).ok, false);
  assert.equal(parseGift(new URLSearchParams("fund=books&amount=other&custom=%3Cscript%3E")).ok, false);
  assert.equal(parseGift(new URLSearchParams("fund=books%22%3E&amount=50")).ok, false);
});

test("named amount wins only when Other is chosen", () => {
  const result = parseGift(new URLSearchParams("fund=general&amount=25&custom=400"));
  assert.equal(result.ok, true);
  assert.equal(result.amount, 25);
  assert.equal(result.named, false);
});

test("checkout hook is unset", () => {
  assert.equal(processor.id, "none");
  assert.equal(processor.startCheckout, null);
});
