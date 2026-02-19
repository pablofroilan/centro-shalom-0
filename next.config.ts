import nextMDX from '@next/mdx';
import createNextIntlPlugin from 'next-intl/plugin';

const withMDX = nextMDX({
  extension: /\.mdx?$/,
});

const withNextIntl = createNextIntlPlugin();

const nextConfig = {
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  reactStrictMode: true,
};

export default withNextIntl(withMDX(nextConfig));
