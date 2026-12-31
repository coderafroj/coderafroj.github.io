"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const WORDS = ["BUILD.", "RANK.", "GROW.", "CODARAFROJ"];
const STORAGE_KEY = "codarafroj_intro_v1";

/**
 * Full-viewport atmospheric gradient intro curtain shown once per session.
 * Covers header, footer, and page content completely while words sequence
 * cleanly into "CODARAFROJ", then lifts away smoothly.
 * - Instant bypass for prefers-reduced-motion users.
 * - Includes Skip trigger for repeat/impatient visitors.
 */
export default function IntroSplash() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const alreadySeen = window.sessionStorage.getItem(STORAGE_KEY);
    if (alreadySeen) return;

    const startTimer = window.setTimeout(() => {
      setVisible(true);
      document.documentElement.style.overflow = "hidden";
    }, 0);

    const t1 = window.setTimeout(() => setStep(1), 520);
    const t2 = window.setTimeout(() => setStep(2), 1040);
    const t3 = window.setTimeout(() => setStep(3), 1560);
    const tEnd = window.setTimeout(() => {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
      setVisible(false);
      document.documentElement.style.overflow = "";
    }, 2650);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tEnd);
      document.documentElement.style.overflow = "";
    };
  }, []);

  function skip() {
    window.sessionStorage.setItem(STORAGE_KEY, "1");
    setVisible(false);
    document.documentElement.style.overflow = "";
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0.96 }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[150] flex flex-col items-center justify-center overflow-hidden bg-[#040404] select-none"
          aria-live="polite"
          aria-label="Codarafroj Studio introduction"
        >
          {/* Rich drifting gradient aurora backdrop */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 left-1/4 w-[55vw] h-[55vw] max-w-[680px] max-h-[680px] rounded-full blur-[130px] opacity-30"
            style={{
              background:
                "radial-gradient(circle, rgba(233,255,79,0.55) 0%, rgba(56,189,248,0.22) 50%, transparent 72%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 right-1/4 w-[50vw] h-[50vw] max-w-[620px] max-h-[620px] rounded-full blur-[130px] opacity-25"
            style={{
              background:
                "radial-gradient(circle, rgba(52,211,153,0.45) 0%, rgba(99,102,241,0.28) 55%, transparent 72%)",
            }}
          />

          <div className="relative z-10 px-6 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={WORDS[step]}
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -18, scale: 1.03 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className={
                  step === 3
                    ? "font-display font-extrabold text-[clamp(2.8rem,10vw,7.5rem)] tracking-[-0.05em] leading-none bg-gradient-to-r from-white via-[#e9ff4f] to-[#67e8f9] bg-clip-text text-transparent"
                    : "font-display font-bold text-[clamp(2.4rem,8vw,5.5rem)] tracking-[-0.04em] leading-none text-white"
                }
              >
                {WORDS[step]}
              </motion.div>
            </AnimatePresence>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: step === 3 ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="mt-5 font-mono text-[11px] uppercase tracking-[0.3em] text-white/60"
            >
              Web Engineering · SEO · Google &amp; Meta Ads
            </motion.p>
          </div>

          {/* Bottom progress hairline + Skip */}
          <div className="absolute bottom-8 left-6 right-6 max-w-md mx-auto flex items-center gap-4">
            <div className="flex-1 h-px bg-white/15 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#e9ff4f] to-[#67e8f9]"
                initial={{ width: "0%" }}
                animate={{ width: `${((step + 1) / WORDS.length) * 100}%` }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
            </div>
            <button
              type="button"
              onClick={skip}
              className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/55 hover:text-white transition-colors cursor-pointer"
            >
              Skip →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
