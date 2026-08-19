"use client";

import { useState } from "react";
import { ExternalLink, GitPullRequest, Store } from "lucide-react";
import { GithubIcon } from "@/components/icons";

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
  codeLink: string;
  image?: string;
  gallery?: string[];
  company?: string;
  companyLink?: string;
  storeLink?: string;
};

const projects: Project[] = [
  {
    number: 1,
    title: "OASIS-G",
    subtitle: "GIS water-visualization platform",
    phase: "live",
    status: "Shipped",
    branch: "feature/oasis-g",
    date: "Jan 2024",
    description:
      "Interactive GIS platform for isotopic and groundwater analysis with advanced mapping and analytics, built during my CGWB internship.",
    tech: ["React", "Firebase", "Leaflet", "GIS"],
    demoLink: "https://cgwb.gov.in/",
    codeLink: "",
    image: "/projects/oasis.png",
  },
  {
    number: 2,
    title: "GovtJobsNotice",
    subtitle: "Government jobs & exam portal",
    phase: "live",
    status: "Live",
    branch: "feature/govtjobs",
    date: "2025",
    description:
      "SEO-optimized portal delivering the latest government job updates, exam notifications, admit cards and results.",
    tech: ["Astro", "Tailwind", "TypeScript", "SEO"],
    demoLink: "https://govtjobsnotice.com/",
    codeLink: "https://github.com/siddhantxcodes/govtjobsnotice",
    image: "/projects/govtjobsnotice.png",
    company: "Dunitelabs",
    companyLink: "https://github.com/dunitelabs"
  },
  {
    number: 3,
    title: "SpeedMathsPro",
    subtitle: "Flutter learning platform",
    phase: "building",
    status: "Closed Testing",
    branch: "feature/speedmaths",
    date: "2025",
    description:
      "Cross-platform app for speed mathematics and competitive exam preparation with offline-first content.",
    tech: ["Flutter", "Firebase", "Dart", "REST API"],
    demoLink: "https://play.google.com/speedmathspro",
    codeLink: "https://github.com/SiddhantXCodes/speedMathsPro-flutter-app",
    image: "/projects/speedmathspro_wide.png",
    company: "Dunitelabs",
    companyLink: "https://github.com/dunitelabs",
  },
  {
    number: 4,
    title: "Gauva Music Player",
    subtitle: "Music player for Android",
    phase: "building",
    status: "Final Phase",
    branch: "feature/gauva",
    date: "2025",
    description:
      "A clean, offline-first music player for Android — currently in its final phase before release under Dunitelabs.",
    tech: ["Kotlin", "Android", "ExoPlayer", "Jetpack"],
    demoLink: "",
    codeLink: "",
    image: "/projects/Guava_music_3.png",
    company: "Dunitelabs",
    companyLink: "https://github.com/dunitelabs",
  },
];

function Avatar() {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--accent)] font-mono text-xs font-bold text-white">
      SM
    </span>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const [active, setActive] = useState(0);
  const hero = p.gallery ? p.gallery[active] : p.image;
  const live = p.phase === "live";

  const pillClass = live
    ? "bg-[var(--gh-open-soft)] text-[var(--gh-open)]"
    : "bg-[var(--gh-purple-soft)] text-[var(--gh-purple)]";

  return (
    <article className="group relative h-80 overflow-hidden rounded-2xl border border-[var(--border)] transition-all duration-300 hover:border-[var(--accent)]">
      <div className="absolute inset-0">
        {hero && (
          <img
            src={hero}
            alt={p.title}
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--gh-green)] via-[var(--gh-green)]/30 to-[var(--gh-purple)] mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center gap-2 p-5 transition-opacity duration-300 group-hover:pointer-events-none group-hover:opacity-0">
        <h3 className="text-xl font-semibold text-white drop-shadow">{p.title}</h3>
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${pillClass}`}>
          {p.status}
        </span>
        <p className="w-full text-sm text-white/75">{p.subtitle}</p>
      </div>

      {p.gallery && (
        <div className="absolute bottom-4 right-4 z-10 flex gap-1.5 transition-opacity duration-300 group-hover:opacity-0">
          {p.gallery.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              className={`h-9 w-9 overflow-hidden rounded-md border transition-colors ${
                i === active ? "border-[var(--accent)]" : "border-white/30 hover:border-white/70"
              }`}
            >
              <img
                src={src}
                alt={p.title}
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <div className="absolute inset-0 z-20 flex flex-col justify-end rounded-2xl bg-[var(--surface)]/70 p-6 opacity-0 backdrop-blur-md transition-all duration-300 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100">
        <div className="flex items-start gap-3">
          <Avatar />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={p.demoLink || p.companyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-semibold text-[var(--text)] hover:text-[var(--accent)]"
              >
                {p.title}
              </a>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${pillClass}`}>
                {p.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-[var(--muted)]">{p.subtitle}</p>
            <p className="mt-1 font-mono text-xs text-[var(--muted-2)]">
              main ← {p.branch}
            </p>
            {p.company && (
              <p className="mt-1 text-xs text-[var(--muted-2)]">
                by{" "}
                <a
                  href={p.companyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent)] hover:underline"
                >
                  {p.company}
                </a>
              </p>
            )}
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              {p.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {p.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
              <span className="ml-auto flex gap-2">
                {p.demoLink && (
                  <a
                    href={p.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[var(--text)] backdrop-blur transition-colors hover:border-[var(--accent)]"
                  >
                    <ExternalLink size={13} /> Live
                  </a>
                )}
                {p.storeLink && (
                  <a
                    href={p.storeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[var(--text)] backdrop-blur transition-colors hover:border-[var(--accent)]"
                  >
                    <Store size={13} /> Store
                  </a>
                )}
                {p.codeLink && (
                  <a
                    href={p.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[var(--text)] backdrop-blur transition-colors hover:border-[var(--accent)]"
                  >
                    <GithubIcon size={13} /> Code
                  </a>
                )}
              </span>
            </div>
            <p className="mt-3 font-mono text-xs text-[var(--muted-2)]">
              #{p.number} opened by siddhant · {p.date}
            </p>
          </div>
        </div>
      </div>
    </article>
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
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-[var(--text)]">Projects</h2>
        <span className="font-mono text-sm text-[var(--muted-2)]">{projects.length} total</span>
      </div>

      <div className="mt-3 flex gap-1 border-b border-[var(--border)]">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setFilter(t.key)}
            className={`-mb-px border-b-2 px-3 py-2 text-sm transition-colors ${
              filter === t.key
                ? "border-[var(--accent)] text-[var(--text)]"
                : "border-transparent text-[var(--muted)] hover:text-[var(--text)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-6">
        {visible.map((p) => (
          <ProjectCard key={p.number} p={p} />
        ))}
      </div>
    </div>
  );
}
