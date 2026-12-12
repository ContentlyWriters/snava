import { BESTSELLERS, FEW_LEFT, STOCK_LEFT, type CatalogItem } from "@/lib/products";

type Key = CatalogItem["key"];

/** Red "🔥 Only 4 left" pill, or a black "Sold out" pill at 0. Nothing if no number is set. */
export function StockBadge({ itemKey, className = "" }: { itemKey: Key; className?: string }) {
  const left = STOCK_LEFT[itemKey];
  if (left === undefined && FEW_LEFT.includes(itemKey))
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-white ${className}`}
        style={{ background: "#E11D2E", boxShadow: "0 6px 18px rgba(225,29,46,0.35)" }}
      >
        🔥 Few left
      </span>
    );
  if (left === undefined) return null;
  if (left <= 0)
    return (
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-white ${className}`}
        style={{ background: "#111111", border: "1px solid rgba(255,255,255,0.25)" }}
      >
        Sold out
      </span>
    );
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-white ${className}`}
      style={{ background: "#E11D2E", boxShadow: "0 6px 18px rgba(225,29,46,0.35)" }}
    >
      🔥 Only {left} left
    </span>
  );
}

/** Yellow "★ Bestseller" pill for products listed in BESTSELLERS. */
export function BestsellerBadge({ itemKey, className = "" }: { itemKey: Key; className?: string }) {
  if (!BESTSELLERS.includes(itemKey)) return null;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.12em] ${className}`}
      style={{ background: "#FED68C", color: "#3d1c08", boxShadow: "0 6px 18px rgba(254,214,140,0.35)" }}
    >
      ★ Bestseller
    </span>
  );
}
