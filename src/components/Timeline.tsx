"use client";

import { Clock } from "lucide-react";
import { motion } from "framer-motion";

const events = [
  {
    date: "2018 – 2020",
    title: "Class 12 (ISC) — PCM",
    body: "Higher secondary with Physics, Chemistry & Mathematics · 80%.",
  },
  {
    date: "Aug 2022",
    title: "Won Smart India Hackathon",
    body: "National winner building a solution for the Central Ground Water Board.",
  },
  {
    date: "Jan 2024",
    title: "Shipped OASIS-G at CGWB",
    body: "GIS platform for groundwater visualization and analytics.",
  },
  {
    date: "Apr 2024",
    title: "Research at MoHUA",
    body: "Water-body research & analytics internship at the Ministry of Housing & Urban Affairs.",
  },
  {
    date: "Jul 2024",
    title: "Graduated & started Dunitelabs",
    body: "Completed B.Tech ECE @ BIET and began building Dunitelabs — a product studio shipping apps & sites.",
  },
  {
    date: "2025",
    title: "GovtJobsNotice",
    body: "Fully automated government jobs & exam updates portal — crawls and publishes notifications, admit cards and results on its own.",
  },
  {
    date: "2025",
    title: "SpeedMathsPro",
    body: "Speed practice for math calculations across various domains — live exam mode and general growth tracking.",
  },
  {
    date: "2025",
    title: "Gauva Music Player",
    body: "A unique offline music player: bring your own music and get auto thumbnail & metadata fetch, playlists, and recommendations from your device library — a Spotify-like experience with your own music.",
  },
  {
    date: "2026 +",
    title: "What's next",
    body: "Seeking Software Engineering, Full-Stack & Product roles in impactful teams.",
  },
];

export default function Timeline() {
  return (
    <div className="shell">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex items-center justify-between"
      >
        <h2 className="text-2xl font-semibold text-[var(--text)]">Timeline</h2>
        <span className="font-mono text-sm text-[var(--muted-2)]">life so far</span>
      </motion.div>

      <div className="relative mt-8 pl-8">
        <span className="absolute left-3 top-2 bottom-2 w-px bg-[var(--border-strong)]" />
        <div className="space-y-8">
          {events.map((e, i) => (
            <motion.div
              key={e.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: i * 0.06 }}
              className="relative"
            >
              <span className="absolute -left-8 top-1 grid h-6 w-6 place-items-center rounded-full border border-[var(--border-strong)] bg-[var(--background)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <p className="font-mono text-xs uppercase tracking-wide text-[var(--accent)]">
                {e.date}
              </p>
              <h3 className="mt-1 font-semibold text-[var(--text)]">{e.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{e.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
