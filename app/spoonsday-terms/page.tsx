import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Global/Navbar";
import Footer from "@/components/Global/Footer";
import { SD, isSpoonsdayLive } from "@/lib/spoonsday";

export const metadata: Metadata = {
  title: "Spoonsday Terms & Conditions | Snava",
  description: "Terms for the Snava Spoonsday movie ticket giveaway (14–20 Dec 2026).",
  robots: { index: false },
};

export const revalidate = 300;

const TERMS = [
  "Valid on orders placed on snava.in between 14 and 20 Dec 2026 that are successfully delivered. Refused or returned orders are not eligible.",
  "To enter: post your Snava box on your Instagram story, tag @snava.in, and tell us which flavour is your squad leader and why.",
  "Snava will choose the best post as the winner and announce it on @snava.in after all orders are delivered.",
  "Prize: 1 BookMyShow e-gift voucher worth ₹500. Not exchangeable for cash.",
  "One entry per order. Not applicable to residents of Tamil Nadu. Snava's decision is final.",
];

export default function SpoonsdayTermsPage() {
  if (!isSpoonsdayLive()) notFound();
  return (
    <>
      <Navbar />
      <main
        className="min-h-screen px-5 md:px-12 pt-36 pb-20"
        style={{ background: `linear-gradient(160deg, ${SD.bgFrom} 0%, ${SD.bgTo} 100%)` }}
      >
        <div className="max-w-2xl mx-auto">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.3em] mb-3" style={{ color: SD.glow }}>
            Spoonsday · 14–20 Dec 2026
          </p>
          <h1
            className="font-black uppercase leading-[0.95] mb-8"
            style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", color: SD.green, textShadow: "0 0 22px rgba(40,220,110,0.45)" }}
          >
            Movie ticket giveaway: Terms &amp; Conditions
          </h1>
          <ol className="space-y-4 list-decimal pl-5" style={{ color: SD.text }}>
            {TERMS.map((t) => (
              <li key={t} className="text-sm md:text-base leading-relaxed pl-1">
                {t}
              </li>
            ))}
          </ol>
          <Link
            href="/#combos"
            className="inline-flex mt-10 rounded-full px-7 py-3.5 text-xs font-black uppercase tracking-widest"
            style={{ background: SD.green, color: SD.ink }}
          >
            Shop Combos →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
