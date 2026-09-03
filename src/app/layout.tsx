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

const SITE_URL = "https://siddhantmishra.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Siddhant Mishra — Full-Stack Developer & Flutter Specialist | Portfolio",
    template: "%s | Siddhant Mishra",
  },
  description:
    "Siddhant Mishra is a Full-Stack Developer & Flutter specialist from Jhansi, India. Building scalable web apps, mobile products, and government technology solutions. Smart India Hackathon National Winner. Open to opportunities.",
  keywords: [
    "Siddhant Mishra",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Flutter Developer",
    "TypeScript Developer",
    "Web Developer India",
    "Frontend Developer",
    "Backend Developer",
    "Mobile App Developer",
    "Smart India Hackathon Winner",
    "GovTech Developer",
    "Dunitelabs",
    "SiddhantXCodes",
    "Portfolio",
    "Software Engineer Jhansi",
    "Full Stack Developer Uttar Pradesh",
    "Government Technology Solutions",
    "GIS Developer",
    "React Next.js Portfolio",
  ],
  authors: [{ name: "Siddhant Mishra", url: SITE_URL }],
  creator: "Siddhant Mishra",
  publisher: "Siddhant Mishra",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: "KkiWh8_JgSmy4h8_af45wgNgn4I-8oubuGZK1M9Av7E",
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Siddhant Mishra — Full-Stack Developer & Flutter Specialist",
    description:
      "Full-Stack Developer & Flutter specialist building scalable web apps, mobile products, and government technology solutions. Smart India Hackathon National Winner.",
    url: SITE_URL,
    siteName: "Siddhant Mishra Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Siddhant Mishra — Full-Stack Developer & Flutter Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Siddhant Mishra — Full-Stack Developer & Flutter Specialist",
    description:
      "Full-Stack Developer & Flutter specialist building scalable web apps, mobile products, and government technology solutions. Smart India Hackathon National Winner.",
    images: ["/profile.jpg"],
    creator: "@SiddhantXCodes",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Siddhant Mishra",
  url: SITE_URL,
  image: `${SITE_URL}/profile.jpg`,
  jobTitle: "Full-Stack Developer & Flutter Specialist",
  description:
    "Full-Stack Developer & Flutter specialist building scalable web apps, mobile products, and government technology solutions. Smart India Hackathon National Winner.",
  email: "siddhantmishra.pro@gmail.com",
  sameAs: [
    "https://github.com/SiddhantXCodes",
    "https://www.linkedin.com/in/siddhantmishrapro/",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jhansi",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "BIET Jhansi",
    department: "Electronics & Communication Engineering",
  },
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Flutter",
    "Dart",
    "Node.js",
    "Firebase",
    "JavaScript",
    "Web Development",
    "Mobile App Development",
    "Full Stack Development",
  ],
  award: "Smart India Hackathon National Winner",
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <div className="bg-ambient" aria-hidden />
        <ScrollProgress />
        <RepoChrome>{children}</RepoChrome>
      </body>
    </html>
  );
}
