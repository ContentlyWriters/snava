import Link from "next/link";
import { SD, isSpoonsdayLive } from "@/lib/spoonsday";

/** Green top announcement bar on every page while Spoonsday is live. */
export default function SpoonsdayBar() {
  if (!isSpoonsdayLive()) return null;
  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-9 flex items-center justify-center px-3 text-center overflow-hidden"
      style={{ background: `linear-gradient(90deg, ${SD.green}, ${SD.glow}, ${SD.green})` }}
    >
      <Link href="/#combos" className="text-[10px] md:text-xs font-bold tracking-wide whitespace-nowrap" style={{ color: SD.ink }}>
        SPOONSDAY<span className="hidden sm:inline"> · Free stickers in every box</span> · Free delivery on 2 jars · Win a movie ticket* →
      </Link>
    </div>
  );
}
