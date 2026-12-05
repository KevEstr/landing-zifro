/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Optimizaciones de rendimiento
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizeCss: true,
  },
  async redirects() {
    return [
      {
        source: "/ziff.html",
        destination: "/ziff",
        permanent: true,
      },
    ]
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/ventas.html",
        },
        {
          source: "/ziff",
          destination: "/ziff.html",
        },
      ],
      afterFiles: [],
      fallback: [],
    }
  },
}

export default nextConfig
