"use client";

import { useEffect, useState } from "react";
import { Menu, X, FileText, Clock, FolderGit2 } from "lucide-react";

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

export default function FloatingNav() {
  const [open, setOpen] = useState(false);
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />
      )}

      <div className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-50 flex flex-col items-end gap-3 sm:right-5 lg:hidden">
        {open && (
          <div className="w-56 origin-bottom-right animate-[menuIn_0.18s_ease] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl shadow-black/50">
            <div className="border-b border-[var(--border)] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[var(--muted-2)]">
              Navigate
            </div>
            <nav className="flex flex-col p-2">
              {nav.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      isActive
                        ? "bg-white/[0.06] text-[var(--text)]"
                        : "text-[var(--muted)] hover:bg-white/[0.03] hover:text-[var(--text)]"
                    }`}
                  >
                    <Icon
                      size={16}
                      className={isActive ? "text-[var(--accent)]" : "text-[var(--muted-2)]"}
                    />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        )}

        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          className="grid h-13 w-13 place-items-center rounded-full bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent)]/30 transition-transform hover:scale-105 active:scale-95 sm:h-14 sm:w-14"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </>
  );
}
