"use client";

import { useEffect, useState } from "react";
import { GithubIcon } from "@/components/icons";
import FloatingNav from "@/components/FloatingNav";
import {
  Star,
  GitFork,
  GitBranch,
  Eye,
  Download,
  FileText,
  Clock,
  FolderGit2,
} from "lucide-react";
import { type ReactNode } from "react";

const nav = [
  { id: "readme", label: "Home", icon: FileText },
  { id: "stats", label: "Stats", icon: FileText },
  { id: "about", label: "About", icon: FileText },
  { id: "experience", label: "Timeline", icon: Clock },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "achievements", label: "Achievements", icon: FileText },
  { id: "skills", label: "Skills", icon: FileText },
  { id: "contact", label: "Contact", icon: FileText },
];

export default function RepoChrome({ children }: { children: ReactNode }) {
  const [active, setActive] = useState("readme");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur">
        <div className="shell flex h-14 items-center gap-3">
          <GithubIcon size={18} className="text-[var(--text)]" />
          <a href="#readme" className="text-sm text-[var(--muted)] hover:text-[var(--accent)]">
            siddhant
          </a>
          <span className="text-[var(--muted-2)]">/</span>
          <a
            href="#readme"
            className="text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]"
          >
            portfolio
          </a>
          <span className="hidden rounded-full border border-[var(--border-strong)] px-2 py-0.5 text-[0.62rem] uppercase tracking-wide text-[var(--muted-2)] sm:inline-flex">
            Public
          </span>
          <span className="ml-1 hidden items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-2.5 py-1 text-xs text-[var(--muted)] sm:flex">
            <GitBranch size={13} /> main
          </span>

          <div className="ml-auto flex items-center gap-2">
            <button className="gh-btn-ghost hidden sm:inline-flex">
              <Eye size={14} /> Watch <b className="ml-1 text-[var(--text)]">12</b>
            </button>
            <button className="gh-btn-ghost hidden md:inline-flex">
              <GitFork size={14} /> Fork <b className="ml-1 text-[var(--text)]">12</b>
            </button>
            <button className="gh-btn-ghost hidden sm:inline-flex">
              <Star size={14} /> Star <b className="ml-1 text-[var(--text)]">48</b>
            </button>
            <a
              href="/siddhant_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="gh-btn-green inline-flex"
            >
              <Download size={14} /> Resume
            </a>
          </div>
        </div>
      </header>

      <div className="shell flex gap-6 py-5">
        <aside className="hidden w-60 shrink-0 lg:block">
          <div className="sticky top-20 space-y-1">
            <p className="px-3 pb-2 font-mono text-xs uppercase tracking-widest text-[var(--muted-2)]">
              Explorer
            </p>
            <nav className="flex flex-col">
              {nav.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    className={`group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-white/[0.06] text-[var(--text)]"
                        : "text-[var(--muted)] hover:bg-white/[0.03] hover:text-[var(--text)]"
                    }`}
                  >
                    <Icon
                      size={15}
                      className={isActive ? "text-[var(--accent)]" : "text-[var(--muted-2)]"}
                    />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <main className="min-w-0 flex-1 space-y-6">{children}</main>
      </div>

      <FloatingNav />
    </div>
  );
}
