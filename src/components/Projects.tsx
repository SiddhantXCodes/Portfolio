"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import SectionHeading from "@/components/SectionHeading";

const projects = [
  {
    title: "OASIS-G",
    subtitle: "Government Water Visualization Platform",
    description:
      "Interactive GIS platform for isotopic and groundwater analysis with advanced mapping and analytics, built during my CGWB internship.",
    image: "/projects/oasis.png",
    tech: ["React", "Firebase", "Leaflet", "GIS"],
    status: "Featured",
    demoLink: "https://cgwb.gov.in/",
    codeLink: "",
  },
  {
    title: "GovtJobsNotice",
    subtitle: "Government Jobs & Exam Portal",
    description:
      "SEO-optimized portal delivering the latest government job updates, exam notifications, admit cards and results.",
    image: "/projects/govtjobsnotice.png",
    tech: ["Astro", "Tailwind", "TypeScript", "SEO"],
    status: "Live",
    demoLink: "https://govtjobsnotice.com/",
    codeLink: "https://github.com/yourusername/govtjobsnotice",
  },
  {
    title: "SpeedMathsPro",
    subtitle: "Flutter Learning Platform",
    description:
      "Cross-platform app for speed mathematics and competitive exam preparation with offline-first content.",
    image: "/projects/speedmathspro.webp",
    tech: ["Flutter", "Firebase", "Dart", "REST API"],
    status: "New",
    demoLink: "https://play.google.com/speedmathspro",
    codeLink: "https://github.com/SiddhantXCodes/speedMathsPro-flutter-app",
  },
];

export default function Projects() {
  const [active, setActive] = useState(0);
  const current = projects[active];

  return (
    <section id="projects" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Selected Work"
          title={
            <>
              A few things I&apos;ve{" "}
              <span className="accent">shipped.</span>
            </>
          }
          subtitle="Products I've designed and built — from government platforms to consumer apps."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_1fr]">
          {/* Index list */}
          <div className="flex flex-col">
            {projects.map((project, i) => (
              <a
                key={project.title}
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActive(i)}
                className={`group grid grid-cols-[auto_1fr_auto] items-start gap-5 border-t border-[var(--border)] py-7 transition-colors first:border-t-0 ${
                  active === i ? "opacity-100" : "opacity-60 hover:opacity-100"
                }`}
              >
                <span className="pt-1 font-mono text-sm text-[var(--muted-2)]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:text-2xl">
                      {project.title}
                    </h3>
                    <span className="rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-[var(--muted-2)]">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[var(--muted)]">{project.subtitle}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <ArrowUpRight
                  size={22}
                  className="mt-1 text-[var(--muted-2)] transition-colors group-hover:text-[var(--accent)]"
                />
              </a>
            ))}
          </div>

          {/* Sticky preview */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.image}
                    src={current.image}
                    alt={current.title}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-[var(--text)]">{current.title}</p>
                  <p className="text-sm text-[var(--muted)]">{current.subtitle}</p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={current.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Live demo"
                    className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <ExternalLink size={16} />
                  </a>
                  {current.codeLink && (
                    <a
                      href={current.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Source code"
                      className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <GithubIcon size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
