import "./src/env.js";

/** @type {import("next").NextConfig} */
const config = {
  // output: 'standalone',
  eslint: {
    dirs: ['.'],
    ignoreDuringBuilds: true,
  },
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    serverComponentsExternalPackages: ['@electric-sql/pglite'],
  },

};

export default config;
