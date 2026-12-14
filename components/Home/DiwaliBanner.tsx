"use client";
import Image from "next/image";
import Link from "next/link";
import { SALE, formatINR, isSaleActive, maxSalePctOffMrp, salePrice } from "@/lib/sale";
import { BESTSELLERS, CACAO_BOX, DESERT_CACAO, EARTH_CRUNCH, GIFT_BOX, SMOKED_CACAO, STOCK_LEFT } from "@/lib/products";
import SaleCountdown from "@/components/Shop/SaleCountdown";
import { isSpoonsdayLive } from "@/lib/spoonsday";

// Homepage sale banner (black + red Black Friday look). The file keeps its old
// name so the homepage import doesn't change. It shows only while the sale in
// lib/sale.ts is running and disappears by itself when it ends.
const RED = "#E11D2E";
const ITEMS = [DESERT_CACAO, SMOKED_CACAO, EARTH_CRUNCH, CACAO_BOX, GIFT_BOX];

export default function DiwaliBanner() {
  // Spoonsday has its own banner (components/Spoonsday/SpoonsdayBanner).
  if (!isSaleActive() || !SALE.showBanner || isSpoonsdayLive()) return null;

  return (
    <section className="px-5 md:px-12 pt-10 md:pt-14 max-w-7xl mx-auto" aria-label={SALE.name}>
      <div
        className="relative overflow-hidden rounded-[28px] grid md:grid-cols-[1.35fr_1fr] items-center"
        style={{
          background: `radial-gradient(ellipse at 80% 45%, rgba(225,29,46,0.35) 0%, rgba(225,29,46,0) 60%), #0B0B0B`,
        }}
      >
        <div className="px-6 py-9 md:px-12 md:py-12 order-2 md:order-1">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.25em] mb-3" style={{ color: RED }}>
            {SALE.emoji} Black Friday · Biggest sale of the year · 26–30 Nov
          </p>
          <h2
            className="font-[family-name:var(--font-playfair)] font-black text-white leading-[0.95] mb-3"
            style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)" }}
          >
            Up to <span style={{ color: RED }}>{maxSalePctOffMrp()}% off</span>
            <br />
            MRP.
          </h2>
          <p className="text-sm md:text-base mb-6" style={{ color: "rgba(255,255,255,0.65)" }}>
            The biggest sale of the year. Every jar, every box. No code needed.
          </p>

          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-7 max-w-lg">
            {ITEMS.map((it) => (
              <li key={it.key}>
                <Link
                  href={it.href}
                  className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2 hover:border-white/30 transition-colors"
                >
                  <span className="text-sm text-white/85">
                    {it.name}
                    {BESTSELLERS.includes(it.key) && (
                      <span className="ml-2 text-[0.6rem] font-bold uppercase tracking-wider" style={{ color: "#FED68C" }}>★ Bestseller</span>
                    )}
                    {STOCK_LEFT[it.key] === 0 && (
                      <span className="ml-2 text-[0.6rem] font-bold uppercase tracking-wider text-white/50">Sold out</span>
                    )}
                    {STOCK_LEFT[it.key] !== undefined && (STOCK_LEFT[it.key] ?? 0) > 0 && (
                      <span className="ml-2 text-[0.6rem] font-bold uppercase tracking-wider" style={{ color: "#FF4D5E" }}>{STOCK_LEFT[it.key]} left</span>
                    )}
                  </span>
                  <span className="whitespace-nowrap">
                    <span className="text-xs text-white/40 line-through mr-2">{formatINR(it.mrp)}</span>
                    <span className="font-bold text-white">{formatINR(salePrice(it.price))}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mb-7">
            <SaleCountdown tone="red" />
          </div>
          <Link
            href="#products"
            className="inline-flex items-center gap-2 rounded-full font-bold uppercase transition-all duration-300 hover:-translate-y-0.5 text-white"
            style={{
              background: RED,
              fontSize: "0.72rem",
              letterSpacing: "0.18em",
              padding: "15px 30px",
              boxShadow: "0 8px 30px rgba(225,29,46,0.35)",
            }}
          >
            Shop the sale →
          </Link>
        </div>

        <Link
          href={DESERT_CACAO.href}
          className="order-1 md:order-2 relative flex justify-center items-center px-6 pt-9 md:p-8"
          aria-label={`${DESERT_CACAO.name}, now ${formatINR(salePrice(DESERT_CACAO.price))}`}
        >
          <div className="relative w-[min(52vw,320px)] aspect-square">
            <Image src={DESERT_CACAO.image} alt="" fill sizes="320px" className="object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.6)]" />
            <div
              className="absolute -top-1 -right-1 md:top-2 md:right-0 w-[88px] h-[88px] rounded-full flex flex-col items-center justify-center text-white rotate-[-8deg]"
              style={{ background: RED, boxShadow: "0 10px 30px rgba(225,29,46,0.45)" }}
            >
              <span className="text-[0.5rem] font-bold uppercase tracking-widest opacity-90">★ Bestseller</span>
              <span className="text-xl font-black leading-none">{formatINR(salePrice(DESERT_CACAO.price))}</span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
