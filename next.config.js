/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // Disable typed routes (moved out of experimental in newer Next.js versions)
  typedRoutes: false,
  // Force Next.js to use its own TypeScript compilation
  typescript: {
    // This ensures Next.js uses its built-in TypeScript support
    tsconfigPath: './tsconfig.json',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.scdn.co',
      },
      {
        protocol: 'https',
        hostname: 'image-cdn-ak.spotifycdn.com',
      },
      {
        protocol: 'https',
        hostname: 'blend-playlist-covers.spotifycdn.com',
      },
      {
        protocol: 'https',
        hostname: 'image-cdn-fa.spotifycdn.com',
      },
      {
        protocol: 'https',
        hostname: 'miro.medium.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn-images-1.medium.com',
      },
    ],
    unoptimized: false
  }
};

module.exports = nextConfig;
