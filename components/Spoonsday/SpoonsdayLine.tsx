import Link from "next/link";
import { SD, SPOONSDAY, isSpoonsdayLive } from "@/lib/spoonsday";

/** One line under the price on the single-jar pages (Spoonsday only). */
export function SpoonsdayProductLine() {
  if (!isSpoonsdayLive()) return null;
  return (
    <p className="mt-2 text-[0.75rem] font-semibold leading-snug" style={{ color: SD.glow }}>
      ✅ Free delivery on 2 jars · 🎁 Free Spoonsday stickers · Pay online: no extra fee
    </p>
  );
}

/** One line on the cart page (Spoonsday only). */
export function SpoonsdayCartLine() {
  if (!isSpoonsdayLive()) return null;
  return (
    <p
      className="mt-4 rounded-xl px-4 py-3 text-center text-xs font-semibold leading-snug"
      style={{ background: `linear-gradient(135deg, ${SD.bgFrom}, ${SD.bgTo})`, color: SD.text }}
    >
      🎟️ Spoonsday orders (14–20 Dec) get a chance to win a movie ticket.{" "}
      <Link href={SPOONSDAY.termsPath} className="underline underline-offset-2" style={{ color: SD.glow }}>
        T&amp;C apply
      </Link>
    </p>
  );
}

/** Small "FREE Spoonsday stickers 🎁" pill for the combo cards. */
export function SpoonsdayStickerTag({ className = "" }: { className?: string }) {
  if (!isSpoonsdayLive()) return null;
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] ${className}`}
      style={{ background: SD.green, color: SD.ink }}
    >
      FREE Spoonsday stickers 🎁
    </span>
  );
}

/** Small line under the price on the combo box pages (Spoonsday only). */
export function SpoonsdayBoxLine() {
  if (!isSpoonsdayLive()) return null;
  return (
    <p className="mt-3 text-[0.72rem]" style={{ color: "rgba(243,236,226,0.6)" }}>
      <Link href={SPOONSDAY.termsPath} className="underline underline-offset-2 hover:opacity-80">
        *Spoonsday offers, T&amp;C apply
      </Link>
    </p>
  );
}
