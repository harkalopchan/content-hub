/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    mdxRs: true,
  },
  images: {
    domains: ['cdn.sanity.io', 'images.ctfassets.net', 'images.unsplash.com'],
    formats: ['image/webp', 'image/avif'],
  },

}

module.exports = nextConfig
