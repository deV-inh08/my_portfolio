import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['gsap', 'motion', 'lucide-react'],
  },
  images: {
    remotePatterns: [{
      protocol: 'https',
      hostname: 'skillicons.dev',
      pathname: '/**',
    }, {
      protocol: 'http',
      hostname: 'www.w3.org',
      pathname: '/**',
    }]
  }
};

export default nextConfig;
