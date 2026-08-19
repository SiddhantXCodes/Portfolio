"use client";

import { motion } from "framer-motion";
import { Monitor, Server, Smartphone, Wrench } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const skillGroups = [
  {
    title: "Frontend",
    icon: Monitor,
    skills: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "TypeScript", level: 82 },
      { name: "JavaScript", level: 95 },
      { name: "HTML / CSS", level: 90 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 78 },
      { name: "MongoDB", level: 80 },
      { name: "Firebase", level: 90 },
    ],
  },
  {
    title: "Mobile",
    icon: Smartphone,
    skills: [
      { name: "Flutter", level: 88 },
      { name: "Dart", level: 86 },
      { name: "Firebase", level: 90 },
    ],
  },
  {
    title: "Tooling",
    icon: Wrench,
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Figma", level: 72 },
      { name: "Postman", level: 85 },
      { name: "Linux", level: 78 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Tech Stack"
          title={
            <>
              Tools I reach for{" "}
              <span className="gradient-text">every day.</span>
            </>
          }
          subtitle="A practical, battle-tested toolkit across the full stack — from interfaces to infrastructure."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: gi * 0.08 }}
              className="card p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="icon-tile">
                  <group.icon size={19} />
                </span>
                <h3 className="text-lg font-bold text-[var(--text)]">{group.title}</h3>
              </div>

              <div className="space-y-4">
                {group.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-sm font-medium text-[var(--muted)]">{skill.name}</span>
                      <span className="font-mono text-xs text-[var(--muted-2)]">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: si * 0.08 + 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-[var(--accent)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
