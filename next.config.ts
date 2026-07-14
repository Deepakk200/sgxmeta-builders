import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  pageExtensions: ['ts', 'tsx', 'mdx'],
};

// MDX for prose content (§7, C-10). Compiled at build; no runtime MDX.
const withMDX = createMDX({});

export default withMDX(nextConfig);