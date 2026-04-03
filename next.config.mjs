import createNextIntlPlugin from 'next-intl/plugin';

/** @param {string | undefined} value */
function hostFromEnv(value) {
  if (!value || typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      return new URL(trimmed).hostname;
    } catch {
      return undefined;
    }
  }
  return trimmed;
}

function imageDomainsFromEnv() {
  const base = ['localhost'];
  const extra = (process.env.NEXT_PUBLIC_IMAGE_DOMAINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return [...base, ...extra];
}

const withNextIntl = createNextIntlPlugin();

const serverHost = hostFromEnv(process.env.NEXT_PUBLIC_SERVER_HOSTNAME);
const appHost = hostFromEnv(process.env.NEXT_PUBLIC_APP_HOSTNAME);

const remotePatterns = [
  {
    protocol: 'https',
    hostname: 'images.pexels.com',
    port: '',
    pathname: '/**',
  },
];

if (serverHost) {
  remotePatterns.push({
    protocol: 'https',
    hostname: serverHost,
    port: '',
    pathname: '/**',
  });
}
if (appHost) {
  remotePatterns.push({
    protocol: 'https',
    hostname: appHost,
    port: '',
    pathname: '/**',
  });
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: false,
  experimental: {
    typedRoutes: true,
  },
  images: {
    unoptimized: Boolean(process.env.IMAGE_OPTIMIZATION),
    domains: imageDomainsFromEnv(),
    remotePatterns,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default withNextIntl(nextConfig);
