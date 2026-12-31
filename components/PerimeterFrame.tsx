"use client";

import { useEffect, useState } from "react";

/**
 * Subtle filaexplore.com/woods-inspired fixed poster perimeter labels on large screens.
 * Frames the site like an exhibition spread without ever blocking clicks or content.
 */
export default function PerimeterFrame() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setPercent(Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div
        aria-hidden
        className="hidden xl:flex fixed left-3 top-1/2 -translate-y-1/2 z-30 pointer-events-none select-none items-center gap-3 font-mono text-[9px] tracking-[0.28em] uppercase text-muted/70 [writing-mode:vertical-rl] rotate-180"
      >
        <span className="w-px h-8 bg-border-strong" />
        <span>28.36°N · 79.43°E — BAREILLY, IN</span>
      </div>

      <div
        aria-hidden
        className="hidden xl:flex fixed right-3 top-1/2 -translate-y-1/2 z-30 pointer-events-none select-none items-center gap-3 font-mono text-[9px] tracking-[0.28em] uppercase text-muted/70 [writing-mode:vertical-rl]"
      >
        <span>SCROLL {String(percent).padStart(2, "0")}%</span>
        <span className="w-px h-8 bg-accent/60" />
      </div>
    </>
  );
}
