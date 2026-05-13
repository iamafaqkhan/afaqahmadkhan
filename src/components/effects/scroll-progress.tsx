"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Top-of-viewport reading indicator for long single-page layouts. */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });

  if (reduce) {
    return null;
  }

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400"
      style={{ scaleX }}
      aria-hidden
    />
  );
}
