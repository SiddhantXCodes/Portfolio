"use client";

import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/icons";

const socials = [
  { icon: GithubIcon, label: "GitHub", href: "https://github.com/SiddhantXCodes" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/siddhantmishrapro/" },
  { icon: TwitterIcon, label: "Twitter", href: "https://twitter.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)]">
      <div className="shell py-10">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <a href="#readme" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--gradient)] font-mono text-sm font-bold text-white">
                SM
              </span>
              <span className="text-[15px] font-semibold text-[var(--text)]">
                Siddhant<span className="text-[var(--accent)]">.</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--muted)]">
              Full-Stack Developer building scalable web applications, mobile
              products and government technology solutions.
            </p>
            <div className="mt-5 flex gap-2.5">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border)] text-[var(--muted)] transition-all hover:-translate-y-1 hover:border-[var(--primary)] hover:text-[var(--accent)]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--text)]">
              Get in touch
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--muted)]">
              <li>
                <a href="mailto:siddhantmishra.pro@gmail.com" className="transition-colors hover:text-[var(--accent)]">
                  siddhantmishra.pro@gmail.com
                </a>
              </li>
              <li>UP, India</li>
              <li className="inline-flex items-center gap-2">
                <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--secondary)]" />
                Available for work
              </li>
            </ul>
          </div>
        </div>

        <div className="divider my-8" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-[var(--muted-2)]">
            © {new Date().getFullYear()} Siddhant Mishra. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            Back to top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
