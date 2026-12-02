import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Blog covers and inline article images are served by the WordPress host.
    remotePatterns: [
      { protocol: 'https', hostname: 'www.blog.aimarketingtechnology.com' },
      { protocol: 'https', hostname: 'blog.aimarketingtechnology.com' },
    ],
  },

  // Performance optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Optimize production builds
  productionBrowserSourceMaps: false,

  // Reduce bundle size
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react', 'react-international-phone'],
  },

  // Opt server dependencies out of webpack bundling into vendor-chunks
  serverExternalPackages: ['@clerk/nextjs', '@google-cloud/secret-manager'],

  // Standalone PPC landing page (Google Ads). It is a self-contained static
  // document in /public, deliberately kept outside the app shell so the site
  // chrome and global Tailwind styles cannot alter it. See public/lp/.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/ppc/websites', destination: '/lp/ppc/websites/index.html' },
      ],
    };
  },

  // The page was briefly live at /web-design-company; keep that URL working for any
  // link already in the wild. Safe to delete once nothing points at it.
  async redirects() {
    return [
      { source: '/web-design-company', destination: '/ppc/websites', permanent: true },
      { source: '/conversations', destination: '/products/conversations', permanent: true },
      { source: '/crm', destination: '/products/crm', permanent: true },
      { source: '/emails', destination: '/products/emails', permanent: true },
      { source: '/listings', destination: '/products/listings', permanent: true },
      { source: '/reviews', destination: '/products/reviews', permanent: true },
      { source: '/social', destination: '/products/social', permanent: true },
    ];
  },

  // Headers for caching. Production only: in dev, chunk filenames are not content-hashed
  // (main-app.js, page.js, ...), so an "immutable" header makes the browser keep serving
  // stale JS after a restart and fails with "Cannot read properties of undefined (reading 'call')".
  async headers() {
    if (process.env.NODE_ENV !== 'production') return [];
    return [
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
