const pages = process.env.GITHUB_PAGES === 'true';
const basePath = pages ? '/web' : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(pages && {
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
    distDir: '.next-pages',
  }),
  reactStrictMode: true,
  devIndicators: false,
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
