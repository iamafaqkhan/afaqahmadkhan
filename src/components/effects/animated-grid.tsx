"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Subtle animated perspective grid — lightweight CSS transforms only. */
export function AnimatedGrid() {
  const reduce = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <motion.div
        initial={false}
        animate={reduce ? { opacity: 0.35 } : { opacity: [0.26, 0.4, 0.26] }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 18, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute -inset-[45%] origin-center"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(0.72 0.19 252 / 0.08) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.68 0.22 292 / 0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(closest-side at 50% 35%, black, transparent 72%)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/70 to-background" />
    </div>
  );
}
