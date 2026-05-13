"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import type { SkillItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/portfolio/section-header";

function SkillBar({ item, delay }: { item: SkillItem; delay: number }) {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-medium text-foreground">{item.name}</span>
        <span className="font-mono text-[11px] text-muted-foreground">{item.level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full border border-white/10 bg-black/40">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400"
          initial={reduce ? false : { width: 0 }}
          whileInView={{ width: `${item.level}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-x-0 -top-10 mx-auto h-40 max-w-3xl bg-gradient-to-b from-sky-500/10 to-transparent blur-3xl" />

      <SectionHeader
        eyebrow="Signal · 02"
        title="Skills matrix"
        description="Categorized strengths with honest depth meters — tuned for AI systems, web surfaces, and shipping APIs."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {skillCategories.map((cat, cIdx) => (
          <motion.article
            key={cat.id}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.05 * cIdx }}
            className="glass-panel group rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/35 transition-transform hover:-translate-y-0.5 hover:border-sky-400/35"
          >
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {cat.title}
                </h3>
                {cat.subtitle ? (
                  <p className="mt-1 text-xs text-muted-foreground">{cat.subtitle}</p>
                ) : null}
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-mono text-muted-foreground">
                L{cIdx + 1}
              </span>
            </div>
            <div className="space-y-4">
              {cat.items.map((item, i) => (
                <SkillBar key={item.name} item={item} delay={0.04 * i + 0.02 * cIdx} />
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
