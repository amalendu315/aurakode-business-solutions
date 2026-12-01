import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  turbopack: {},
  webpack: (config) => {
    config.resolve.alias["@"] = process.cwd();
    return config;
  },
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1"],
};
export default nextConfig;
