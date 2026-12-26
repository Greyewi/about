/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    styledComponents: true,
  },
  reactStrictMode: true,
  // The Claude Code / Cursor / Codex comparison became Claude Code vs Codex; Cursor got its own article.
  async redirects() {
    return [
      { source: '/articles/claude-code-vs-cursor-vs-codex', destination: '/articles/claude-code-vs-codex', permanent: true },
    ]
  },
  i18n: {
    locales: ['en', 'ru'],
    defaultLocale: 'en',
    localeDetection: false,
  },
}

module.exports = nextConfig
