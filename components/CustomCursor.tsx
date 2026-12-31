"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Difference-blend editorial cursor.
 * - Uses Framer Motion values instead of React state on mousemove (zero re-renders).
 * - Stays hidden until first mouse move (no stuck dot at 0,0).
 * - Automatically disabled on touch devices and prefers-reduced-motion.
 */
export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 700, damping: 40, mass: 0.25 });
  const smoothY = useSpring(mouseY, { stiffness: 700, damping: 40, mass: 0.25 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible((v) => (v ? v : true));
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const clickable =
        Boolean(target.closest("a, button, [role='button'], input, textarea, select, label")) ||
        window.getComputedStyle(target).cursor === "pointer";
      setIsPointer(clickable);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden
      className="fixed top-0 left-0 w-7 h-7 rounded-full pointer-events-none z-[100] hidden md:block"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
        backgroundColor: "#ffffff",
        mixBlendMode: "difference",
      }}
      animate={{ scale: isPointer ? 1.9 : 1 }}
      transition={{ duration: 0.16 }}
    />
  );
}
