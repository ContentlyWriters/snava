// lib/spoonsday.ts
// Spoonsday (14–20 Dec 2026). Everything Spoonsday on the site switches on
// and off by itself from these dates — nothing to change on 21 Dec.
//   - teaser (13 Dec): homepage banner says "SPOONSDAY IS COMING"
//   - live (14–20 Dec): top bar on all pages, banner "SPOONSDAY IS HERE",
//     Squad Duo in Combos, sticker tags, product-page + cart lines, T&C page
//   - after 20 Dec 11:59 PM: all of it disappears

export const SPOONSDAY = {
  /** Off (15 Dec): Spoonsday was taken off the site. Set true to bring the bar, banner, links and T&C page back. */
  enabled: false,
  teaserFrom: new Date("2026-12-12T18:30:00Z"), // 13 Dec 2026, 12:00 AM IST
  startsAt: new Date("2026-12-13T18:30:00Z"), // 14 Dec 2026, 12:00 AM IST
  endsAt: new Date("2026-12-20T18:29:59Z"), // 20 Dec 2026, 11:59 PM IST
  termsPath: "/spoonsday-terms",
  /** Shopify code: 10% off everything, 14–20 Dec, once per customer. */
  code: "SPOON10",
};

// Spoonsday colours (only used on the Spoonsday parts of the site).
export const SD = {
  ink: "#080E0A", // bar + button text
  bgFrom: "#16462C", // banner background (top)
  bgTo: "#06120C", // banner background (bottom)
  green: "#28DC6E", // buttons + headlines
  glow: "#78FFAA", // highlights
  text: "#F0F6EE", // text on dark
} as const;

export function isSpoonsdayLive(now: Date = new Date()): boolean {
  return SPOONSDAY.enabled && now >= SPOONSDAY.startsAt && now <= SPOONSDAY.endsAt;
}

export function isSpoonsdayTeaser(now: Date = new Date()): boolean {
  return SPOONSDAY.enabled && now >= SPOONSDAY.teaserFrom && now < SPOONSDAY.startsAt;
}
