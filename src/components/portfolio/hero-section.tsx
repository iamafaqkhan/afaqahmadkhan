"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { heroTypingPhrases, siteConfig } from "@/data/portfolio";
import { MagneticLink } from "@/components/portfolio/magnetic-link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function useTypewriter(phrases: readonly string[], typingMs = 58, pauseMs = 1700) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = phrases[phraseIndex % phrases.length];
    let timeoutId: number | undefined;

    if (!deleting && charIndex < phrase.length) {
      timeoutId = window.setTimeout(() => setCharIndex((c) => c + 1), typingMs);
    } else if (!deleting && charIndex === phrase.length) {
      timeoutId = window.setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && charIndex > 0) {
      timeoutId = window.setTimeout(() => setCharIndex((c) => c - 1), typingMs / 2);
    } else if (deleting && charIndex === 0) {
      // Defer phrase rollover so state updates stay inside scheduled work (avoids cascading renders).
      timeoutId = window.setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((i) => (i + 1) % phrases.length);
      }, 0);
    }

    return () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [charIndex, deleting, phraseIndex, phrases, pauseMs, typingMs]);

  const phrase = phrases[phraseIndex % phrases.length];
  return phrase.slice(0, charIndex);
}

export function HeroSection() {
  const reduce = useReducedMotion();
  const typed = useTypewriter(heroTypingPhrases);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center px-4 pb-24 pt-32 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-64 max-w-3xl rounded-full bg-gradient-to-r from-sky-500/25 via-indigo-500/20 to-fuchsia-500/25 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-8">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-sky-100/90 shadow-sm backdrop-blur-md"
          >
            <Sparkles className="size-3.5 text-sky-300" aria-hidden />
            <span>Portfolio · 2026 signal</span>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <p className="text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">
              {siteConfig.title}
            </p>
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              <span className="block text-foreground/90">Hi, I&apos;m</span>
              <span className="mt-2 block bg-gradient-to-r from-sky-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-transparent text-glow">
                {siteConfig.name}
              </span>
            </h1>
            <p className="max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {siteConfig.tagline}
            </p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-[2.75rem] items-center text-sm text-sky-100/90 sm:text-base"
          >
            <span className="mr-2 rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
              Focus
            </span>
            <span className="font-mono text-sky-100">
              {typed}
              <span className="ml-0.5 inline-block h-5 w-px translate-y-0.5 bg-sky-300/80 align-middle animate-pulse" />
            </span>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <MagneticLink
              href={siteConfig.cvPath}
              download
              className={cn(
                buttonVariants({ size: "lg" }),
                "inline-flex h-11 items-center gap-2 rounded-xl border border-sky-400/40 bg-gradient-to-r from-sky-500/90 via-indigo-500/90 to-fuchsia-500/90 px-6 text-sm font-semibold text-white shadow-lg shadow-sky-500/25"
              )}
            >
              <Download className="size-4" />
              Download CV
            </MagneticLink>
            <MagneticLink
              href="#projects"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "inline-flex h-11 items-center gap-2 rounded-xl border-white/15 bg-white/5 px-6 text-sm font-semibold text-foreground hover:border-sky-400/40"
              )}
            >
              View projects
              <ArrowRight className="size-4" />
            </MagneticLink>
            <MagneticLink
              href="#contact"
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-semibold text-muted-foreground hover:text-foreground"
              )}
            >
              Contact me
            </MagneticLink>
          </motion.div>
        </div>

        <motion.aside
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="glass-panel relative max-w-md rounded-3xl p-6 lg:max-w-sm"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Live stack
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">
                Gemini · Three.js · FastAPI
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-400/10">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
              </span>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Systems tuned for streaming intelligence, resilient React surfaces, and
            APIs ready for web and mobile clients.
          </p>
          <div className="mt-5 grid grid-cols-3 gap-2 text-[11px] text-muted-foreground">
            <div className="rounded-xl border border-white/10 bg-black/30 px-2 py-2 text-center font-mono">
              ML
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 px-2 py-2 text-center font-mono">
              API
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 px-2 py-2 text-center font-mono">
              3D
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
