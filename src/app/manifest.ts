import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Siddhant Mishra — Full-Stack Developer & Flutter Specialist",
    short_name: "Siddhant Mishra",
    description:
      "Full-Stack Developer & Flutter specialist building scalable web apps, mobile products, and government technology solutions. Smart India Hackathon National Winner.",
    start_url: "/",
    display: "standalone",
    background_color: "#f1ebdf",
    theme_color: "#151310",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
