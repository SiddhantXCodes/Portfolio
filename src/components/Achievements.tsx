"use client";

import { motion } from "framer-motion";
import { Trophy, Droplets, Landmark, Code2, Boxes } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const achievements = [
  { icon: Trophy, title: "Smart India Hackathon", subtitle: "National Winner", description: "Won SIH by delivering a government technology solution at the national level." },
  { icon: Droplets, title: "CGWB Internship", subtitle: "Web Developer", description: "Built OASIS-G for groundwater and isotope data visualization & analytics." },
  { icon: Landmark, title: "MHUA Internship", subtitle: "Research Intern", description: "Contributed to Mission Amrit Sarovar and water-body analysis projects." },
  { icon: Code2, title: "15+ Projects", subtitle: "Full-Stack Delivery", description: "Shipped web apps, mobile apps and GovTech solutions end to end." },
  { icon: Boxes, title: "Open-Source Builder", subtitle: "Tools & Libraries", description: "Built developer tools — a JSON form studio, a rich-text editor, and a Cloudflare Workers OAuth library." },
];

export default function Achievements() {
  const top = achievements.slice(0, 2);
  const bottom = achievements.slice(2);
  return (
    <section>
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

        <div className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-6">
          {top.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="card card-hover p-6 lg:col-span-3 sm:p-7"
            >
              <span className="icon-tile">
                <item.icon size={20} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-[var(--text)]">{item.title}</h3>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">{item.subtitle}</p>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">{item.description}</p>
            </motion.div>
          ))}
          {bottom.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="card card-hover p-6 lg:col-span-2"
            >
              <span className="icon-tile">
                <item.icon size={18} />
              </span>
              <h4 className="mt-4 text-lg font-bold text-[var(--text)]">{item.title}</h4>
              <p className="mt-1 text-xs font-medium text-[var(--accent)]">{item.subtitle}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
