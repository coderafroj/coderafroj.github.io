"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

interface WordmarkStyle {
  label: string;
  fontFamily: string;
  weight: number;
  letterSpacing: string;
  fontStyle?: "normal" | "italic";
  scale?: number;
  skewX?: number;
  textTransform?: "uppercase" | "lowercase" | "none";
}

const WORDMARK_STYLES: WordmarkStyle[] = [
  {
    label: "DISPLAY",
    fontFamily: "var(--font-bricolage), sans-serif",
    weight: 800,
    letterSpacing: "-0.06em",
    scale: 1,
    textTransform: "uppercase",
  },
  {
    label: "BRUSH",
    fontFamily: "var(--font-marker), cursive",
    weight: 400,
    letterSpacing: "0.02em",
    scale: 0.96,
    skewX: -6,
    textTransform: "uppercase",
  },
  {
    label: "WIDE",
    fontFamily: "var(--font-syne), sans-serif",
    weight: 800,
    letterSpacing: "-0.04em",
    scale: 0.88,
    textTransform: "uppercase",
  },
  {
    label: "EDITORIAL",
    fontFamily: "var(--font-playfair), Georgia, serif",
    weight: 800,
    fontStyle: "italic",
    letterSpacing: "-0.03em",
    scale: 1.02,
    textTransform: "none",
  },
  {
    label: "GOTHIC",
    fontFamily: "var(--font-gothic), serif",
    weight: 400,
    letterSpacing: "0.01em",
    scale: 1.06,
    textTransform: "none",
  },
  {
    label: "PIXEL",
    fontFamily: "var(--font-pixel), monospace",
    weight: 700,
    letterSpacing: "-0.04em",
    scale: 0.72,
    textTransform: "uppercase",
  },
  {
    label: "MONO",
    fontFamily: "var(--font-jetbrains), monospace",
    weight: 600,
    letterSpacing: "-0.05em",
    scale: 0.88,
    textTransform: "lowercase",
  },
];

interface WordmarkFlipProps {
  text: string;
  enabled?: boolean;
  intervalMs?: number;
  className?: string;
}

/**
 * Inspired by anoma.ly's cycling brand wordmark — steps crisply across
 * 7 distinct typefaces (Display, Brush, Wide, Editorial Serif, Gothic,
 * Pixel, Mono). Pauses on hover, click to advance, freezes automatically
 * for prefers-reduced-motion users.
 */
function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function WordmarkFlip({
  text,
  enabled = true,
  intervalMs = 420,
  className = "",
}: WordmarkFlipProps) {
  const [styleIndex, setStyleIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (!enabled || paused || reducedMotion) return;
    const clamped = Math.max(150, Math.min(intervalMs, 4000));
    const id = window.setInterval(() => {
      setStyleIndex((i) => (i + 1) % WORDMARK_STYLES.length);
    }, clamped);
    return () => window.clearInterval(id);
  }, [enabled, paused, reducedMotion, intervalMs]);

  const current = WORDMARK_STYLES[styleIndex];
  const displayText =
    current.textTransform === "lowercase"
      ? text.toLowerCase()
      : current.textTransform === "uppercase"
      ? text.toUpperCase()
      : text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();

  return (
    <button
      type="button"
      onClick={() => setStyleIndex((i) => (i + 1) % WORDMARK_STYLES.length)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label={`${text} wordmark — click to cycle typeface (currently ${current.label})`}
      className={`group relative flex flex-col items-center justify-center w-full cursor-pointer select-none focus-visible:outline-none ${className}`}
    >
      <div className="relative flex items-center justify-center w-full min-h-[clamp(76px,15vw,210px)] overflow-hidden">
        <span
          className="block whitespace-nowrap text-fg leading-[0.88] text-center will-change-transform group-hover:text-accent transition-colors duration-150"
          style={{
            fontFamily: current.fontFamily,
            fontWeight: current.weight,
            fontStyle: current.fontStyle || "normal",
            letterSpacing: current.letterSpacing,
            fontSize: `clamp(2.3rem, 12.2vw, 10.5rem)`,
            transform: `scale(${current.scale || 1}) skewX(${current.skewX || 0}deg)`,
          }}
        >
          {displayText}
        </span>
      </div>

      <span className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.26em] uppercase text-muted group-hover:text-fg transition-colors">
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        {String(styleIndex + 1).padStart(2, "0")} / {String(WORDMARK_STYLES.length).padStart(2, "0")}
        <span className="text-border-strong">—</span>
        {current.label}
        {paused && !reducedMotion && <span className="text-accent">[PAUSED]</span>}
      </span>
    </button>
  );
}
