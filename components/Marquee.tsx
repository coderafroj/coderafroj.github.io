"use client";

import { useSiteData } from "@/context/SiteDataContext";

export default function Marquee() {
  const { config } = useSiteData();
  const items = config.marqueeItems;
  const track = [...items, ...items];

  return (
    <div className="border-y border-border bg-surface/60 overflow-hidden py-4" aria-label="Services and stack">
      <div className="marquee-track font-display font-bold text-xl md:text-2xl tracking-[-0.02em] text-fg-dim">
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center px-6 whitespace-nowrap">
            {item}
            <span className="ml-6 text-accent font-mono text-sm">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
