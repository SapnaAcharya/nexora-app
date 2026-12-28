import type { NextConfig } from "next";

const API_URL = process.env.API_URL ?? "http://localhost:5080";

const nextConfig: NextConfig = {
  // Lets the dev site work when opened by IP address as well as localhost.
  allowedDevOrigins: ["127.0.0.1", "192.168.1.66"],
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  async rewrites() {
    return [{ source: "/uploads/:path*", destination: `${API_URL}/uploads/:path*` }];
  },
};

export default nextConfig;
