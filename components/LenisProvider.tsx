"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function ScrollReset() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, lenis]);

  return null;
}

/**
 * Silky desktop momentum scrolling via Lenis.
 * - Keeps native touch momentum on mobile (syncTouch: false) for app-like speed.
 * - Automatically bypassed when prefers-reduced-motion is enabled.
 */
export default function LenisProvider({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.095,
        duration: 1.15,
        smoothWheel: true,
        syncTouch: false,
      }}
    >
      <ScrollReset />
      {children}
    </ReactLenis>
  );
}
