"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";
import { useEffect } from "react";

/** Soft radial spotlight that follows the pointer for a premium AI-console feel. */
export function CursorGlow() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);

  if (reduce) {
    return null;
  }

  const background = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, oklch(0.72 0.19 252 / 0.14), transparent 55%)`;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 mix-blend-screen"
      style={{ background }}
    />
  );
}
