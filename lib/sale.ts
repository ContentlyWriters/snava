// lib/sale.ts
// Single source of truth for site-wide sales shown on the frontend.
//
// The actual discount is applied by Shopify, not by this file: there must be
// an automatic discount in Shopify Admin with the same amount and the same
// start/end time. This file only controls what the website DISPLAYS. If you
// change the dates or amount, change them in both places so the site and
// checkout keep showing the same price.
//
// Everything sale-related on the site (prices, badges, the announcement bar,
// the homepage sale banner) switches on and off by itself at startsAt/endsAt.
//
// Extra 10% off everything (jars and combos), 14–20 Dec 2026. Matches the
// Shopify automatic discount "Extra 10% off" with the same dates.
// Free delivery stays at ₹440.
// (Black Friday 2026 used flatOff/comboFlatOff: ₹50 off, free delivery from ₹400.)

import { BOX_HANDLES, CACAO_BOX, CRUNCH_BOX, DESERT_CACAO, EARTH_CRUNCH, FREE_SHIPPING_THRESHOLD, GIFT_BOX, SMOKED_CACAO } from "@/lib/products";

export const SALE = {
  name: "Limited-time offer",
  /** Percent off every item (0.10 = 10%). When set, it is used instead of the flat amounts below. */
  pctOff: 0.1 as number | null,
  /** Rupees off each single jar (used when pctOff is null). */
  flatOff: 50,
  /** Rupees off each combo box (used when pctOff is null). */
  comboFlatOff: 50,
  /** Free delivery from this order amount while the sale runs (normally ₹440). */
  freeShippingFrom: 440,
  emoji: "⚡",
  /** Show the big homepage sale banner (components/Home/DiwaliBanner). */
  showBanner: false,
  /** Short line shown on the jar pages during the sale. */
  tagline: "extra 10% off, already applied to this price",
  startsAt: new Date("2026-12-13T18:30:00Z"), // 14 Dec 2026, 12:00 AM IST
  endsAt: new Date("2026-12-20T18:29:59Z"), // 20 Dec 2026, 11:59 PM IST
  endsLabel: "20 Dec, 11:59 PM",
};

/** Order amount (after discounts) from which delivery is free right now. */
export function freeShippingThreshold(now: Date = new Date()): number {
  return isSaleActive(now) ? SALE.freeShippingFrom : FREE_SHIPPING_THRESHOLD;
}

export function isSaleActive(now: Date = new Date()): boolean {
  return now >= SALE.startsAt && now <= SALE.endsAt;
}

const COMBO_PRICES: number[] = [GIFT_BOX.price, CACAO_BOX.price, CRUNCH_BOX.price];

/** Rupees off one item: pctOff of the price (to the paisa), or the flat amount. */
export function saleOff(price: number, handle?: string): number {
  if (SALE.pctOff) return Math.round(price * SALE.pctOff * 100) / 100;
  const isCombo = handle ? BOX_HANDLES.includes(handle) : COMBO_PRICES.includes(price);
  return isCombo ? SALE.comboFlatOff : SALE.flatOff;
}

/** Price of one item after the sale discount. */
export function salePrice(price: number): number {
  return Math.max(0, price - saleOff(price));
}

/** The price a customer actually pays right now for a given list price. */
export function effectivePrice(price: number, now: Date = new Date()): number {
  return isSaleActive(now) ? salePrice(price) : price;
}

/** ₹269 for whole rupees, ₹228.65 when there are paise. */
export function formatINR(amount: number): string {
  const rounded = Math.round(amount * 100) / 100;
  const hasPaise = !Number.isInteger(rounded);
  return `₹${rounded.toLocaleString("en-IN", {
    minimumFractionDigits: hasPaise ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

/** Whole-number % off MRP, rounded down so we never overstate it. */
export function pctOffMrp(mrp: number, pay: number): number {
  if (!mrp || mrp <= 0) return 0;
  return Math.floor(((mrp - pay) / mrp) * 100);
}

/** Biggest % off MRP across the range during the sale ("Up to 46% off MRP"). */
export function maxSalePctOffMrp(): number {
  return Math.max(
    ...[EARTH_CRUNCH, SMOKED_CACAO, DESERT_CACAO, GIFT_BOX, CACAO_BOX, CRUNCH_BOX].map((it) => pctOffMrp(it.mrp, salePrice(it.price)))
  );
}

/** Red badge text for the extra sale discount, e.g. "🥄 EXTRA 10% OFF". */
export function extraOffLabel(): string {
  return SALE.pctOff ? `${SALE.emoji} EXTRA ${Math.round(SALE.pctOff * 100)}% OFF` : `${SALE.emoji} EXTRA ₹${SALE.flatOff} OFF`;
}
