"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, ArrowDown, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { PROJECT_VERSIONS } from "@/lib/project-versions";

const badges = [
  ["Next.js", PROJECT_VERSIONS.next, "var(--gh-green)"],
  ["React", PROJECT_VERSIONS.react, "var(--gh-green)"],
  ["TypeScript", PROJECT_VERSIONS.typescript, "#3178c6"],
  ["License", PROJECT_VERSIONS.license, "var(--muted-2)"],
] as const;

export default function Hero() {
  return (
    <section className="relative py-0">
      <div className="shell grid w-full items-stretch gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* EYEBROW */}
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow w-fit order-1 lg:col-start-1 lg:row-start-1"
        >
          Available for new opportunities
        </motion.span>

        {/* LEFT — Text */}
        <div className="order-2 flex flex-col gap-5 lg:col-start-1 lg:row-start-2">
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06 }}
            className="text-3xl font-semibold leading-[1.05] tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl"
          >
            Siddhant Mishra
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14 }}
            className="font-mono text-sm text-[var(--muted)] sm:text-base"
          >
            Full-Stack Developer &amp; Flutter Specialist
          </motion.p>

          <div className="flex flex-wrap gap-1.5">
            {badges.map(([l, v, c]) => (
              <span key={l} className="inline-flex overflow-hidden rounded text-[0.62rem] font-mono">
                <span className="bg-[#30363d] px-1.5 py-0.5 text-[var(--muted)]">{l}</span>
                <span className="px-1.5 py-0.5 text-white" style={{ background: c }}>{v}</span>
              </span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="max-w-xl text-base leading-relaxed text-[var(--muted)]"
          >
            I build scalable web applications, cross-platform mobile products,
            and dependable government technology solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26 }}
            className="flex flex-wrap gap-4 pt-1"
          >
            <a href="#projects" className="btn btn-primary flex-1 sm:flex-none">
              View Projects
              <ArrowDown size={18} />
            </a>
            <a
              href="/siddhant_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost flex-1 sm:flex-none"
            >
              <Download size={17} />
              Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="flex items-center gap-3 pt-1"
          >
            <span className="text-xs uppercase tracking-widest text-[var(--muted-2)]">
              Connect
            </span>
            <span className="h-px w-8 bg-[var(--border-strong)]" />
            <div className="flex gap-2">
              {[
                { icon: GithubIcon, href: "https://github.com/SiddhantXCodes", label: "GitHub" },
                { icon: LinkedinIcon, href: "https://www.linkedin.com/in/siddhantmishrapro/", label: "LinkedIn" },
                { icon: Mail, href: "mailto:siddhantmishra.pro@gmail.com", label: "Email" },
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
          className="relative order-3 mx-auto flex w-full max-w-sm flex-col lg:col-start-2 lg:row-start-1 lg:row-span-2"
        >
          <div className="card flex-1 overflow-hidden p-2">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl sm:min-h-[300px]">
              <Image
                src="/profile.webp"
                alt="Siddhant Mishra — Full-Stack Developer and Flutter Specialist based in Jhansi, India"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 380px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-4 hidden items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 sm:flex">
            <div>
              <p className="text-sm font-medium text-[var(--text)]">Siddhant Mishra</p>
              <p className="hidden font-mono text-xs text-[var(--muted-2)] sm:block">Based in Jhansi, IN</p>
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
