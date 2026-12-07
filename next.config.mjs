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
      {
        source: "/ziff2.html",
        destination: "/ziff2",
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
        {
          source: "/ziff2",
          destination: "/ziff2.html",
        },
      ],
      afterFiles: [],
      fallback: [],
    }
  },
}

export default nextConfig
