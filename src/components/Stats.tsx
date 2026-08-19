"use client";

import { motion } from "framer-motion";
import { FolderGit2, Building2, Trophy, Layers } from "lucide-react";

const stats = [
  { value: "15+", label: "Projects Shipped", icon: FolderGit2 },
  { value: "02", label: "Govt Internships", icon: Building2 },
  { value: "01", label: "National Award", icon: Trophy },
  { value: "20+", label: "Technologies", icon: Layers },
];

export default function Stats() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--bg-soft)]">
      <div className="shell grid grid-cols-2 gap-px overflow-hidden lg:grid-cols-4">
        {stats.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="group flex flex-col items-center gap-3 px-6 py-12 text-center"
          >
            <span className="icon-tile transition-colors group-hover:bg-[var(--accent-soft)]">
              <item.icon size={20} />
            </span>
            <span className="font-mono text-4xl font-semibold text-[var(--text)] sm:text-5xl">
              {item.value}
            </span>
            <span className="text-sm font-medium tracking-wide text-[var(--muted)]">
              {item.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
