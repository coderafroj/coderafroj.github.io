"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SESSION_KEY = "codarafroj_visit_pinged_v1";

/**
 * Fires a single lightweight privacy-safe visitor alert per browser session
 * to /api/track-visit (which notifies Telegram server-side).
 * Never collects personal data or touches admin routes.
 */
export default function VisitorPing() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem(SESSION_KEY)) return;

    window.sessionStorage.setItem(SESSION_KEY, "1");

    const payload = JSON.stringify({
      path: pathname || "/",
      referrer: document.referrer || "",
      screen: `${window.innerWidth}x${window.innerHeight}`,
    });

    const timer = window.setTimeout(() => {
      fetch("/api/track-visit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {
        // Silent failure — never degrade visitor UX if notification endpoint fails.
      });
    }, 900);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
