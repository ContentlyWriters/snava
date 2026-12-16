// lib/products.ts
// Product catalogue used by the gift box page, the Diwali landing page and
// the homepage Diwali banner. Prices here are display prices — Shopify is
// what actually charges the customer, so keep these in sync with Shopify
// Admin if you ever change a price.

export interface CatalogItem {
  key: "earth" | "cacao" | "desert" | "giftbox" | "cacaobox" | "crunchbox";
  name: string;
  variantId: string;
  href: string;
  price: number;
  mrp: number;
  size: string;
  image: string;
  tagline: string;
  facts: string[];
}

export const EARTH_CRUNCH: CatalogItem = {
  key: "earth",
  name: "Earth Crunch",
  variantId: "gid://shopify/ProductVariant/51358572642610",
  href: "/products/earth-crunch",
  price: 269,
  mrp: 399,
  size: "500g",
  image: "/EARTH-CRUNCH.png",
  tagline: "Clean ingredients. Real crunch. Zero compromise.",
  facts: ["26g protein per 100g", "91% roasted peanuts", "No palm oil"],
};

export const SMOKED_CACAO: CatalogItem = {
  key: "cacao",
  name: "Smoked Cacao",
  variantId: "gid://shopify/ProductVariant/51358603510066",
  href: "/products/smoked-cacao",
  price: 289,
  mrp: 449,
  size: "500g",
  image: "/SMOKED-CACAO.png",
  tagline: "Real chocolate paste, not powder.",
  facts: ["20g protein per 100g", "Real chocolate paste", "Zero trans fat"],
};

// New launch (1 Nov 2026). Orders ship after Diwali — see SHIPS_AFTER_DIWALI.
// No protein claims in facts until the lab report is in.
export const DESERT_CACAO: CatalogItem = {
  key: "desert",
  name: "Desert Cacao",
  variantId: "gid://shopify/ProductVariant/68114484592946",
  href: "/products/desert-cacao",
  price: 299,
  mrp: 469,
  size: "500g",
  image: "/DESERT-CACAO.png",
  tagline: "Chocolate peanut butter with a millet crunch.",
  facts: ["Millet crisps in every spoon", "Milk chocolate + roasted peanuts", "Zero trans fat"],
};

// Shown on Desert Cacao and The Chocoholic Box while the first batch was
// being labelled. Off since Diwali ended — orders dispatch normally.
export const SHIPS_AFTER_DIWALI = false;

// Shopify fixed bundle: 1 × Earth Crunch + 1 × Smoked Cacao.
// Stock is drawn from the two jar products automatically, so the gift box
// can never sell more than the jars you actually have.
export const GIFT_BOX: CatalogItem = {
  key: "giftbox",
  name: "The Classic Duo",
  variantId: "gid://shopify/ProductVariant/68032616399154",
  href: "/products/snava-gift-box",
  price: 519,
  mrp: 848,
  size: "2 × 500g",
  image: "/EARTH-CRUNCH.png",
  tagline: "Both flavours. One box. Made for gifting.",
  facts: ["Earth Crunch + Smoked Cacao", "2 × 500g jars", "Free shipping"],
};

// Shopify fixed bundle: 1 × Smoked Cacao + 1 × Desert Cacao.
export const CACAO_BOX: CatalogItem = {
  key: "cacaobox",
  name: "The Chocoholic Box",
  variantId: "gid://shopify/ProductVariant/68114484724018",
  href: "/products/chocoholic-box",
  price: 549,
  mrp: 918,
  size: "2 × 500g",
  image: "/DESERT-CACAO.png",
  tagline: "Two chocolate Snavas. One smooth, one with crunch.",
  facts: ["Smoked Cacao + Desert Cacao", "2 × 500g jars", "Free shipping"],
};

// Shopify fixed bundle: 1 × Desert Cacao + 1 × Earth Crunch (launched as
// "Squad Duo" for Spoonsday, now a regular combo). Stock comes from the jars.
export const CRUNCH_BOX: CatalogItem = {
  key: "crunchbox",
  name: "The Crunch Box",
  variantId: "gid://shopify/ProductVariant/68967089602866",
  href: "/products/crunch-box",
  price: 529, // ₹39 less than the two jars (269 + 299), same as the other combos
  mrp: 868,
  size: "2 × 500g",
  image: "/squad-duo.png",
  tagline: "Two kinds of crunch. One box.",
  facts: ["Desert Cacao + Earth Crunch", "2 × 500g jars", "Free shipping"],
};

// Shopify handles of the 2-jar boxes (the cart shows "2 × 500g" for these).
export const BOX_HANDLES = ["snava-gift-box", "chocoholic-box", "crunch-box", "squad-duo"];

// Shopify's real shipping rule (Settings → Shipping): orders of ₹440 or more
// ship free, otherwise ₹59. Any two jars or a box clear this, even with the
// Diwali discount applied (gift box at 15% off = ₹441.15).
export const FREE_SHIPPING_THRESHOLD = 440;
export const SHIPPING_CHARGE = 59;

// "Only N left" shown on the site. Update these by hand as stock sells
// (delete a line to hide the badge; 0 shows "Sold out" and blocks Add to Cart).
export const STOCK_LEFT: Partial<Record<CatalogItem["key"], number>> = {
  cacaobox: 3, // The Chocoholic Box
  giftbox: 4, // The Classic Duo
  crunchbox: 4, // The Crunch Box
  // Smoked Cacao single jar: not set here, it is worked out in stockLeft()
  // as Chocoholic Box left + Classic Duo left.
};

// Products that show a "Few left" badge (no number). Remove a key to hide it.
export const FEW_LEFT: CatalogItem["key"][] = [];

// Products with a "NEW" tag on the combo cards.
export const NEW_ITEMS: CatalogItem["key"][] = ["crunchbox"];

// Products marked "Bestseller" on the site.
export const BESTSELLERS: CatalogItem["key"][] = ["desert", "cacaobox"];

// Timed stock changes (checked in the visitor's browser, newest match wins).
// 16 Dec 2026 (IST): until 7 PM Chocoholic 3 / Classic Duo 4,
// from 7 PM Chocoholic 2 / Classic Duo 3.
export const STOCK_SCHEDULE: { key: CatalogItem["key"]; from: Date; to?: Date; left: number }[] = [
  { key: "cacaobox", from: new Date("2026-12-16T13:30:00Z"), left: 2 }, // from 7 PM
  { key: "giftbox", from: new Date("2026-12-16T13:30:00Z"), left: 3 }, // from 7 PM
];

/** Units left to show for a product right now (undefined = no badge). */
export function stockLeft(key: CatalogItem["key"], now: Date = new Date()): number | undefined {
  // Smoked Cacao = jars in the Chocoholic Boxes + jars in the Classic Duos.
  if (key === "cacao" && STOCK_LEFT.cacao === undefined) {
    const choco = stockLeft("cacaobox", now);
    const duo = stockLeft("giftbox", now);
    if (choco !== undefined || duo !== undefined) return (choco ?? 0) + (duo ?? 0);
  }
  let left = STOCK_LEFT[key];
  for (const s of STOCK_SCHEDULE) {
    if (s.key === key && now >= s.from && (!s.to || now < s.to)) left = s.left;
  }
  return left;
}

/** True when this product has 0 left right now. */
export function isSoldOut(key: CatalogItem["key"]): boolean {
  return stockLeft(key) === 0;
}

// Most of any one product a customer can buy in a single order.
// Add a line like [SMOKED_CACAO.variantId]: 1 to limit a product per order.
export const MAX_PER_ORDER: Record<string, number> = {};

/** How many of this variant one order may contain (5 unless limited above). */
export function maxPerOrder(variantId: string): number {
  return MAX_PER_ORDER[variantId] ?? 5;
}

/** True when the catalogue product with this Shopify variant ID is sold out. */
export function isVariantSoldOut(variantId: string): boolean {
  const item = [EARTH_CRUNCH, SMOKED_CACAO, DESERT_CACAO, GIFT_BOX, CACAO_BOX, CRUNCH_BOX].find((i) => i.variantId === variantId);
  return item ? isSoldOut(item.key) : false;
}
