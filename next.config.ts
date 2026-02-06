import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,// next.config.js

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "comicvine.gamespot.com",
        pathname: "/a/uploads/**",
      },
    ],
  },

};

export default nextConfig;
