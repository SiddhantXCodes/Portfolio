"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, ArrowRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-20"
    >
      <div className="shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        {/* LEFT */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Available for new opportunities
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06 }}
            className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight text-[var(--text)] sm:text-6xl lg:text-7xl"
          >
            Siddhant
            <br />
            Mishra
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14 }}
            className="mt-5 font-mono text-base text-[var(--muted)] sm:text-lg"
          >
            Full-Stack Developer &amp; Flutter Specialist
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted)]"
          >
            I build scalable web applications, cross-platform mobile products,
            and dependable government technology solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a href="#projects" className="btn btn-primary">
              View Projects
              <ArrowRight size={18} />
            </a>
            <a
              href="/siddhant_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Download size={17} />
              Résumé
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex items-center gap-3"
          >
            <span className="text-xs uppercase tracking-widest text-[var(--muted-2)]">
              Connect
            </span>
            <span className="h-px w-8 bg-[var(--border-strong)]" />
            <div className="flex gap-2">
              {[
                { icon: GithubIcon, href: "https://github.com", label: "GitHub" },
                { icon: LinkedinIcon, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Mail, href: "mailto:siddhant@email.com", label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT — Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="card overflow-hidden p-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <Image
                src="/profile.jpg"
                alt="Siddhant Mishra"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
            <div>
              <p className="text-sm font-medium text-[var(--text)]">
                Siddhant Mishra
              </p>
              <p className="font-mono text-xs text-[var(--muted-2)]">
                Based in Jhansi, IN
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-xs text-[var(--muted)]">
              <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--secondary)]" />
              Open
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
