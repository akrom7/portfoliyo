/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  // Keep Lenis's duration-based wheel animation intact in production bundles.
  swcMinify: false,
};

module.exports = nextConfig;
