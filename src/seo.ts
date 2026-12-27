import type { IncomingMessage } from 'http'
import { cvStructure } from './i18n/structure'

// NEXT_PUBLIC_SITE_URL: the site's public base URL (e.g. https://example.com,
// no trailing slash). See README.md.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '')

// Routes listed in sitemap.xml, in both locales.
export const PUBLIC_ROUTES = ['/', '/services', '/services/mentoring', '/services/mentoring/frontend', '/services/mentoring/backend', '/services/mentoring/mock-interview', '/services/qa', '/services/ai', '/services/ai/claude-code', '/services/ai/local-llm', '/services/business', '/services/seo', '/services/seo/geo', '/services/web3', '/services/web3/solana', '/history', '/cv']

// Per-page SEO passed through pageProps by pages whose title is not keyed by route (articles).
export interface PageSeo {
  title: string
  description: string
  // Locales the page exists in; hreflang is emitted only for these.
  locales: string[]
  ogType: 'article'
}

// Hourly rate, one for all services. Shown on service pages and in Service JSON-LD.
export const PRICE = {
  ru: { amount: 3500, currency: 'RUB' },
  en: { amount: 50, currency: 'USD' },
}

// The same price as text, for copy: "3 500 ₽" / "$50". Formatted by hand, not toLocaleString,
// so server and browser always render the same characters.
export const PRICE_LABEL = {
  ru: `${String(PRICE.ru.amount).replace(/\B(?=(\d{3})+$)/g, ' ')} ₽`,
  en: `$${PRICE.en.amount}`,
}

export const PROFI_URL ='https://profi.ru/profile/SuntsevSM'

export const SAME_AS = [
  PROFI_URL,
  'https://getmentor.dev/mentor/sergey-suncev-1175',
  'https://solvery.io/ru/mentor/1527',
  'https://career.habr.com/greyewi',
  'https://www.linkedin.com/in/sergey-suntsev-219817113',
  'https://github.com/Greyewi',
  'https://www.instagram.com/greyewi',
  `https://t.me/${cvStructure.person.tg}`,
]

// sitemap.xml and robots.txt need absolute URLs. Without NEXT_PUBLIC_SITE_URL
// they fall back to the host the request came in on.
export const baseUrlFromRequest = (req: IncomingMessage): string => {
  if (SITE_URL) return SITE_URL
  const proto = (req.headers['x-forwarded-proto'] as string | undefined)?.split(',')[0] ?? 'http'
  return `${proto}://${req.headers.host}`
}

// Locale-prefixed path; the default locale is served unprefixed.
export const localePath = (path: string, locale: string, defaultLocale: string): string =>
  locale === defaultLocale ? path : (path === '/' ? `/${locale}` : `/${locale}${path}`)

// JSON for a <script type="application/ld+json">; `<` is escaped so a string
// can't close the script tag.
export const jsonLd = (data: object): { __html: string } =>
  ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })
