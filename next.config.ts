import nextMDX from '@next/mdx';
import createNextIntlPlugin from 'next-intl/plugin';
import { RemotePattern } from 'next/dist/shared/lib/image-config';

const withMDX = nextMDX({
  extension: /\.mdx?$/,
});

const withNextIntl = createNextIntlPlugin();

const remotePatterns: RemotePattern[] = [
  {
    protocol: 'https',
    hostname: 'picsum.photos',
  },
  {
    protocol: 'https',
    hostname: 'sample-videos.com',
  },
  {
    protocol: 'https',
    hostname: '*.cdninstagram.com',
  },
  {
    protocol: 'https',
    hostname: 'scontent.cdninstagram.com',
  },
];

const nextConfig = {
  images: {
    remotePatterns,
  },
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  reactStrictMode: true,
};

export default withNextIntl(withMDX(nextConfig));
