import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  turbopack: {},
  webpack: (config) => {
    config.resolve.alias["@"] = process.cwd();
    return config;
  },
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1"],
  async headers() {
    return [
      {
        source: "/certificates/:file*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www\\.aurakode\\.in" }],
        destination: "https://aurakode.in/:path*",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
