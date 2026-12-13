import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageSeo } from "@/lib/seo";
import Navbar from "@/components/Global/Navbar";
import Footer from "@/components/Global/Footer";
import GiftBox from "@/components/Product/GiftBox";
import { DESERT_CACAO, EARTH_CRUNCH, SQUAD_DUO } from "@/lib/products";
import { isSpoonsdayLive } from "@/lib/spoonsday";

// Spoonsday limited box. Only open 14–20 Dec 2026 (lib/spoonsday.ts);
// shows "not found" before and after.
export const metadata: Metadata = pageSeo({
  title: "Squad Duo (Limited) | Desert Cacao + Earth Crunch Peanut Butter",
  description:
    "Squad Duo (Limited): Desert Cacao + Earth Crunch, 2 × 500g, ₹529 with free delivery and free Spoonsday stickers. 14–20 Dec only.",
  path: "/products/squad-duo",
});

export const revalidate = 300;

export default function SquadDuoPage() {
  if (!isSpoonsdayLive() || !SQUAD_DUO.variantId) notFound();
  return (
    <>
      <Navbar />
      <GiftBox
        box={SQUAD_DUO}
        inside={[DESERT_CACAO, EARTH_CRUNCH]}
        titleTop="Squad"
        titleBottom="Duo"
        insideHeading="One with millet crunch. One with peanut crunch."
        ctaLabel="Add Squad Duo to Cart"
        label="LIMITED · 14–20 Dec only"
      />
      <Footer />
    </>
  );
}
