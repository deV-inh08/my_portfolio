import type { NextConfig } from "next";
import NextBundleAnalyzer from '@next/bundle-analyzer'

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['gsap', 'lucide-react'],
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

const withBundleAnalyzer = NextBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

export default withBundleAnalyzer(nextConfig);
