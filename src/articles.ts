import type { ArticleId, Locale, ServiceId } from './i18n/types'
import { dictionaries } from './i18n'

interface ArticleMeta {
  slug: string
  // Service page the article leads to; its hub chain forms the breadcrumbs.
  service: ServiceId
  // Other service pages that also link to the article.
  alsoOn?: ServiceId[]
  // ISO dates for Article JSON-LD, the byline and sitemap lastmod.
  published: string
  updated: string
}

// Articles have no index page and no menu entry: they are reached from links
// on service pages and the home page, and listed in sitemap.xml.
export const ARTICLES: Record<ArticleId, ArticleMeta> = {
  claudeCodeBeginners: {
    slug: 'claude-code-for-beginners',
    service: 'claudeCode',
    alsoOn: ['ai'],
    published: '2026-11-21',
    updated: '2026-12-27',
  },
  mockInterviewGuide: {
    slug: 'mock-interview',
    service: 'mockInterview',
    alsoOn: ['mentoring', 'frontendMentoring', 'backendMentoring'],
    published: '2026-11-21',
    updated: '2026-12-27',
  },
  claudeCodeVsCodex: {
    slug: 'claude-code-vs-codex',
    service: 'claudeCode',
    alsoOn: ['ai', 'localLlm'],
    published: '2026-11-21',
    updated: '2026-12-27',
  },
  cursorGrokBuild: {
    slug: 'cursor-grok-build',
    service: 'ai',
    alsoOn: ['claudeCode'],
    published: '2026-12-27',
    updated: '2026-12-27',
  },
  claudeCodeWindowsErrors: {
    slug: 'claude-code-windows-install-errors',
    service: 'claudeCode',
    published: '2026-12-27',
    updated: '2026-12-27',
  },
  claudeCodePricing: {
    slug: 'claude-code-pricing-limits',
    service: 'claudeCode',
    alsoOn: ['ai'],
    published: '2026-12-27',
    updated: '2026-12-27',
  },
  claudeCodeRussia: {
    slug: 'claude-code-alternatives-russia',
    service: 'claudeCode',
    alsoOn: ['ai', 'localLlm'],
    published: '2026-12-27',
    updated: '2026-12-27',
  },
  frontendInterviewQuestions: {
    slug: 'frontend-interview-questions',
    service: 'frontendMentoring',
    alsoOn: ['mockInterview', 'mentoring'],
    published: '2026-12-27',
    updated: '2026-12-27',
  },
  manualToAutomationQa: {
    slug: 'manual-to-automation-qa',
    service: 'qa',
    published: '2026-12-27',
    updated: '2026-12-27',
  },
  firstSmartContract: {
    slug: 'first-smart-contract',
    service: 'web3',
    published: '2026-12-27',
    updated: '2026-12-27',
  },
}

export const ARTICLE_IDS = Object.keys(ARTICLES) as ArticleId[]

export const articlePath = (id: ArticleId): string => `/articles/${ARTICLES[id].slug}`

export const articleBySlug = (slug: string): ArticleId | undefined =>
  ARTICLE_IDS.find(id => ARTICLES[id].slug === slug)

// Locales the article is written in.
export const articleLocales = (id: ArticleId): Locale[] =>
  (Object.keys(dictionaries) as Locale[]).filter(locale => dictionaries[locale].articles[id])

// Articles written in the locale, most recently updated first.
export const articlesIn = (locale: Locale): ArticleId[] =>
  ARTICLE_IDS.filter(id => dictionaries[locale].articles[id])
    .sort((a, b) => ARTICLES[b].updated.localeCompare(ARTICLES[a].updated) || ARTICLES[b].published.localeCompare(ARTICLES[a].published))

// Articles to link from a service page, in the given locale.
export const articlesFor = (service: ServiceId, locale: Locale): ArticleId[] =>
  ARTICLE_IDS.filter(id =>
    (ARTICLES[id].service === service || ARTICLES[id].alsoOn?.includes(service))
    && dictionaries[locale].articles[id])
