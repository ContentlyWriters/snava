import Link from "next/link";
import { SD, SPOONSDAY, isSpoonsdayLive } from "@/lib/spoonsday";

/** Green top announcement bar on every page while Spoonsday is live. */
export default function SpoonsdayBar() {
  if (!isSpoonsdayLive()) return null;
  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-9 flex items-center justify-center gap-2 px-3 text-center overflow-hidden"
      style={{ background: SD.green }}
    >
      <Link href="/#combos" className="text-[10px] md:text-xs font-bold tracking-wide whitespace-nowrap" style={{ color: SD.ink }}>
        🎟️ SPOONSDAY: Win a movie ticket*<span className="hidden md:inline"> · Free stickers in every box · Free delivery on 2 jars</span> · <span className="md:hidden">10% off auto →</span><span className="hidden md:inline">Extra 10% off, no code needed →</span>
      </Link>
      <Link
        href={SPOONSDAY.termsPath}
        className="text-[9px] md:text-[11px] font-semibold underline underline-offset-2 whitespace-nowrap"
        style={{ color: SD.ink, opacity: 0.75 }}
      >
        *T&amp;C apply
      </Link>
    </div>
  );
}
