import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Siddhant Mishra | Full Stack Developer",
  description:
    "Full Stack Developer, Flutter Developer and Smart India Hackathon Winner building scalable web applications, mobile apps and government technology solutions.",

  keywords: [
    "Siddhant Mishra",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Flutter Developer",
    "Web Developer",
    "Smart India Hackathon Winner",
    "Portfolio",
  ],

  authors: [
    {
      name: "Siddhant Mishra",
    },
  ],

  openGraph: {
    title: "Siddhant Mishra | Full Stack Developer",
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
      className={`
        ${geistSans.variable}
        ${geistMono.variable}
      `}
    >
      <body>
        {children}
      </body>
    </html>
  );
}