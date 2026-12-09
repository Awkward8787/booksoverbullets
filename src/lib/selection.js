/**
 * Gift and merchandise selection.
 *
 * processor.startCheckout stays null until a payment processor is connected.
 * When set, it must be a function that accepts a successful parseGift result
 * and returns a URL string. The pages do not charge a card while it is null.
 * See the README. Do not describe this hook on the public site.
 */

export const FUNDS = [
  {
    id: "books",
    label: "Books and materials",
    text: "Books and the ordinary supplies that keep them in a room where people can reach them.",
  },
  {
    id: "rooms",
    label: "Rooms and gatherings",
    text: "A place to meet, and the time and care it takes to host people all the way through.",
  },
  {
    id: "culture",
    label: "Cultural programs",
    text: "History, language, and art taught as the lesson, not as a break from it.",
  },
  {
    id: "general",
    label: "Where the work needs it",
    text: "Support that the organization can direct to whichever part of the work is short.",
  },
];

export const PRESET_AMOUNTS = [25, 50, 100, 250];

export const PRODUCTS = [
  {
    slug: "badge-tee-ivory",
    name: "Badge tee, ivory",
    summary: "A short-sleeve shirt with the seal centered on the chest.",
    detail:
      "The ivory ground leaves the black and gold of the seal intact. The mark sits in the center of the chest, large enough to read as a badge.",
    shape: "tee",
    cloth: "#f4efe4",
    rib: "#e3d8c4",
    stroke: "#c9bfae",
    patch: "",
  },
  {
    slug: "badge-tee-black",
    name: "Badge tee, black",
    summary: "A black short-sleeve shirt with the seal on an ivory patch.",
    detail:
      "On a black shirt the seal needs its own ground. An ivory patch, edged in gold, carries the full mark on the chest. The patch is sewn into the design the way a varsity letter is, rather than lost in the dark.",
    shape: "tee",
    cloth: "#161616",
    rib: "#0c0c0c",
    stroke: "#000000",
    patch: "#f4efe4",
  },
  {
    slug: "crewneck-black",
    name: "Crewneck, black",
    summary: "A black crewneck with a smaller seal on an ivory patch.",
    detail:
      "The same ivory patch, reduced, sits on the chest of a long-sleeve crewneck. The mark is quieter. The shirt is still plainly Books Over Bullets.",
    shape: "crew",
    cloth: "#161616",
    rib: "#0c0c0c",
    stroke: "#000000",
    patch: "#f4efe4",
  },
  {
    slug: "carryall-tote",
    name: "Carryall tote",
    summary: "A natural carryall with the seal centered on the face.",
    detail:
      "A bag for books. The seal is centered on the outer face, on the natural ground, with no patch behind it.",
    shape: "tote",
    cloth: "#e4cfae",
    rib: "#c2a67a",
    stroke: "#8c7048",
    patch: "",
  },
];

export const processor = {
  id: "none",
  startCheckout: null,
};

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
