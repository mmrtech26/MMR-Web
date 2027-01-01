import type { NextConfig } from 'next';

// Builds plain files into /out, so the site runs on any host.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};

export default config;
