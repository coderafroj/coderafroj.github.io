"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import WordmarkFlip from "./WordmarkFlip";
import { useSiteData } from "@/context/SiteDataContext";
import { safeHref } from "@/lib/security";

export default function Hero() {
  const { config } = useSiteData();
  const { brand, hero } = config;
  const lines = hero.terminalLines;

  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lines.length === 0) return;
    if (lineIndex >= lines.length) {
      const t = setTimeout(() => setDone(true), 250);
      return () => clearTimeout(t);
    }
    const current = lines[lineIndex]?.text || "";
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 18);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, 200);
    return () => clearTimeout(t);
  }, [lineIndex, charIndex, lines]);

  return (
    <header id="home" className="relative pt-24 pb-12 md:pt-28 md:pb-16 overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        {/* Top editorial status strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase border border-border px-3 py-1.5 text-fg-dim">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            {hero.availabilityBadge}
          </div>
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-muted">
            {brand.creatorsLabel}
          </span>
        </div>

        {/* Centerpiece anoma.ly-inspired cycling wordmark */}
        <div className="py-8 md:py-16 border-b border-border">
          <WordmarkFlip
            text={brand.name}
            enabled={brand.flipEnabled}
            intervalMs={brand.flipIntervalMs}
          />
          <p className="mt-6 text-center font-mono text-[11px] md:text-xs tracking-[0.22em] uppercase text-muted max-w-2xl mx-auto">
            {brand.tagline}
          </p>
        </div>

        {/* Tight editorial heading + right-aligned positioning copy */}
        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-12 pt-10 md:pt-14 items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-display font-bold text-[clamp(2.4rem,5.8vw,5.4rem)] leading-[0.94] tracking-[-0.05em] text-fg mb-7">
              {hero.headlineLine1}
              <br />
              <span className="italic font-light text-accent">{hero.headlineAccent}</span>
              <br />
              {hero.headlineLine2}
            </h1>

            <div className="flex flex-wrap gap-2 mb-8">
              {hero.buildTags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.14em] border border-border px-2.5 py-1.5 text-fg-dim"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={safeHref(hero.primaryCtaHref, "#work")}
                className="group inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-fg font-semibold text-xs font-mono uppercase tracking-[0.18em] hover:opacity-90 transition-opacity"
              >
                {hero.primaryCtaLabel}
                <ArrowUpRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
              <a
                href={safeHref(hero.secondaryCtaHref, "#contact")}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-border text-fg font-mono text-xs uppercase tracking-[0.18em] hover:border-accent hover:text-accent transition-colors"
              >
                {hero.secondaryCtaLabel}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <p className="text-fg-dim text-sm md:text-base leading-relaxed border-l border-accent pl-4">
              {hero.bio}
            </p>

            {/* Minimal Studio Terminal */}
            <div className="border border-border bg-surface p-5 font-mono text-xs">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span className="w-2 h-2 rounded-full border border-border-strong" />
                  <span className="w-2 h-2 rounded-full border border-border-strong" />
                </div>
                <span className="text-muted text-[10px] uppercase tracking-widest">
                  {hero.terminalTitle}
                </span>
              </div>

              <div className="space-y-1.5 min-h-[126px]">
                {lines.slice(0, done ? lines.length : lineIndex + 1).map((line, i) => {
                  const isCurrent = i === lineIndex && !done;
                  const txt = isCurrent ? line.text.slice(0, charIndex) : line.text;
                  return (
                    <div
                      key={`${i}-${line.prompt}`}
                      className={line.highlight ? "text-accent font-semibold" : "text-fg-dim"}
                    >
                      <span className="text-muted mr-2">{line.prompt}</span>
                      {txt}
                      {isCurrent && <span className="caret" />}
                    </div>
                  );
                })}
                {done && <span className="caret" />}
              </div>

              <div className="mt-5 pt-4 border-t border-border grid grid-cols-3 gap-2 text-center">
                {hero.miniStats.map((st) => (
                  <div key={st.label}>
                    <div className="font-display font-bold text-lg text-fg">{st.value}</div>
                    <div className="text-[10px] text-muted uppercase tracking-wider">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
