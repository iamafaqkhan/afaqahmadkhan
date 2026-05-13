"use client";

import { ScrollProgress } from "@/components/effects/scroll-progress";
import { CursorGlow } from "@/components/effects/cursor-glow";
import { AnimatedGrid } from "@/components/effects/animated-grid";
import { FloatingOrbs } from "@/components/effects/floating-orbs";

/** Ambient visuals that should sit beneath interactive UI layers. */
export function PortfolioAmbient() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <AnimatedGrid />
      <FloatingOrbs />
    </>
  );
}
