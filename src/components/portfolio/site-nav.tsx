"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#timeline", label: "Journey" },
  { href: "#achievements", label: "Highlights" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        layout
        className={cn(
          "mx-auto mt-4 flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-4 py-3 shadow-lg shadow-black/30 backdrop-blur-xl transition-colors",
          scrolled
            ? "border-white/12 bg-background/70"
            : "border-white/8 bg-background/45"
        )}
      >
        <a
          href="#top"
          className="group inline-flex items-center gap-2 text-sm font-semibold tracking-tight"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-sky-400/40 bg-gradient-to-br from-sky-500/25 to-fuchsia-500/20 text-xs font-bold text-sky-100">
            AK
            <span className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-br from-sky-400/40 to-fuchsia-500/30 opacity-0 blur-md transition-opacity group-hover:opacity-100" />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-foreground">{siteConfig.name}</span>
            <span className="text-[11px] font-medium text-muted-foreground">
              AI · Software
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.cvPath}
            download
            className="hidden rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-foreground shadow-sm transition-colors hover:border-sky-400/40 hover:bg-white/10 sm:inline-flex"
          >
            CV
          </a>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 p-2 text-foreground md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">Toggle navigation</span>
          </button>
        </div>
      </motion.div>

      <motion.nav
        id="mobile-nav"
        initial={false}
        animate={
          open
            ? { height: "auto", opacity: 1 }
            : { height: 0, opacity: reduce ? 1 : 0 }
        }
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-background/80 backdrop-blur-xl md:hidden"
        aria-hidden={!open}
      >
        <div className="flex flex-col gap-1 p-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href={siteConfig.cvPath}
            download
            className="rounded-xl px-3 py-2 text-sm font-semibold text-foreground hover:bg-white/5"
            onClick={() => setOpen(false)}
          >
            Download CV
          </a>
        </div>
      </motion.nav>
    </header>
  );
}
