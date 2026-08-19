"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download, MapPin, GraduationCap, Briefcase, Code2, Smartphone, Database, Trophy } from "lucide-react";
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
    <section id="about" className="section bg-[var(--bg-soft)]">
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

        <div className="mt-14 grid gap-7 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="card flex flex-col items-center p-8 text-center"
          >
            <div className="relative h-36 w-36 overflow-hidden rounded-2xl border border-[var(--border-strong)] shadow-[var(--shadow-md)]">
              <Image src="/profile.jpg" alt="Siddhant Mishra" fill className="object-cover" />
            </div>
            <h3 className="mt-6 text-2xl font-bold text-[var(--text)]">Siddhant Mishra</h3>
            <p className="mt-1 text-[var(--muted)]">ECE Engineer · Full-Stack Dev</p>

            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white/[0.03] px-3 py-1 text-xs text-[var(--muted)]">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--secondary)]" />
              Open to opportunities
            </span>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {["SIH Winner", "Full Stack", "Flutter", "Founder"].map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            <a
              href="/siddhant_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-7 w-full justify-center"
            >
              <Download size={17} /> Download Résumé
            </a>
          </motion.div>

          {/* Details */}
          <div className="flex flex-col gap-7">
            <motion.p
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className="text-lg leading-relaxed text-[var(--muted)]"
            >
              I&apos;m a full-stack developer who loves turning ambiguous ideas
              into dependable products. From winning the{" "}
              <span className="text-[var(--text)]">Smart India Hackathon</span> to
              shipping government platforms used by real departments, I care about
              clean architecture, thoughtful UX, and shipping work that matters.
            </motion.p>

            {/* Focus */}
            <div className="grid gap-4 sm:grid-cols-3">
              {focus.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="card card-hover p-5"
                >
                  <span className="icon-tile">
                    <f.icon size={20} />
                  </span>
                  <h4 className="mt-4 font-semibold text-[var(--text)]">{f.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                    {f.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Experience + Education */}
            <div className="grid gap-4 sm:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6 }}
                className="card p-6"
              >
                <div className="mb-4 flex items-center gap-2 text-[var(--accent)]">
                  <Briefcase size={18} />
                  <h4 className="font-semibold text-[var(--text)]">Experience</h4>
                </div>
                <div className="space-y-4">
                  {experience.map((e) => (
                    <div key={e.org} className="border-l border-[var(--border-strong)] pl-4">
                      <p className="font-medium text-[var(--text)]">{e.org}</p>
                      <p className="text-sm text-[var(--muted)]">{e.role}</p>
                      <p className="mt-0.5 font-mono text-xs text-[var(--muted-2)]">{e.period}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="card p-6"
              >
                <div className="mb-4 flex items-center gap-2 text-[var(--accent)]">
                  <GraduationCap size={18} />
                  <h4 className="font-semibold text-[var(--text)]">Education</h4>
                </div>
                <div className="space-y-4">
                  {education.map((e) => (
                    <div key={e.school} className="border-l border-[var(--border-strong)] pl-4">
                      <p className="font-medium text-[var(--text)]">{e.school}</p>
                      <p className="text-sm text-[var(--muted)]">{e.degree}</p>
                      <p className="mt-0.5 font-mono text-xs text-[var(--muted-2)]">{e.period}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
