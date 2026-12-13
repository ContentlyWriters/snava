"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { SALE, effectivePrice, formatINR, isSaleActive, pctOffMrp, salePrice } from "@/lib/sale";
import StickyAddToCart from "@/components/Shop/StickyAddToCart";
import { EARTH_CRUNCH, GIFT_BOX, SMOKED_CACAO, type CatalogItem, isSoldOut } from "@/lib/products";
import PriceTag from "@/components/Shop/PriceTag";
import { StockBadge } from "@/components/Shop/StockBadge";
import { SpoonsdayBoxLine } from "@/components/Spoonsday/SpoonsdayLine";
import GiftBoxVisual from "@/components/Shop/GiftBoxVisual";
import TrustRow from "@/components/Shop/TrustRow";
import { useAddToCart } from "@/components/Shop/useAddToCart";

const INSIDE: [CatalogItem, CatalogItem] = [EARTH_CRUNCH, SMOKED_CACAO];

// Used for both 2-jar boxes. With no props it renders The Classic Duo
// (gift box); app/products/chocoholic-box passes its own values.
export default function GiftBox({
  box = GIFT_BOX,
  inside = INSIDE,
  titleTop = "The Classic",
  titleBottom = "Duo",
  insideHeading = "One for crunch. One for chocolate.",
  ctaLabel = "Add Classic Duo to Cart",
  shipsAfterDiwali = false,
  label,
}: {
  box?: CatalogItem;
  inside?: [CatalogItem, CatalogItem];
  titleTop?: string;
  titleBottom?: string;
  insideHeading?: string;
  ctaLabel?: string;
  shipsAfterDiwali?: boolean;
  /** Optional extra pill under the price (e.g. Squad Duo's "LIMITED · 14–20 Dec only"). */
  label?: string;
} = {}) {
  const [qty, setQty] = useState(1);
  const { add, addingKey } = useAddToCart();
  const adding = addingKey === box.key;
  const onSale = isSaleActive();

  useEffect(() => {
    const unit = effectivePrice(box.price);
    track("view_item", {
      value: unit,
      currency: "INR",
      items: [{ id: box.variantId, name: box.name, price: unit, quantity: 1 }],
    });
  }, [box]);

  return (
    <main className="bg-[#F3ECE2] overflow-hidden">
      {/* ── HERO ─────────────────────────────────────────── */}
      <section style={{ background: "#6F371E" }}>
        <div className="grid md:grid-cols-2 md:min-h-[92vh]">
          {/* Visual — first on mobile */}
          <div
            className="relative order-1 md:order-2 flex items-center justify-center pt-24 pb-6 md:py-20 px-6"
            style={{ background: "#5a2e15" }}
          >
            <GiftBoxVisual className="aspect-square max-w-[520px]" eager jars={inside} />
            <div
              className="hidden md:block absolute bottom-5 right-5 md:bottom-7 md:right-7 rounded-[14px] px-4 py-2.5"
              style={{
                background: "rgba(111,55,30,0.82)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(143,212,241,0.18)",
              }}
            >
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em]" style={{ color: "#8FD4F1" }}>
                {titleTop} {titleBottom} · {box.size}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="relative order-2 md:order-1 flex flex-col justify-center px-6 py-10 md:px-14 md:py-20">
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-7 w-fit"
              style={{ background: "rgba(143,212,241,0.1)", border: "1px solid rgba(143,212,241,0.22)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#8FD4F1" }} />
              <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em]" style={{ color: "#8FD4F1" }}>
                Both flavours · {box.size}
              </span>
            </div>

            <p
              className="font-[family-name:var(--font-playfair)] italic mb-1"
              style={{ color: "rgba(243,236,226,0.22)", fontSize: "1rem", letterSpacing: "0.15em" }}
            >
              snava.
            </p>
            <h1
              className="font-[family-name:var(--font-playfair)] font-bold text-[#F3ECE2] leading-[1.03] mb-2"
              style={{ fontSize: "clamp(2.8rem, 5.5vw, 4rem)", letterSpacing: "-0.01em" }}
            >
              {titleTop}<br />
              <em className="italic" style={{ color: "#FED68C" }}>{titleBottom}</em>
            </h1>
            <p className="text-[0.8rem] font-light mb-7" style={{ color: "rgba(143,212,241,0.6)", letterSpacing: "0.04em" }}>
              {box.tagline}
            </p>

            {/* What's inside */}
            <div className="grid grid-cols-2 gap-3 mb-8 max-w-md">
              {inside.map((p) => (
                <Link
                  key={p.key}
                  href={p.href}
                  className="rounded-2xl px-4 py-3 transition-colors hover:bg-white/5"
                  style={{ background: "rgba(143,212,241,0.07)", border: "1px solid rgba(143,212,241,0.16)" }}
                >
                  <p className="text-sm font-bold" style={{ color: "#F3ECE2" }}>{p.name}</p>
                  <p className="text-[0.68rem] mt-0.5" style={{ color: "rgba(243,236,226,0.5)" }}>
                    {p.size} · {p.facts[0]}
                  </p>
                </Link>
              ))}
            </div>

            <div className="mb-7">
              <PriceTag item={box} qty={qty} tone="dark" />
              <StockBadge itemKey={box.key} className="mt-3" />
              {label && (
                <span
                  className="mt-3 ml-2 inline-flex items-center rounded-full px-3 py-1 text-[0.66rem] font-bold uppercase tracking-[0.12em]"
                  style={{ background: "#28DC6E", color: "#080E0A" }}
                >
                  {label}
                </span>
              )}
              <SpoonsdayBoxLine />
            </div>

            <div className="flex items-center gap-4">
              <div
                className="flex items-center rounded-full overflow-hidden flex-shrink-0"
                style={{ background: "rgba(143,212,241,0.08)", border: "1px solid rgba(143,212,241,0.2)" }}
              >
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-11 flex items-center justify-center text-lg font-light"
                  style={{ color: "#8FD4F1" }}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="min-w-[28px] text-center text-sm font-bold" style={{ color: "#F3ECE2" }}>
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => Math.min(5, q + 1))}
                  className="w-10 h-11 flex items-center justify-center text-lg font-light"
                  style={{ color: "#8FD4F1" }}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                id="mobile-add-to-cart"
                onClick={() => add(box, qty)}
                disabled={adding || isSoldOut(box.key)}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 rounded-full font-bold uppercase transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60"
                style={{
                  background: "#FED68C",
                  color: "#3d1c08",
                  fontSize: "0.72rem",
                  letterSpacing: "0.18em",
                  padding: "15px 32px",
                  boxShadow: "0 4px 24px rgba(254,214,140,0.28)",
                }}
              >
                {isSoldOut(box.key) ? "Sold out" : adding ? "Adding…" : ctaLabel}
                {!adding && !isSoldOut(box.key) && <span className="text-base leading-none">→</span>}
              </button>
            </div>

            {shipsAfterDiwali && (
              <p className="mt-5 text-[0.72rem] font-semibold uppercase tracking-wider" style={{ color: "#F3ECE2" }}>
                📦 New launch: orders ship after Diwali
              </p>
            )}

            {onSale && (
              <p className="mt-5 text-[0.72rem] font-semibold uppercase tracking-wider" style={{ color: "#FED68C" }}>
                {SALE.emoji} {SALE.name}: {pctOffMrp(box.mrp, salePrice(box.price))}% off MRP, no code needed · ends {SALE.endsLabel}
              </p>
            )}

            <div className="mt-5">
              <TrustRow tone="dark" />
            </div>
          </div>
        </div>
      </section>

      {/* ── INSIDE THE BOX ───────────────────────────────── */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-6xl mx-auto">
        <p className="text-[#A2452B] text-[0.68rem] font-semibold uppercase tracking-[0.22em] mb-3 text-center">
          Inside the box
        </p>
        <h2
          className="font-[family-name:var(--font-playfair)] font-bold text-[#3d1c08] text-center leading-tight mb-12"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
        >
          {insideHeading}
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {inside.map((p, i) => (
            <div
              key={p.key}
              className="relative rounded-[28px] overflow-hidden p-7 md:p-10 flex flex-col"
              style={{ background: i === 0 ? "#A2452B" : "#6F371E" }}
            >
              <div className="relative h-[260px] mb-6">
                <Image src={p.image} alt={`${p.name} peanut butter jar, 500g`} fill sizes="(min-width: 768px) 40vw, 90vw" className="object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.4)]" />
              </div>
              <h3
                className="font-[family-name:var(--font-playfair)] font-black text-[#F3ECE2] leading-none mb-2"
                style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)" }}
              >
                {p.name}
              </h3>
              <p className="text-sm mb-5" style={{ color: "rgba(243,236,226,0.65)" }}>{p.tagline}</p>
              <ul className="space-y-1.5 mb-6">
                {p.facts.map((f) => (
                  <li key={f} className="text-sm" style={{ color: "#FED68C" }}>✓ {f}</li>
                ))}
              </ul>
              <Link
                href={p.href}
                className="mt-auto text-xs font-bold uppercase tracking-widest underline underline-offset-4"
                style={{ color: "#F3ECE2" }}
              >
                About {p.name} →
              </Link>
            </div>
          ))}
        </div>
      </section>
      {!isSoldOut(box.key) && <StickyAddToCart
        targetId="mobile-add-to-cart"
        name={`${qty} × ${box.name}`}
        price={formatINR(effectivePrice(box.price) * qty)}
        adding={adding}
        onAdd={() => add(box, qty)}
      />}
    </main>
  );
}
