import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Christmas",
    short_name: "Christmas",
    description: "A Christmas countdown, a gift exchange and mystery boxes.",
    start_url: "/",
    display: "standalone",
    background_color: "#760006",
    theme_color: "#760006",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
