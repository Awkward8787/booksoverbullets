/**
 * Gift and merchandise selection.
 *
 * giving.checkoutUrl stays null until a payment processor is connected.
 * Set it to the processor URL. The follow-up page links there and adds
 * fund and amount as query parameters. See the README.
 */

export const FUNDS = [
  {
    id: "books",
    label: "Books and materials",
    text: "Books and the supplies that keep them in a room where people can reach them.",
  },
  {
    id: "rooms",
    label: "Rooms and gatherings",
    text: "A place to meet, and the care it takes to host people well.",
  },
  {
    id: "culture",
    label: "Cultural programs",
    text: "History, language, and art taught as part of the lesson.",
  },
  {
    id: "general",
    label: "Where the work needs it",
    text: "Support directed to whichever part of the work needs it most.",
  },
];

export const PRESET_AMOUNTS = [25, 50, 100, 250];

export const giving = {
  checkoutUrl: null,
};

export const PRODUCTS = [
  {
    slug: "badge-tee-white",
    name: "White tee",
    summary: "A white short-sleeve shirt with Books Over Bullets on the chest.",
    detail: "A clean white shirt for everyday wear, with the name centered where it can be read.",
    image: "/shop/badge-tee-white.jpg",
    imageAlt: "White short-sleeve shirt with Books Over Bullets on the chest",
  },
  {
    slug: "badge-tee-ivory",
    name: "Ivory tee",
    summary: "An ivory short-sleeve shirt with Books Over Bullets on the chest.",
    detail: "A warm ivory shirt for everyday wear, with the name centered on the chest.",
    image: "/shop/badge-tee-ivory.jpg",
    imageAlt: "Ivory short-sleeve shirt with Books Over Bullets on the chest",
  },
  {
    slug: "badge-tee-black",
    name: "Black tee",
    summary: "A black short-sleeve shirt with Books Over Bullets on the chest.",
    detail: "A black shirt with the name printed in gold and white on the chest.",
    image: "/shop/badge-tee-black.jpg",
    imageAlt: "Black short-sleeve shirt with Books Over Bullets on the chest",
  },
  {
    slug: "crewneck-black",
    name: "Black crewneck",
    summary: "A black crewneck with Books Over Bullets on the chest.",
    detail: "A long-sleeve crewneck for cooler days, with Books Over Bullets on the chest.",
    image: "/shop/crewneck-black.jpg",
    imageAlt: "Black crewneck sweatshirt with Books Over Bullets on the chest",
  },
  {
    slug: "carryall-tote",
    name: "Canvas tote",
    summary: "A natural canvas tote with Books Over Bullets on the front.",
    detail: "A carryall for books and daily use, with the name centered on the front.",
    image: "/shop/carryall-tote.jpg",
    imageAlt: "Natural canvas tote with Books Over Bullets on the front",
  },
];

const MIN_AMOUNT = 1;
const MAX_AMOUNT = 1_000_000;

export function productBySlug(slug) {
  return PRODUCTS.find((product) => product.slug === slug) ?? null;
}

export function fundById(id) {
  return FUNDS.find((fund) => fund.id === id) ?? null;
}

export function parseGift(searchParams) {
  const fund = fundById(searchParams.get("fund") || "");
  if (!fund) return { ok: false, reason: "fund" };

  const choice = searchParams.get("amount") || "";
  if (PRESET_AMOUNTS.includes(Number(choice)) && String(Number(choice)) === choice) {
    return { ok: true, fundId: fund.id, fundLabel: fund.label, amount: Number(choice), named: false };
  }

  if (choice !== "other") return { ok: false, reason: "amount" };

  const custom = searchParams.get("custom") || "";
  if (!/^[1-9]\d*$/.test(custom)) return { ok: false, reason: "amount" };
  const amount = Number(custom);
  if (amount < MIN_AMOUNT || amount > MAX_AMOUNT) return { ok: false, reason: "amount" };
  return { ok: true, fundId: fund.id, fundLabel: fund.label, amount, named: true };
}

export function formatDollars(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
