import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: {
      displayName: process.env.NODE_ENV === "development",
      fileName: process.env.NODE_ENV === "development",
    }
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
        port: '',
        pathname: '/t/p/**',  // Allows all TMDB image paths
      },
    ],
  },
  reactCompiler: true,
};

export default nextConfig;
