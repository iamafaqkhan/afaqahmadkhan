"use client";

import { motion, useReducedMotion } from "framer-motion";
import { timeline } from "@/data/portfolio";
import { SectionHeader } from "@/components/portfolio/section-header";

const kindStyles: Record<
  (typeof timeline)[number]["kind"],
  { label: string; className: string }
> = {
  project: {
    label: "Build",
    className: "border-sky-400/40 bg-sky-500/15 text-sky-100",
  },
  education: {
    label: "Education",
    className: "border-fuchsia-400/40 bg-fuchsia-500/15 text-fuchsia-100",
  },
  milestone: {
    label: "Milestone",
    className: "border-emerald-400/40 bg-emerald-500/15 text-emerald-100",
  },
};

export function TimelineSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="timeline"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader
        eyebrow="Signal · 04"
        title="Experience & education"
        description="A vertical trace of shipped systems and the academic foundation powering them."
      />

      <div className="relative mx-auto mt-16 max-w-3xl pl-8 sm:pl-10">
        <div
          aria-hidden
          className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-sky-400/60 via-indigo-400/40 to-fuchsia-400/50 sm:left-[19px]"
        />

        <ol className="space-y-10">
          {timeline.map((item, idx) => {
            const meta = kindStyles[item.kind];

            return (
              <motion.li
                key={item.id}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.5, delay: 0.05 * idx }}
                className="relative"
              >
                <span className="absolute -left-[7px] top-5 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-sky-400/50 bg-background shadow-[0_0_0_6px_rgba(15,23,42,0.85)] sm:-left-[9px]">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-sky-400 to-fuchsia-400" />
                </span>

                <div className="glass-panel rounded-2xl border border-white/10 p-5 shadow-lg shadow-black/35">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${meta.className}`}
                    >
                      {meta.label}
                    </span>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  {item.org ? (
                    <p className="mt-1 text-sm text-muted-foreground">{item.org}</p>
                  ) : null}
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  {item.tags ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-black/30 px-2 py-0.5 text-[11px] text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
