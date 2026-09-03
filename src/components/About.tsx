"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Code2, Smartphone, Database } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const focus = [
  {
    icon: Code2,
    title: "Web Engineering",
    desc: "Production-grade front-ends and APIs with React, Next.js and Node.",
  },
  {
    icon: Smartphone,
    title: "Mobile Products",
    desc: "Cross-platform Flutter apps with offline-first architecture.",
  },
  {
    icon: Database,
    title: "GovTech Solutions",
    desc: "Data-driven platforms for government and public infrastructure.",
  },
];

const experience = [
  { org: "Central Ground Water Board", role: "Web Developer Intern", period: "Jan 2024 · 6 mo" },
  { org: "Min. of Housing & Urban Affairs", role: "Research Intern", period: "Apr 2024 · 2 mo" },
];

const education = [
  { school: "BIET, Jhansi", degree: "B.Tech, Electronics & Communication", period: "2020 – 2024" },
  { school: "Blue Bells Public School", degree: "12th Grade · PCM", period: "2018 – 2020" },
];

export default function About() {
  return (
    <section>
      <div className="shell">
        <SectionHeading
          eyebrow="About"
          title={
            <>
              Engineer, builder &amp;{" "}
              <span className="gradient-text">problem solver.</span>
            </>
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mt-10 max-w-3xl space-y-5"
        >
          <p className="text-lg leading-relaxed text-[var(--muted)]">
            I&apos;m Siddhant Mishra — a full-stack developer and Flutter specialist
            with a B.Tech in Electronics &amp; Communication Engineering from BIET,
            Jhansi. I turn ambiguous ideas into dependable, production-grade products.
          </p>
          <p className="text-lg leading-relaxed text-[var(--muted)]">
            From winning the{" "}
            <span className="text-[var(--text)]">Smart India Hackathon</span> with a
            government technology solution, to shipping platforms used by real
            departments, my work lives at the intersection of clean architecture,
            thoughtful UX, and measurable impact. I&apos;ve built GIS visualization
            tools, government job portals, offline-first mobile apps, and handy
            developer tools.
          </p>
          <p className="text-lg leading-relaxed text-[var(--muted)]">
            I&apos;m also the founder of{" "}
            <a
              href="https://github.com/dunitelabs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text)] underline-offset-2 hover:underline"
            >
              Dunitelabs
            </a>{" "}
            — the product studio behind GovtJobsNotice (live), SpeedMathsPro
            (closed testing) and Gauva Music Player (final phase), available on the{" "}
            <a
              href="https://play.google.com/store/apps/dev?id=7734716839438232531&hl=en_IN"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text)] underline-offset-2 hover:underline"
            >
              Google Play Store
            </a>
            . Beyond that, I&apos;m{" "}
            <span className="text-[var(--text)]">open to new opportunities</span> —
            full-time roles, freelance work, or collaborations on products that matter.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-10 grid gap-6 sm:grid-cols-3"
        >
          {focus.map((f) => (
            <div key={f.title}>
              <span className="icon-tile">
                <f.icon size={20} />
              </span>
              <h3 className="mt-4 font-semibold text-[var(--text)]">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                {f.desc}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 grid gap-8 sm:grid-cols-2"
        >
          <div>
            <div className="mb-4 flex items-center gap-2 text-[var(--accent)]">
              <Briefcase size={18} />
              <h4 className="font-semibold text-[var(--text)]">Experience</h4>
            </div>
            <div className="space-y-4">
              {experience.map((e) => (
                <div key={e.org} className="border-l border-[var(--border-strong)] pl-4">
                  <h3 className="font-semibold text-[var(--text)]">{e.org}</h3>
                  <p className="text-sm text-[var(--muted)]">{e.role}</p>
                  <p className="mt-0.5 font-mono text-xs text-[var(--muted-2)]">{e.period}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2 text-[var(--accent)]">
              <GraduationCap size={18} />
              <h4 className="font-semibold text-[var(--text)]">Education</h4>
            </div>
            <div className="space-y-4">
              {education.map((e) => (
                <div key={e.school} className="border-l border-[var(--border-strong)] pl-4">
                  <h3 className="font-semibold text-[var(--text)]">{e.school}</h3>
                  <p className="text-sm text-[var(--muted)]">{e.degree}</p>
                  <p className="mt-0.5 font-mono text-xs text-[var(--muted-2)]">{e.period}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
