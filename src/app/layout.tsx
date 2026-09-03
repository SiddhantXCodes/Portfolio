import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import RepoChrome from "@/components/RepoChrome";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Siddhant Mishra — Full-Stack Developer",
  description:
    "Full-Stack Developer & Flutter specialist building scalable web apps, mobile products, and government technology solutions. Smart India Hackathon National Winner.",
  keywords: [
    "Siddhant Mishra",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Flutter Developer",
    "Smart India Hackathon Winner",
    "Portfolio",
  ],
  
  authors: [{ name: "Siddhant Mishra" }],
    verification: {
    google: "KkiWh8_JgSmy4h8_af45wgNgn4I-8oubuGZK1M9Av7E",
  },
  openGraph: {
    title: "Siddhant Mishra — Full-Stack Developer",
    description:
      "Portfolio showcasing projects, internships, achievements and technical expertise.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>
        <div className="bg-ambient" aria-hidden />
        <ScrollProgress />
        <RepoChrome>{children}</RepoChrome>
      </body>
    </html>
  );
}
