"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FolderGit2, Link2, Loader2, Mail, Phone, Send } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { SectionHeader } from "@/components/portfolio/section-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormState = "idle" | "loading" | "success" | "error";

export function ContactSection() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<FormState>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(formData: FormData) {
    setStatus("loading");
    setMessage(null);

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      body: String(formData.get("message") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim(), // honeypot
    };

    if (payload.company) {
      setStatus("success");
      setMessage("Thanks — your message was received.");
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; mode?: string };

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Try email instead.");
        return;
      }

      setStatus("success");
      if (data.mode === "mailto") {
        setMessage("Email relay is not configured — use the quick mail link below.");
      } else {
        setMessage("Thanks — your message is on its way.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again or email directly.");
    }
  }

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    "Portfolio inquiry"
  )}&body=${encodeURIComponent(
    `Hi Afaq,\n\nI found your portfolio and would like to connect.\n\n`
  )}`;

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-6xl scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8"
    >
      <SectionHeader
        eyebrow="Signal · 06"
        title="Contact"
        description="Tell me about the problem space, stack, and timeline — I respond quickly to serious collaboration signals."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.5 }}
          className="glass-panel space-y-6 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/40"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              Direct channels
            </p>
            <h3 className="mt-2 font-heading text-xl font-semibold text-foreground">
              Let&apos;s engineer the next release together.
            </h3>
          </div>

          <div className="space-y-3 text-sm text-muted-foreground">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-foreground transition-colors hover:border-sky-400/40"
            >
              <Mail className="size-4 text-sky-300" />
              <span className="break-all">{siteConfig.email}</span>
            </a>
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-foreground transition-colors hover:border-sky-400/40"
            >
              <Phone className="size-4 text-sky-300" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-foreground hover:border-sky-400/40"
            >
              <Link2 className="size-4 text-sky-300" />
              LinkedIn
            </a>
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-foreground hover:border-sky-400/40"
            >
              <FolderGit2 className="size-4 text-sky-300" />
              GitHub
            </a>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-50 hover:bg-sky-500/20"
            >
              <Send className="size-4" />
              Quick email
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.5, delay: 0.06 }}
          onSubmit={async (e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            await onSubmit(fd);
          }}
          className="glass-panel space-y-4 rounded-3xl border border-white/10 p-6 shadow-xl shadow-black/40"
        >
          {/* Honeypot field — hidden from users, blocks naive bots */}
          <div className="hidden" aria-hidden>
            <Label htmlFor="company">Company</Label>
            <Input id="company" name="company" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required autoComplete="name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              name="message"
              required
              rows={5}
              className="min-h-32 resize-y"
            />
          </div>

          {message ? (
            <p
              className="text-sm text-muted-foreground"
              role={status === "error" ? "alert" : "status"}
            >
              {message}
            </p>
          ) : null}

          <Button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-indigo-500 to-fuchsia-500 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 sm:w-auto"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Sending
              </>
            ) : (
              <>
                <Send className="size-4" />
                Send message
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
