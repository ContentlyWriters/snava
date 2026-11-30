// lib/tracking.ts
// Order tracking. Snava ships through Shiprocket and NimbusPost (whichever is
// cheaper per order). Every shipment gets an AWB (tracking) number. On the
// Track page the customer enters it and picks which company shipped it.
//
// BRANDED_TRACKING_URL: once the branded tracking page is set up in
// Shiprocket (it lets customers search by order ID or phone number), paste its
// link here, e.g. "https://track.snava.in". The Track page then shows a
// button for it. Leave it empty until then.
export const BRANDED_TRACKING_URL = "";

export const WHATSAPP_NUMBER = "918233592208";

// NIMBUS_TRACKING_URL: NimbusPost's public tracking link with {awb} where the
// tracking number goes, copied from a real NimbusPost tracking SMS/email, e.g.
// "https://.../tracking/{awb}". While it's empty, the NimbusPost button opens
// WhatsApp with the AWB filled in, so we can send the status by hand.
export const NIMBUS_TRACKING_URL: string = "https://app.nimbuspost.com/track/efiT3TJLZy/{awb}";

export function nimbusTrackingUrl(awb: string): string | null {
  if (!NIMBUS_TRACKING_URL) return null;
  return NIMBUS_TRACKING_URL.replace("{awb}", encodeURIComponent(awb));
}

export function awbTrackingUrl(awb: string): string {
  return `https://shiprocket.co/tracking/${encodeURIComponent(awb)}`;
}

/** "#1054", "1054", "SN1054"-style inputs are order numbers, not AWBs. */
export function looksLikeOrderNumber(value: string): boolean {
  return /^#?\d{3,5}$/.test(value.trim());
}
