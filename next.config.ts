import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/mystery", destination: "/2026/mystery", permanent: true },
      { source: "/money", destination: "/2026/money", permanent: true },
    ];
  },
  async headers() {
    // Private links carry a token in the address, so never pass it on.
    return [
      {
        source: "/exchange/:path*",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
    ];
  },
};

export default nextConfig;
