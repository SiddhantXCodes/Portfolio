"use client";

import { motion } from "framer-motion";
import { BookOpen, Award, Droplets, Landmark, GraduationCap, Rocket, Sparkles } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const timeline = [
  { date: "2018 – 2020", icon: BookOpen, title: "Class 12 (ISC)", subtitle: "PCM · 80%", description: "Higher secondary with Physics, Chemistry & Mathematics.", side: "left" },
  { date: "Aug 2022", icon: Award, title: "Smart India Hackathon", subtitle: "National Winner", description: "Won SIH by building a solution for the Central Ground Water Board.", side: "right" },
  { date: "Jan 2024", icon: Droplets, title: "CGWB Internship", subtitle: "Web Developer", description: "Built OASIS-G — a GIS platform for groundwater visualization.", side: "left" },
  { date: "Apr 2024", icon: Landmark, title: "MHUA Internship", subtitle: "Research Intern", description: "Worked on Mission Amrit Sarovar water-body research & analytics.", side: "right" },
  { date: "Jul 2024", icon: GraduationCap, title: "B.Tech Graduation", subtitle: "BIET Jhansi", description: "Completed Electronics & Communication Engineering.", side: "left" },
  { date: "May 2025", icon: Rocket, title: "GovtJobsNotice", subtitle: "Founder & Developer", description: "Launched a government jobs & examination portal.", side: "right" },
  { date: "2026+", icon: Sparkles, title: "Next Destination", subtitle: "Open to Opportunities", future: true, description: "Seeking Software Engineering, Full-Stack & Product roles.", side: "left" },
];

export default function Timeline() {
  return (
    <section id="timeline" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              The road I&apos;m{" "}
              <span className="gradient-text">building.</span>
            </>
          }
          subtitle="Every milestone has shaped how I engineer products today. This journey is still in progress."
        />

        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[var(--primary)] to-[var(--accent)] md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className={`relative pl-12 md:pl-0 ${
                  item.side === "left" ? "md:pr-[calc(50%+2rem)]" : "md:pl-[calc(50%+2rem)]"
                }`}
              >
                <span
                  className={`absolute left-4 top-1 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--accent)] md:left-1/2 ${
                    item.future ? "shadow-[0_0_18px_rgba(52,211,153,0.45)]" : ""
                  }`}
                >
                  <item.icon size={16} />
                </span>

                <div
                  className={`card p-6 ${
                    item.future ? "border-[var(--secondary)] bg-[var(--accent-soft)]" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[var(--muted-2)]">{item.date}</span>
                    {item.future && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--secondary)]/15 px-2.5 py-0.5 text-xs font-semibold text-[var(--secondary)]">
                        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[var(--secondary)]" />
                        In progress
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[var(--text)]">{item.title}</h3>
                  <p className="text-sm font-medium text-[var(--accent)]">{item.subtitle}</p>
                  <p className="mt-2 text-sm text-[var(--muted)]">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
