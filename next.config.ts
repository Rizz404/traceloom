import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  // shortcut: a backup may hold about 1,000 rounds, upload through a route handler when one is larger
  experimental: { serverActions: { bodySizeLimit: "8mb" } },
};

export default createNextIntlPlugin()(nextConfig);
