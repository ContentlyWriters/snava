import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Global/Navbar";
import Footer from "@/components/Global/Footer";
import { SD, SPOONSDAY, isSpoonsdayLive } from "@/lib/spoonsday";

// Spoonsday T&C. The links to this page (top bar, cart, box pages, footer)
// switch off by themselves after 20 Dec. The page itself stays live until the
// winner has received the prize — delete this folder after that.
export const metadata: Metadata = {
  title: "Spoonsday Terms & Conditions | Snava",
  description: "Terms & Conditions for Snava Spoonsday (14–20 Dec 2026): SPOON10, free delivery, free stickers, Squad Duo and the movie ticket giveaway.",
  robots: { index: false },
};

export const revalidate = 300;

const SECTIONS: { title: string; points: string[] }[] = [
  {
    title: "1. Offer period",
    points: [
      "Spoonsday runs from 14 December 2026, 12:00 AM to 20 December 2026, 11:59 PM (IST), on orders placed at snava.in only.",
    ],
  },
  {
    title: "2. Extra 10% off",
    points: [
      "An extra 10% off the selling price of products and combos on snava.in, applied automatically at checkout. No code needed.",
      "Valid from 14 to 20 December 2026.",
      "Cannot be combined with any other discount code. The code SPOON10 gives the same 10% and does not add on top.",
      "Not valid on orders already placed.",
      "Snava may withdraw the offer if it is misused.",
    ],
  },
  {
    title: "3. Free delivery",
    points: [
      "Free delivery applies to orders of 2 jars or more, and to combo boxes.",
      "Cash on Delivery is available at no extra fee.",
    ],
  },
  {
    title: "4. Free stickers",
    points: ["Every order placed during Spoonsday gets free Squad stickers, while stocks last."],
  },
  {
    title: "5. Squad Duo",
    points: [
      "Squad Duo (Desert Cacao + Earth Crunch) is a limited combo, available from 14 to 20 December 2026 or while stocks last.",
    ],
  },
  {
    title: "6. Win a movie ticket: how to enter",
    points: [
      "Place an order on snava.in between 14 and 20 December 2026.",
      "Every eligible order is entered automatically. Nothing else to do.",
    ],
  },
  {
    title: "7. Who can take part",
    points: [
      "Only orders that are successfully delivered count. Cancelled, refused or returned orders are not eligible.",
      "One entry per order.",
      "Open to residents of India aged 18 and above.",
      "Not applicable to residents of Tamil Nadu.",
    ],
  },
  {
    title: "8. Winner and prize",
    points: [
      "Snava will select one winner from all eligible orders.",
      "The winner will be announced on @snava.in after all Spoonsday orders are delivered, and contacted by phone, WhatsApp or email using the details on the order.",
      "The winner must reply within 3 days, or Snava may choose another winner.",
      "Prize: one BookMyShow e-gift voucher worth ₹500, sent digitally.",
      "The prize cannot be exchanged for cash or transferred, and is subject to BookMyShow's own terms.",
    ],
  },
  {
    title: "9. General",
    points: [
      "Snava's decision on the winner is final.",
      "Snava may change or end this offer if needed, with notice on snava.in and @snava.in.",
      "This contest is not sponsored, endorsed or run by Instagram, Meta, BookMyShow or any film studio.",
    ],
  },
];

export default function SpoonsdayTermsPage() {
  if (!SPOONSDAY.enabled) notFound();
  const live = isSpoonsdayLive();
  return (
    <>
      <Navbar />
      <main
        className="min-h-screen px-5 md:px-12 pt-32 md:pt-36 pb-20"
        style={{ background: `linear-gradient(160deg, ${SD.bgFrom} 0%, ${SD.bgTo} 100%)` }}
      >
        <div className="max-w-2xl mx-auto">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.3em] mb-3" style={{ color: SD.glow }}>
            Spoonsday · 14–20 Dec 2026
          </p>
          <h1
            className="font-black uppercase leading-[0.95] mb-10"
            style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", color: SD.green, textShadow: "0 0 22px rgba(40,220,110,0.45)" }}
          >
            Spoonsday: Terms &amp; Conditions
          </h1>

          <div className="space-y-8">
            {SECTIONS.map((sec) => (
              <section key={sec.title}>
                <h2 className="text-base md:text-lg font-bold mb-3" style={{ color: SD.glow }}>
                  {sec.title}
                </h2>
                {sec.points.length === 1 ? (
                  <p className="text-sm md:text-base leading-relaxed" style={{ color: SD.text }}>
                    {sec.points[0]}
                  </p>
                ) : (
                  <ul className="space-y-2 list-disc pl-5" style={{ color: SD.text }}>
                    {sec.points.map((pt) => (
                      <li key={pt} className="text-sm md:text-base leading-relaxed pl-1">
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {live && (
            <Link
              href="/#combos"
              className="inline-flex mt-12 rounded-full px-7 py-3.5 text-xs font-black uppercase tracking-widest"
              style={{ background: SD.green, color: SD.ink }}
            >
              Shop Combos →
            </Link>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
