"use client";

import { motion } from "framer-motion";
import { Trophy, Droplets, Landmark, Code2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const achievements = [
  { icon: Trophy, title: "Smart India Hackathon", subtitle: "National Winner", description: "Won SIH by delivering a government technology solution at the national level." },
  { icon: Droplets, title: "CGWB Internship", subtitle: "Web Developer", description: "Built OASIS-G for groundwater and isotope data visualization & analytics." },
  { icon: Landmark, title: "MHUA Internship", subtitle: "Research Intern", description: "Contributed to Mission Amrit Sarovar and water-body analysis projects." },
  { icon: Code2, title: "15+ Projects", subtitle: "Full-Stack Delivery", description: "Shipped web apps, mobile apps and GovTech solutions end to end." },
];

export default function Achievements() {
  return (
    <section id="achievements" className="section bg-[var(--bg-soft)]">
      <div className="shell">
        <SectionHeading
          eyebrow="Recognition"
          title={
            <>
              Awarded for{" "}
              <span className="gradient-text">innovation.</span>
            </>
          }
          subtitle="Moments where the work spoke for itself — across hackathons, internships and shipped products."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="card card-hover group flex flex-col p-7"
            >
              <span className="icon-tile transition-colors group-hover:bg-[var(--accent-soft)]">
                <item.icon size={20} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-[var(--text)]">{item.title}</h3>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">{item.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
