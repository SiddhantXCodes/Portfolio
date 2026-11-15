"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PlayStoreIcon } from "@/components/icons";

type Project = {
  number: number;
  title: string;
  subtitle: string;
  phase: "live" | "building";
  status: string;
  branch: string;
  date: string;
  description: string;
  tech: string[];
  demoLink: string;
  image?: string;
  gallery?: string[];
  company?: string;
  companyLink?: string;
  storeLink?: string;
};

const projects: Project[] = [
  {
    number: 1,
    title: "SpeedMathsPro",
    subtitle: "Speed maths & exam practice app",
    phase: "live",
    status: "Live on Play Store",
    branch: "feature/speedmaths",
    date: "2025",
    description:
      "Cross-platform app for speed mathematics and competitive exam preparation, with timed practice sets, a live exam mode and offline-first content.",
    tech: ["Flutter", "Firebase", "Dart", "REST API"],
    demoLink: "https://play.google.com/store/apps/details?id=com.speedmathspro",
    storeLink: "https://play.google.com/store/apps/details?id=com.speedmathspro",
    image: "/projects/speedmathspro_wide.webp",
    company: "Dunitelabs",
    companyLink: "https://dunitelabs.pages.dev/",
  },
  {
    number: 2,
    title: "Guava Music",
    subtitle: "Offline music player for Android",
    phase: "live",
    status: "Live on Play Store",
    branch: "feature/guava",
    date: "2025",
    description:
      "A clean, offline-first Android music player that turns your own library into a Spotify-like experience — auto thumbnails and metadata, playlists and recommendations.",
    tech: ["Kotlin", "Jetpack", "ExoPlayer", "Room"],
    demoLink: "https://play.google.com/store/apps/details?id=com.guava.music",
    storeLink: "https://play.google.com/store/apps/details?id=com.guava.music",
    image: "/projects/Guava_music_3.webp",
    gallery: [
      "/projects/Guava_music_3.webp",
      "/projects/guava_music_2.webp",
      "/projects/gauva_music_1.webp",
    ],
    company: "Dunitelabs",
    companyLink: "https://dunitelabs.pages.dev/",
  },
  {
    number: 3,
    title: "GovtJobsNotice",
    subtitle: "Government jobs & exam portal",
    phase: "live",
    status: "Live",
    branch: "feature/govtjobs",
    date: "2025",
    description:
      "SEO-optimised portal delivering the latest government job updates, exam notifications, admit cards and results — fully automated end to end.",
    tech: ["Astro", "Tailwind", "TypeScript", "SEO"],
    demoLink: "https://govtjobsnotice.com/",
    image: "/projects/govtjobsnotice.webp",
    company: "Dunitelabs",
    companyLink: "https://dunitelabs.pages.dev/",
  },
  {
    number: 4,
    title: "OASIS-G",
    subtitle: "GIS water-visualization platform",
    phase: "live",
    status: "Shipped · CGWB",
    branch: "feature/oasis-g",
    date: "Jan 2024",
    description:
      "Interactive GIS platform for isotopic and groundwater analysis with advanced mapping and analytics, built during my CGWB internship.",
    tech: ["React", "Firebase", "Leaflet", "GIS"],
    demoLink: "https://cgwb.gov.in/",
    image: "/projects/oasis.webp",
  },
];

const pillClass = (live: boolean) =>
  live
    ? "bg-[var(--gh-open-soft)] text-[var(--gh-open)] ring-1 ring-inset ring-[var(--gh-open)]/30"
    : "bg-[var(--gh-purple-soft)] text-[var(--gh-purple)] ring-1 ring-inset ring-[var(--gh-purple)]/30";

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const [active, setActive] = useState(0);
  const images = p.gallery ?? (p.image ? [p.image] : []);
  const hero = images[active] ?? p.image;
  const live = p.phase === "live";
  const primaryLink = p.storeLink || p.demoLink;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.07 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-line)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--surface-2)]">
        {hero && (
          <img
            key={hero}
            src={hero}
            alt={`${p.title} — ${p.subtitle} | Built by Siddhant Mishra`}
            loading="lazy"
            decoding="async"
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)]/85 px-2.5 py-1 text-[11px] font-medium backdrop-blur ${pillClass(
              live
            )}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                live ? "bg-[var(--gh-open)] pulse-dot" : "bg-[var(--gh-purple)]"
              }`}
            />
            {p.status}
          </span>
          <span className="rounded-full bg-black/45 px-2.5 py-1 font-mono text-[11px] text-white/80 backdrop-blur">
            {p.date}
          </span>
        </div>

        {images.length > 1 && (
          <div className="absolute bottom-3 right-4 flex gap-1.5">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Show ${p.title} screenshot ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-9 w-12 overflow-hidden rounded-md border transition-all ${
                  i === active
                    ? "border-[var(--accent)] opacity-100"
                    : "border-white/25 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold leading-snug text-[var(--text)]">
              {p.title}
            </h3>
            <p className="mt-0.5 text-sm text-[var(--muted)]">{p.subtitle}</p>
          </div>
          <span className="shrink-0 font-mono text-xs text-[var(--muted-2)]">
            #{String(p.number).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          {p.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
          {primaryLink && (
            <a
              href={primaryLink}
              target="_blank"
              rel="noopener noreferrer"
              className="gh-btn-green w-full justify-center sm:w-auto"
            >
              {p.storeLink ? <PlayStoreIcon size={14} /> : <ArrowUpRight size={14} />}
              {p.storeLink ? "Get it on Play Store" : "Visit site"}
            </a>
          )}
          <span className="ml-auto flex items-center gap-2 font-mono text-[11px] text-[var(--muted-2)]">
            <span className="hidden sm:inline">main ← {p.branch}</span>
            {p.company && (
              <>
                <span className="hidden sm:inline">·</span>
                <a
                  href={p.companyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:underline"
                >
                  {p.company}
                </a>
              </>
            )}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "live" | "building">("all");
  const liveCount = projects.filter((p) => p.phase === "live").length;
  const buildingCount = projects.length - liveCount;
  const visible = projects.filter((p) =>
    filter === "all" ? true : filter === "live" ? p.phase === "live" : p.phase === "building"
  );

  const tabs = [
    { key: "all" as const, label: `All ${projects.length}` },
    { key: "live" as const, label: `Live ${liveCount}` },
    { key: "building" as const, label: `Building ${buildingCount}` },
  ];

  return (
    <div className="shell">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-[var(--text)]">Projects</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Apps and platforms I&apos;ve designed, built and shipped.
          </p>
        </div>
        <span className="font-mono text-sm text-[var(--muted-2)]">
          {liveCount} live · {buildingCount} building
        </span>
      </div>

      <div className="mt-5 flex w-full gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-2)] p-1 sm:inline-flex sm:w-auto">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            className={`flex-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors sm:flex-none sm:py-1.5 py-2.5 ${
              filter === t.key
                ? "bg-[var(--accent-soft)] text-[var(--text)] ring-1 ring-inset ring-[var(--accent-line)]"
                : "text-[var(--muted)] hover:text-[var(--text)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-6">
        {visible.map((p, i) => (
          <ProjectCard key={p.number} p={p} index={i} />
        ))}
      </div>
    </div>
  );
}
