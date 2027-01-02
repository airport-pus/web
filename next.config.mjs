import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from 'next/constants.js';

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

export default async function configure(phase) {
  if (phase === PHASE_DEVELOPMENT_SERVER || phase === PHASE_PRODUCTION_BUILD) {
    const { generateSkyTextures } = await import('./scripts/sky-textures.mjs');
    await generateSkyTextures();
  }
  return nextConfig;
}
