"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeader } from "@/components/portfolio/section-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader
        eyebrow="Signal · 03"
        title="Selected builds"
        description="Production-minded experiments spanning adaptive learning, ML APIs, and classical predictive modeling."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <motion.article
            key={project.slug}
            initial={reduce ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.06 * idx }}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-[1px] shadow-xl shadow-black/40"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100">
              <div className="h-full w-full bg-gradient-to-br from-sky-500/35 via-indigo-500/25 to-fuchsia-500/35" />
            </div>

            <div className="relative flex h-full flex-col rounded-[calc(theme(borderRadius.3xl)-1px)] border border-white/5 bg-background/70 p-6 backdrop-blur-xl transition-colors group-hover:border-sky-400/40 group-hover:shadow-[0_0_0_1px_rgba(56,189,248,0.35)]">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-mono text-muted-foreground">{project.year}</p>
                  <h3 className="mt-1 font-heading text-lg font-semibold text-foreground">
                    {project.name}
                  </h3>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-semibold tracking-wide text-sky-200 uppercase">
                  Build
                </span>
              </div>

              <p className="text-sm text-muted-foreground">{project.summary}</p>

              <ul className="mt-4 flex-1 space-y-2 text-sm text-muted-foreground">
                {project.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400/80" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1 text-[11px] text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "h-9 rounded-lg border-sky-400/40 bg-sky-500/10 px-3 text-xs font-semibold text-sky-50 hover:bg-sky-500/20"
                    )}
                  >
                    <ExternalLink className="size-3.5" />
                    Live demo
                  </a>
                ) : null}
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({ variant: "secondary", size: "sm" }),
                      "h-9 rounded-lg px-3 text-xs font-semibold"
                    )}
                  >
                    <FolderGit2 className="size-3.5" />
                    GitHub
                  </a>
                ) : null}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
