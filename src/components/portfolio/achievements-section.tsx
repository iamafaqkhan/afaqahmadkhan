"use client";

import { motion, useReducedMotion } from "framer-motion";
import { achievements } from "@/data/portfolio";
import { SectionHeader } from "@/components/portfolio/section-header";
import { Card, CardContent } from "@/components/ui/card";
import { Award } from "lucide-react";

export function AchievementsSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="achievements"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader
        eyebrow="Signal · 05"
        title="Certifications & achievements"
        description="Formal certifications were not listed on the CV; this grid captures measurable wins from shipped work and program focus."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {achievements.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={reduce ? false : { opacity: 0, y: 18, rotateX: -6 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.55, delay: 0.05 * idx }}
            style={{ transformPerspective: 900 }}
          >
            <Card className="h-full border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent shadow-lg shadow-black/35 transition-transform hover:-translate-y-1 hover:border-sky-400/35">
              <CardContent className="flex gap-4 pt-6">
                <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 text-sky-200">
                  <Award className="size-5" aria-hidden />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
