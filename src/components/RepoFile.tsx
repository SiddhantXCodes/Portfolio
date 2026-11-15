import { type ComponentType, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type IconType = ComponentType<{ size?: number; className?: string }>;

export default function RepoFile({
  id,
  path,
  icon: Icon,
  children,
}: {
  id: string;
  path: string;
  icon: IconType;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-label={path}
      className="scroll-mt-28 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="flex items-center gap-2 border-b border-[var(--border)] bg-[var(--surface-2)] px-4 py-2.5 font-mono text-xs sm:px-6">
        <Icon size={14} className="shrink-0 text-[var(--accent)]" />
        <span className="truncate">
          <span className="text-[var(--muted-2)]">portfolio</span>
          <ChevronRight size={12} className="mx-1 inline align-middle text-[var(--muted-2)]" />
          <span className="text-[var(--text)]">{path}</span>
        </span>
        <span className="ml-auto hidden shrink-0 gap-4 text-[var(--muted-2)] sm:flex">
          <span>Raw</span>
          <span>Blame</span>
          <span>History</span>
        </span>
      </div>
      <div className="px-0 py-4 sm:py-5">{children}</div>
    </section>
  );
}
