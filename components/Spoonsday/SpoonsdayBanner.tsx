"use client";
import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { SD, SPOONSDAY, isSpoonsdayLive, isSpoonsdayTeaser } from "@/lib/spoonsday";

// Homepage Spoonsday banner. 13 Dec: "SPOONSDAY IS COMING" with a countdown
// to launch. 14–20 Dec: "SPOONSDAY IS HERE · Ends 20 Dec" with a countdown
// to the end. Hidden before and after.

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
const readClock = () => Math.floor(Date.now() / 1000);
const readServer = () => null;

function Countdown({ to }: { to: Date }) {
  const nowSec = useSyncExternalStore(subscribe, readClock, readServer);
  if (nowSec === null) return <div className="h-[58px]" aria-hidden />;
  const ms = Math.max(0, to.getTime() - nowSec * 1000);
  const parts = [
    { v: Math.floor(ms / 86_400_000), l: "Days" },
    { v: Math.floor((ms / 3_600_000) % 24), l: "Hrs" },
    { v: Math.floor((ms / 60_000) % 60), l: "Min" },
    { v: Math.floor((ms / 1000) % 60), l: "Sec" },
  ];
  return (
    <div className="flex gap-2">
      {parts.map((p) => (
        <div
          key={p.l}
          className="min-w-[52px] rounded-xl px-2 py-2 text-center"
          style={{ background: "rgba(40,220,110,0.08)", border: "1px solid rgba(120,255,170,0.25)" }}
        >
          <div className="font-black text-xl leading-none tabular-nums" style={{ color: SD.glow }}>
            {String(p.v).padStart(2, "0")}
          </div>
          <div className="text-[0.55rem] uppercase tracking-[0.2em] mt-1" style={{ color: "rgba(240,246,238,0.55)" }}>
            {p.l}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SpoonsdayBanner() {
  const live = isSpoonsdayLive();
  if (!live && !isSpoonsdayTeaser()) return null;

  return (
    <section className="px-5 md:px-12 pt-10 md:pt-14 max-w-7xl mx-auto" aria-label="Spoonsday">
      <div
        className="relative overflow-hidden rounded-[28px] grid md:grid-cols-[1.25fr_1fr] items-center"
        style={{
          background: `radial-gradient(ellipse at 80% 40%, rgba(40,220,110,0.30) 0%, rgba(40,220,110,0) 55%), linear-gradient(160deg, ${SD.bgFrom} 0%, ${SD.bgTo} 100%)`,
          boxShadow: "0 24px 64px rgba(6,18,12,0.45), inset 0 0 0 1px rgba(120,255,170,0.18)",
        }}
      >
        {/* faint scan lines for the "doom" feel */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "repeating-linear-gradient(0deg, #78FFAA 0 1px, transparent 1px 6px)" }}
        />

        {/* ── Left: the message ── */}
        <div className="relative px-6 py-9 md:px-12 md:py-12 order-2 md:order-1">
          <p className="text-[0.66rem] font-bold uppercase tracking-[0.3em] mb-3" style={{ color: SD.glow }}>
            {live ? "Spoonsday is here · Ends 20 Dec" : "Spoonsday is coming · Starts 14 Dec"}
          </p>
          <h2
            className="font-black uppercase leading-[0.9] mb-4"
            style={{
              fontSize: "clamp(2.3rem, 5.2vw, 4.3rem)",
              color: SD.green,
              textShadow: "0 0 24px rgba(40,220,110,0.55), 0 0 2px rgba(120,255,170,0.9)",
            }}
          >
            Win a
            <br />
            <span style={{ color: SD.text, textShadow: "none" }}>movie ticket</span> 🎟️
          </h2>
          <p className="text-sm md:text-base mb-5 max-w-md" style={{ color: "rgba(240,246,238,0.75)" }}>
            Order any jar or combo on snava.in. Every order gets a chance to win.
          </p>

          {/* how to enter */}
          <ol className="grid gap-2 mb-6 max-w-md">
            {[
              "Order between 14–20 Dec",
              "Post your Snava box on your Instagram story & tag @snava.in",
              "Tell us your squad leader flavour, and why",
            ].map((t, i) => (
              <li key={t} className="flex items-start gap-3 text-[0.8rem] font-medium" style={{ color: SD.text }}>
                <span
                  className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[0.7rem] font-black"
                  style={{ background: SD.green, color: SD.ink }}
                >
                  {i + 1}
                </span>
                <span className="pt-0.5">{t}</span>
              </li>
            ))}
          </ol>

          <ul className="flex flex-wrap gap-2 mb-6 text-[0.72rem] font-semibold" style={{ color: SD.text }}>
            {["🎁 Free stickers in every box", "🚚 Free delivery on 2 jars"].map((t) => (
              <li key={t} className="rounded-full px-3 py-1.5" style={{ background: "rgba(240,246,238,0.08)", border: "1px solid rgba(120,255,170,0.2)" }}>
                {t}
              </li>
            ))}
            <li className="rounded-full px-3 py-1.5 font-bold" style={{ border: `1px dashed ${SD.glow}`, color: SD.glow }}>
              Extra 10% off: {SPOONSDAY.code}
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/#combos"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-black uppercase tracking-widest transition-transform duration-300 hover:scale-105"
              style={{ background: SD.green, color: SD.ink, boxShadow: "0 0 28px rgba(40,220,110,0.45)" }}
            >
              Shop Combos →
            </Link>
            <Countdown to={live ? SPOONSDAY.endsAt : SPOONSDAY.startsAt} />
          </div>
          <p className="mt-4 text-[0.65rem]" style={{ color: "rgba(240,246,238,0.45)" }}>
            <Link href={SPOONSDAY.termsPath} className="underline underline-offset-2">
              T&amp;C apply
            </Link>
          </p>
        </div>

        {/* ── Right: the ticket ── */}
        <div className="relative order-1 md:order-2 flex items-center justify-center px-6 pt-10 pb-2 md:py-12">
          <div className="relative w-full max-w-[360px] -rotate-6 sd-float">
            <div
              className="relative flex rounded-2xl overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${SD.green} 0%, ${SD.glow} 100%)`,
                boxShadow: "0 0 60px rgba(40,220,110,0.45), 0 20px 40px rgba(0,0,0,0.45)",
              }}
            >
              {/* main part */}
              <div className="flex-1 p-5 md:p-6" style={{ color: SD.ink }}>
                <p className="text-[0.6rem] font-black uppercase tracking-[0.35em] opacity-70">Admit one</p>
                <p className="font-black uppercase leading-none mt-2" style={{ fontSize: "clamp(1.6rem, 3vw, 2.1rem)" }}>
                  Spoonsday
                </p>
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] mt-1">Movie night on us</p>
                <div className="mt-4 flex items-end justify-between">
                  <div>
                    <p className="text-[0.55rem] uppercase tracking-[0.2em] opacity-70">Your chance to</p>
                    <p className="font-black text-2xl leading-none">WIN 🍿</p>
                  </div>
                  <p className="text-[0.55rem] uppercase tracking-[0.2em] opacity-70 text-right">
                    14–20 Dec
                    <br />
                    Row S · Seat 10
                  </p>
                </div>
              </div>
              {/* perforation */}
              <div className="relative w-0 border-l-2 border-dashed my-3" style={{ borderColor: "rgba(8,14,10,0.35)" }} />
              {/* stub */}
              <div className="w-[70px] flex items-center justify-center" style={{ background: "rgba(8,14,10,0.08)" }}>
                <p
                  className="text-[0.6rem] font-black uppercase tracking-[0.3em] whitespace-nowrap"
                  style={{ color: SD.ink, writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  @snava.in
                </p>
              </div>
              {/* notches */}
              <span aria-hidden className="absolute -top-3 right-[58px] w-6 h-6 rounded-full" style={{ background: SD.bgFrom }} />
              <span aria-hidden className="absolute -bottom-3 right-[58px] w-6 h-6 rounded-full" style={{ background: SD.bgTo }} />
            </div>

            {/* jars peeking under the ticket */}
            <div className="relative flex justify-center -mt-4 md:-mt-6 rotate-6">
              <div className="relative w-[34%] aspect-[3/4] -mr-4 -rotate-6">
                <Image src="/EARTH-CRUNCH.png" alt="Earth Crunch" fill sizes="140px" className="object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)]" />
              </div>
              <div className="relative w-[38%] aspect-[3/4] z-10">
                <Image src="/DESERT-CACAO.png" alt="Desert Cacao" fill sizes="160px" className="object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)]" />
              </div>
              <div className="relative w-[34%] aspect-[3/4] -ml-4 rotate-6">
                <Image src="/SMOKED-CACAO.png" alt="Smoked Cacao" fill sizes="140px" className="object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.5)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes sdFloat { 0%,100% { transform: rotate(-6deg) translateY(0); } 50% { transform: rotate(-6deg) translateY(-8px); } }
        .sd-float { animation: sdFloat 4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .sd-float { animation: none; } }
      `}</style>
    </section>
  );
}
