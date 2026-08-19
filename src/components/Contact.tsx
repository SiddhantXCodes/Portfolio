"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import SectionHeading from "@/components/SectionHeading";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subject = String(data.get("subject") || "");
    const message = String(data.get("message") || "");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:siddhant@email.com?subject=${encodeURIComponent(
      subject || "Let's work together"
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="section bg-[var(--bg-soft)]">
      <div className="shell">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something{" "}
              <span className="gradient-text">great.</span>
            </>
          }
          subtitle="Have a role, a project, or just an idea? I'd love to hear about it."
        />

        <div className="mx-auto mt-14 grid max-w-5xl gap-7 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-5"
          >
            <div className="card p-7">
              <h3 className="text-xl font-bold text-[var(--text)]">Get in touch</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                The fastest way to reach me is email — I usually reply within a day.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  { icon: Mail, label: "siddhant@email.com", href: "mailto:siddhant@email.com" },
                  { icon: GithubIcon, label: "github.com/siddhant", href: "https://github.com" },
                  { icon: LinkedinIcon, label: "linkedin.com/in/siddhant", href: "https://linkedin.com" },
                  { icon: MapPin, label: "Jhansi, India", href: "#" },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-[var(--border)] px-4 py-3 transition-colors hover:border-[var(--primary)]"
                  >
                    <span className="icon-tile h-9 w-9">
                      <Icon size={16} />
                    </span>
                    <span className="text-sm text-[var(--muted)] transition-colors group-hover:text-[var(--text)]">
                      {label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="card flex items-center gap-3 p-6">
              <span className="pulse-dot h-3 w-3 rounded-full bg-[var(--secondary)]" />
              <span className="text-sm text-[var(--muted)]">
                Currently <span className="text-[var(--text)]">open to opportunities</span> — full-time or freelance.
              </span>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="card flex flex-col gap-4 p-7"
          >
            <h3 className="text-xl font-bold text-[var(--text)]">Send a message</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                name="name"
                required
                placeholder="Your name"
                className="rounded-xl border border-[var(--border)] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted-2)] outline-none transition-colors focus:border-[var(--primary)]"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Your email"
                className="rounded-xl border border-[var(--border)] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted-2)] outline-none transition-colors focus:border-[var(--primary)]"
              />
            </div>
            <input
              name="subject"
              placeholder="Subject"
              className="rounded-xl border border-[var(--border)] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted-2)] outline-none transition-colors focus:border-[var(--primary)]"
            />
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project or role..."
              className="resize-none rounded-xl border border-[var(--border)] bg-white/[0.03] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted-2)] outline-none transition-colors focus:border-[var(--primary)]"
            />
            <button type="submit" className="btn btn-primary mt-1 w-full justify-center">
              <Send size={17} /> Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
