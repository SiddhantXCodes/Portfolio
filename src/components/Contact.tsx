"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send, Building2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import SectionHeading from "@/components/SectionHeading";

const contacts = [
  { icon: Mail, label: "Email", value: "siddhantmishra.pro@gmail.com", href: "mailto:siddhantmishra.pro@gmail.com" },
  { icon: GithubIcon, label: "GitHub", value: "SiddhantXCodes", href: "https://github.com/SiddhantXCodes" },
  { icon: LinkedinIcon, label: "LinkedIn", value: "siddhant", href: "https://www.linkedin.com/in/siddhantmishrapro/" },
  { icon: Building2, label: "Company", value: "Dunitelabs", href: "https://dunitelabs.pages.dev/" },
  { icon: MapPin, label: "Location", value: "UP, India", href: "#" },
];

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
    window.location.href = `mailto:siddhantmishra.pro@gmail.com?subject=${encodeURIComponent(
      subject || "Let's work together"
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section>
      <div className="shell relative">
        <div className="pointer-events-none absolute -top-8 left-10 h-52 w-52 rounded-full bg-[var(--accent-soft)] opacity-25 blur-3xl -z-10" />
        <div className="pointer-events-none absolute -top-8 right-10 h-52 w-52 rounded-full bg-[var(--gh-purple-soft)] opacity-20 blur-3xl -z-10" />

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

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7 }}
            className="flex min-w-0 flex-col gap-4"
          >
            {contacts.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center gap-3 rounded-2xl border border-[var(--border)] bg-white/[0.02] p-4 transition-colors hover:border-[var(--accent)] sm:gap-4"
              >
                <span className="icon-tile h-11 w-11 shrink-0">
                  <Icon size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wide text-[var(--muted-2)]">{label}</p>
                  <p className="truncate text-sm font-medium text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:text-base">
                    {value}
                  </p>
                </div>
              </a>
            ))}

          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="card flex min-w-0 flex-col gap-4 p-5 sm:p-7"
          >
            <h3 className="text-xl font-bold text-[var(--text)]">Send a message</h3>
         
              <input
                name="name"
                required
                placeholder="Your name"
                className="w-full min-w-0 rounded-xl border border-[var(--border)] bg-white/[0.03] px-4 py-3 text-base text-[var(--text)] placeholder:text-[var(--muted-2)] outline-none transition-colors focus:border-[var(--primary)] sm:text-sm"
              />
              <input
                name="email"
                type="email"
                required
                placeholder="Your email"
                className="w-full min-w-0 rounded-xl border border-[var(--border)] bg-white/[0.03] px-4 py-3 text-base text-[var(--text)] placeholder:text-[var(--muted-2)] outline-none transition-colors focus:border-[var(--primary)] sm:text-sm"
              />
           
            <input
              name="subject"
              placeholder="Subject"
              className="w-full min-w-0 rounded-xl border border-[var(--border)] bg-white/[0.03] px-4 py-3 text-base text-[var(--text)] placeholder:text-[var(--muted-2)] outline-none transition-colors focus:border-[var(--primary)] sm:text-sm"
            />
            <textarea
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project or role..."
              className="w-full min-w-0 resize-none rounded-xl border border-[var(--border)] bg-white/[0.03] px-4 py-3 text-base text-[var(--text)] placeholder:text-[var(--muted-2)] outline-none transition-colors focus:border-[var(--primary)] sm:text-sm"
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
