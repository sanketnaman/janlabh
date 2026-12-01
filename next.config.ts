import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Allow access to remote image placeholder.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  transpilePackages: ['motion'],
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.janlabh.in',
          },
        ],
        destination: 'https://janlabh.in/:path*',
        permanent: true,
      },
      {
        source: '/updates/ayushman-vaya-vandana-card-seniors-70-plus-rollout',
        destination: '/schemes/senior-citizen-ayushman-card-70-plus',
        permanent: true,
      },
      {
        source: '/hi/updates/ayushman-vaya-vandana-card-seniors-70-plus-rollout',
        destination: '/hi/schemes/senior-citizen-ayushman-card-70-plus',
        permanent: true,
      },
      {
        source: '/updates/pm-kisan-24th-installment-released-25th-status',
        destination: '/updates/pm-kisan-installment-status',
        permanent: true,
      },
      {
        source: '/hi/updates/pm-kisan-24th-installment-released-25th-status',
        destination: '/hi/updates/pm-kisan-installment-status',
        permanent: true,
      },
    ];
  },
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
