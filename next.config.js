/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export for Cloudflare Pages (no server needed).
  output: 'export',
  // The image optimizer needs a server; images are served as files from public/img/uploads.
  images: { unoptimized: true },
  trailingSlash: true,
}

module.exports = nextConfig
