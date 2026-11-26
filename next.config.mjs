import { blogRedirects } from './src/data/blog-redirects.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    // trailingSlash is on, so /blog/old-slug first gets Next's built-in 308 to /blog/old-slug/,
    // which this rule then sends to the new slug with a 301.
    return blogRedirects.map(({ from, to }) => ({
      source: `/blog/${from}/`,
      destination: `/blog/${to}/`,
      statusCode: 301,
    }));
  },
};

export default nextConfig;
