"use client";

import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import {
  Star, GitFork, GitBranch, Eye, Code2, ChevronDown,
  FileText, Clock, FolderGit2,
} from "lucide-react";
import { GithubIcon } from "@/components/icons";

type IconType = ComponentType<{ size?: number; className?: string }>;

const repoNav = [
  { id: "readme", label: "README.md", icon: FileText },
  { id: "stats", label: "stats.md", icon: FileText },
  { id: "about", label: "about.md", icon: FileText },
  { id: "experience", label: "timeline", icon: Clock },
  { id: "projects", label: "projects", icon: FolderGit2 },
  { id: "achievements", label: "achievements.md", icon: FileText },
  { id: "skills", label: "skills.md", icon: FileText },
  { id: "contact", label: "contact.md", icon: FileText },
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
    repoNav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const renderNav = (horizontal = false) =>
    repoNav.map((item) => {
      const Icon = item.icon as IconType;
      const isActive = active === item.id;
      return (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
            horizontal ? "whitespace-nowrap" : ""
          } ${
            isActive
              ? "bg-white/[0.06] text-[var(--text)]"
              : "text-[var(--muted)] hover:bg-white/[0.03] hover:text-[var(--text)]"
          }`}
        >
          <Icon
            size={15}
            className={isActive ? "text-[var(--accent)]" : "text-[var(--muted-2)]"}
          />
          <span className="font-mono text-[0.8rem]">{item.label}</span>
        </a>
      );
    });

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur">
        <div className="shell flex h-14 items-center gap-3">
          <GithubIcon size={18} className="text-[var(--text)]" />
          <a href="#readme" className="text-sm text-[var(--muted)] hover:text-[var(--accent)]">
            siddhant
          </a>
          <span className="text-[var(--muted-2)]">/</span>
          <a href="#readme" className="text-sm font-semibold text-[var(--text)] hover:text-[var(--accent)]">
            portfolio
          </a>
          <span className="rounded-full border border-[var(--border-strong)] px-2 py-0.5 text-[0.62rem] uppercase tracking-wide text-[var(--muted-2)]">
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
            <button className="gh-btn-ghost">
              <Star size={14} /> Star <b className="ml-1 text-[var(--text)]">48</b>
            </button>
            <button className="gh-btn-green">
              <Code2 size={14} /> Code <ChevronDown size={12} />
            </button>
          </div>
        </div>

        <div className="shell border-t border-[var(--border)] py-2 lg:hidden">
          <nav className="flex gap-1 overflow-x-auto">{renderNav(true)}</nav>
        </div>
      </header>

      <div className="shell grid gap-6 py-5 lg:grid-cols-[230px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <div className="mb-2 px-3 font-mono text-xs uppercase tracking-wider text-[var(--muted-2)]">
              Explorer
            </div>
            <nav className="flex flex-col gap-0.5">{renderNav(false)}</nav>
          </div>
        </aside>
        <main className="min-w-0 space-y-6">{children}</main>
      </div>
    </div>
  );
}
