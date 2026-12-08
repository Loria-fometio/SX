import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Dev only: lets a phone on the same Wi-Fi load the page's JavaScript
  // (otherwise menus/buttons don't respond when opened via the LAN IP).
  allowedDevOrigins: ["192.168.232.188"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
    ],
  },
};

export default nextConfig;
