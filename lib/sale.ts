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
// Black Friday 2026: flat ₹50 off every single jar, ₹50 off each combo box, and
// free delivery from ₹400 instead of ₹440. Both match automatic discounts in
// Shopify Admin with the same dates.

import { BOX_HANDLES, CACAO_BOX, DESERT_CACAO, EARTH_CRUNCH, FREE_SHIPPING_THRESHOLD, GIFT_BOX, SMOKED_CACAO } from "@/lib/products";

export const SALE = {
  name: "Black Friday Sale",
  /** Rupees off each single jar. */
  flatOff: 50,
  /** Rupees off each combo box (The Classic Duo, The Chocoholic Box). */
  comboFlatOff: 50,
  /** Free delivery from this order amount while the sale runs (normally ₹440). */
  freeShippingFrom: 400,
  emoji: "🖤",
  startsAt: new Date("2026-11-25T18:30:00Z"), // 26 Nov 2026, 12:00 AM IST
  endsAt: new Date("2026-11-30T18:29:59Z"), // 30 Nov 2026, 11:59 PM IST
  endsLabel: "30 Nov, 11:59 PM",
} as const;

/** Order amount (after discounts) from which delivery is free right now. */
export function freeShippingThreshold(now: Date = new Date()): number {
  return isSaleActive(now) ? SALE.freeShippingFrom : FREE_SHIPPING_THRESHOLD;
}

export function isSaleActive(now: Date = new Date()): boolean {
  return now >= SALE.startsAt && now <= SALE.endsAt;
}

const COMBO_PRICES: number[] = [GIFT_BOX.price, CACAO_BOX.price];

/** Rupees off one item: ₹40 for a combo box, ₹50 for a single jar. */
export function saleOff(price: number, handle?: string): number {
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
    ...[EARTH_CRUNCH, SMOKED_CACAO, DESERT_CACAO, GIFT_BOX, CACAO_BOX].map((it) => pctOffMrp(it.mrp, salePrice(it.price)))
  );
}
