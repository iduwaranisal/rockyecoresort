import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 85],
    deviceSizes: [420, 640, 828, 1080, 1280, 1600, 1920],
  },
  async redirects() {
    return [{ source: '/booking', destination: '/contact', permanent: true }];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
