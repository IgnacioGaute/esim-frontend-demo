/** @type {import('next').NextConfig} */

const nextConfig = {
  distDir: 'build',
  output: 'standalone',
  reactStrictMode: true,
  poweredByHeader: false,
  swcMinify: true,
  experimental: {
    esmExternals: 'loose',
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      {
        source: '/download/artime-connect-esim.apk',
        destination:
          'https://airtimeesimstorage.blob.core.windows.net/airtime-esim/artime-connect-esim.apk', // Matched parameters can be used in the destination
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

const createNextIntlPlugin = require('next-intl/plugin');

const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

module.exports = withNextIntl(nextConfig);
