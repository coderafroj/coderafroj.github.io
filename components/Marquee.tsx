"use client";

import { ArrowUpRight } from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

const ROW_TWO = [
  "BYTECORES.IN",
  "PLAY.CODARAFROJ.ME",
  "WEBSITES THAT RANK",
  "ADS THAT CONVERT",
  "MOBILE-FIRST APPS",
  "ENCRYPTED ADMIN CMS",
];

/**
 * filaexplore.com/woods-inspired dual opposing infinite marquees:
 * Row 1: bold solid fill display ticker
 * Row 2: giant outlined stroke display ticker
 */
export default function Marquee() {
  const { config } = useSiteData();
  const track1 = [...config.marqueeItems, ...config.marqueeItems];
  const track2 = [...ROW_TWO, ...ROW_TWO];

  return (
    <section className="border-y border-border bg-[#070707] overflow-hidden select-none" aria-label="Services and live ecosystem ticker">
      <div className="py-3.5 border-b border-border overflow-hidden">
        <div className="marquee-track font-display font-extrabold text-xl md:text-3xl tracking-[-0.03em] text-fg">
          {track1.map((item, i) => (
            <span key={`r1-${item}-${i}`} className="flex items-center px-6 whitespace-nowrap">
              {item}
              <ArrowUpRight size={18} className="ml-5 text-accent" />
            </span>
          ))}
        </div>
      </div>

      <div className="py-3.5 overflow-hidden">
        <div className="marquee-track-reverse font-display font-extrabold text-2xl md:text-4xl tracking-[-0.03em] text-outline">
          {track2.map((item, i) => (
            <span key={`r2-${item}-${i}`} className="flex items-center px-7 whitespace-nowrap">
              {item}
              <span className="ml-7 font-mono text-xs text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
