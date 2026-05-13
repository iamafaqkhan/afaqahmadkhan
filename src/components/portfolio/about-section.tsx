"use client";

import { motion, useReducedMotion } from "framer-motion";
import { summary, technologies } from "@/data/portfolio";
import { SectionHeader } from "@/components/portfolio/section-header";
import { Card, CardContent } from "@/components/ui/card";

export function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader
        eyebrow="Signal · 01"
        title="About"
        description="Grounded in rigorous CS/AI coursework with a builder's instinct for interfaces, models, and APIs."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <Card className="glass-panel border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent shadow-xl shadow-black/40">
            <CardContent className="space-y-4 pt-6">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {summary}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Identity:{" "}
                <span className="font-medium text-foreground">
                  AI engineer + software developer
                </span>{" "}
                focused on accessible intelligence, measurable model quality, and
                interfaces that stay calm under load.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
        >
          {[
            {
              title: "Modeling",
              body: "Scikit-learn pipelines with disciplined feature work and tuning.",
            },
            {
              title: "Interfaces",
              body: "Next.js + Three.js surfaces synchronized with streaming AI.",
            },
            {
              title: "Delivery",
              body: "Dockerized deployments and documented FastAPI endpoints.",
            },
            {
              title: "Collaboration",
              body: "Clear communication, leadership, and team-first execution.",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: 0.05 * idx }}
            >
              <Card className="h-full border-white/10 bg-white/[0.03] shadow-md shadow-black/30 transition-transform hover:-translate-y-0.5">
                <CardContent className="space-y-2 pt-5">
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.body}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-10"
      >
        <p className="mb-3 text-center text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
          Technologies in orbit
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {technologies.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
