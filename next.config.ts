import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Keep each resized image for 31 days. The default for remote images is
    // one hour, after which the next view resizes it again - and every resize
    // counts against the account's 5,000 a month on Vercel's free plan.
    minimumCacheTTL: 2678400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**"
      }
    ]
  }
};

export default nextConfig;
