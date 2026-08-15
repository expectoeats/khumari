import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "kit.pndrnt.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
