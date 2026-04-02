import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.squarespace-cdn.com' },
      { protocol: 'https', hostname: 'static1.squarespace-cdn.com' },
      { protocol: 'https', hostname: 'yvnuayzslukamizrlhwb.supabase.co' },
    ],
  },
}

export default nextConfig
