/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
  reactStrictMode: true,
  // Moved pages: the three-way comparison became Claude Code vs Codex; SEO left the business section.
  async redirects() {
    return [
      { source: '/articles/claude-code-vs-cursor-vs-codex', destination: '/articles/claude-code-vs-codex', permanent: true },
      { source: '/services/business/seo', destination: '/services/seo', permanent: true },
    ]
  },
  i18n: {
    locales: ['en', 'ru'],
    defaultLocale: 'en',
    localeDetection: false,
  },
}

module.exports = nextConfig
