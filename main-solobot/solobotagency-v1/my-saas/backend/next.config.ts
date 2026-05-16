import type { NextConfig } from "next";

// Backend - API-only configuration
const nextConfig: NextConfig = {
  // Only expose API routes
  pageExtensions: ["ts", "tsx"],
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
