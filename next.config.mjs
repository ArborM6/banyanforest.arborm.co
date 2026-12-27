/** @type {import('next').NextConfig} */
const nextConfig = {
  // Metadata is local. Put it in <head> even for clients that cannot run JS.
  htmlLimitedBots: /.*/,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
