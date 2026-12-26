import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  output: 'export',
  basePath: '/Zyphor-Cloud',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
