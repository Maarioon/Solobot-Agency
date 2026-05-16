// Backend - API-only configuration
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Only expose API routes
  pageExtensions: ["ts", "tsx", "js"],
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
