import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: false,
  },
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'wcysachthybjdoosslth.supabase.co',
      }
    ]
  },
    agentRules: false,
};

export default nextConfig;
