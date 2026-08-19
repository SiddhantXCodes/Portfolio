"use client";

import { motion } from "framer-motion";
import { Monitor, Server, Smartphone } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const skillGroups = [
  { title: "Frontend", icon: Monitor, skills: ["React", "Next.js", "Astro", "TypeScript", "JavaScript", "Tailwind / CSS"] },
  { title: "Backend", icon: Server, skills: ["Node.js", "Firebase", "Supabase", "Cloudflare Workers"] },
  { title: "Mobile & Tooling", icon: Smartphone, skills: ["Flutter", "Dart", "Kotlin", "Git / GitHub", "Postman", "Linux", "Figma"] },
];

export default function Skills() {
  return (
    <section>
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

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
