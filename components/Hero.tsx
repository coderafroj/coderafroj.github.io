"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Search,
  Megaphone,
  CheckCircle2,
} from "lucide-react";
import { useSiteData } from "@/context/SiteDataContext";

type HeroModeId = "build" | "rank" | "grow";

interface HeroMode {
  id: HeroModeId;
  shortLabel: string;
  label: string;
  icon: typeof Code2;
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  mobileSub: string;
  sub: string;
  points: string[];
  ctaText: string;
  ctaHref: string;
}

const MODES: HeroMode[] = [
  {
    id: "build",
    shortLabel: "Build",
    label: "Websites & Apps",
    icon: Code2,
    eyebrow: "NEXT.JS · FULL-STACK · ADMIN CMS",
    headlineTop: "Websites & apps",
    headlineAccent: "built to convert.",
    mobileSub: "Fast Next.js sites, stores & admin panels built for real business.",
    sub: "Fast, custom Next.js websites, portals, e-commerce stores, and encrypted admin panels — designed so every visitor instantly understands your business.",
    points: [
      "bytecores.in — Live institute portal & CodeLabs",
      "play.coderafroj.me — 371 MCQs & live quiz engine",
      "App-smooth mobile UX & fast page speed",
    ],
    ctaText: "Book Project",
    ctaHref: "/book?service=Website%20%2F%20Web%20App",
  },
  {
    id: "rank",
    shortLabel: "SEO",
    label: "Rank on Google",
    icon: Search,
    eyebrow: "TECHNICAL SEO · LOCAL & INDIA RANKING",
    headlineTop: "Get found first",
    headlineAccent: "when buyers search.",
    mobileSub: "Technical SEO, schema & speed engineered for Google ranking.",
    sub: "Clean semantic architecture, rich JSON-LD schema, dynamic Open Graph images, and buyer-intent keyword targeting for Bareilly, India & worldwide.",
    points: [
      "Technical SEO & Core Web Vitals optimization",
      "Local Bareilly + Pan-India keyword architecture",
      "Rich schema & AI search visibility (GEO)",
    ],
    ctaText: "Start SEO",
    ctaHref: "/book?service=SEO%20%26%20Google%20Ranking",
  },
  {
    id: "grow",
    shortLabel: "Ads",
    label: "Meta & Google Ads",
    icon: Megaphone,
    eyebrow: "PAID ADS · FUNNELS · LEAD GENERATION",
    headlineTop: "Turn ad clicks",
    headlineAccent: "into real clients.",
    mobileSub: "ROI-focused Meta & Google Ads paired with converting pages.",
    sub: "ROI-focused Instagram, Facebook & Google Ads paired with bespoke landing pages, conversion tracking, and encrypted lead delivery straight to Telegram & Admin.",
    points: [
      "High-converting ad creatives & landing funnels",
      "Meta Pixel, Conversions API & Google tracking",
      "Instant Telegram & encrypted order notifications",
    ],
    ctaText: "Launch Ads",
    ctaHref: "/book?service=Google%20%26%20Meta%20Ads",
  },
];

export default function Hero() {
  const { config } = useSiteData();
  const [activeId, setActiveId] = useState<HeroModeId>("build");
  const mode = MODES.find((m) => m.id === activeId) || MODES[0];

  return (
    <header
      id="home"
      className="relative min-h-[100svh] md:min-h-[92svh] flex flex-col justify-center pt-20 pb-24 md:pt-28 md:pb-16 overflow-x-clip"
    >
      {/* Subtle monochrome studio light behind headline */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] max-w-[960px] h-[460px] rounded-full blur-[130px] opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(161,161,170,0.06) 52%, transparent 74%)",
        }}
      />

      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-5 md:px-8">
        {/* Top availability line */}
        <div className="flex items-center justify-between gap-3 mb-6 md:mb-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="sm:hidden">Available · Bareilly, IN</span>
            <span className="hidden sm:inline">{config.hero.availabilityBadge}</span>
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            {config.brand.name} · BAREILLY, IN
          </span>
        </div>

        {/* Single-row segmented switcher — ultra compact on mobile (42px height) */}
        <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl mb-7 md:mb-10 w-full sm:w-auto">
          {MODES.map((m) => {
            const Icon = m.icon;
            const active = m.id === activeId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveId(m.id)}
                className={`relative inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                  active ? "text-[#09090b] font-semibold" : "text-fg-dim hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-clean-mode"
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 440, damping: 34 }}
                  />
                )}
                <Icon size={13} className="relative z-10 flex-shrink-0" />
                <span className="relative z-10 sm:hidden">{m.shortLabel}</span>
                <span className="relative z-10 hidden sm:inline">{m.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={mode.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="grid lg:grid-cols-[1.25fr_0.75fr] gap-8 lg:gap-14 items-center"
          >
            {/* Left headline + clear CTA */}
            <div>
              <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-muted mb-3 md:mb-4">
                {mode.eyebrow}
              </p>

              <h1 className="font-display font-extrabold text-[clamp(2.5rem,10.5vw,5.8rem)] leading-[0.95] tracking-[-0.045em] text-white mb-4 md:mb-6">
                {mode.headlineTop}
                <br />
                <span className="font-serif italic font-semibold text-zinc-300">
                  {mode.headlineAccent}
                </span>
              </h1>

              <p className="text-fg-dim text-[15px] md:text-lg max-w-xl leading-relaxed mb-6 md:mb-9">
                <span className="sm:hidden">{mode.mobileSub}</span>
                <span className="hidden sm:inline">{mode.sub}</span>
              </p>

              {/* Crisp side-by-side CTAs on mobile & desktop */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5">
                <Link
                  href={mode.ctaHref}
                  className="group inline-flex items-center justify-center gap-1.5 px-4 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white text-[#09090b] font-mono font-bold text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] hover:bg-zinc-200 transition-colors"
                >
                  {mode.ctaText}
                  <ArrowUpRight
                    size={14}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Link>
                <a
                  href="#work"
                  className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-7 py-3.5 sm:py-4 rounded-full border border-white/16 text-white font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] hover:border-white/40 transition-colors"
                >
                  View Work
                </a>
              </div>

              {/* Compact live proof strip visible on mobile right above fold */}
              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between gap-3 lg:hidden">
                <a
                  href="https://bytecores.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim hover:text-white"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  bytecores.in
                  <ArrowUpRight size={11} />
                </a>
                <a
                  href="https://play.coderafroj.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim hover:text-white"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  play.coderafroj.me
                  <ArrowUpRight size={11} />
                </a>
              </div>
            </div>

            {/* Right desktop studio card */}
            <div className="hidden lg:block rounded-[24px] border border-white/10 bg-[#111114]/90 backdrop-blur-2xl p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-white/8 pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Live Studio Proof
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
                  Build · SEO · Ads
                </span>
              </div>

              <ul className="space-y-4">
                {mode.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-[15px] text-zinc-200">
                    <CheckCircle2 size={16} className="mt-0.5 text-white flex-shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-white/8 flex items-center justify-between gap-4">
                <Link
                  href="/about"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim hover:text-white transition-colors"
                >
                  About Afroj →
                </Link>
                <Link
                  href={mode.ctaHref}
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-white hover:underline"
                >
                  Order in 60s ↗
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </header>
  );
}
