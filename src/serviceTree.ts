import type { ServiceId } from './i18n/types'

// URL of each service page.
export const SERVICE_PATHS: Record<ServiceId, string> = {
  mentoring: '/services/mentoring',
  qa: '/services/qa',
  ai: '/services/ai',
  business: '/services/business',
  claudeCode: '/services/ai/claude-code',
  mockInterview: '/services/mentoring/mock-interview',
  frontendMentoring: '/services/mentoring/frontend',
  backendMentoring: '/services/mentoring/backend',
  web3: '/services/web3',
  solana: '/services/web3/solana',
  seo: '/services/seo',
  geo: '/services/seo/geo',
  localLlm: '/services/ai/local-llm',
}

// Child page -> its hub. Hubs are listed on /services; children are linked from their hub.
export const SERVICE_PARENT: Partial<Record<ServiceId, ServiceId>> = {
  claudeCode: 'ai',
  mockInterview: 'mentoring',
  frontendMentoring: 'mentoring',
  backendMentoring: 'mentoring',
  solana: 'web3',
  geo: 'seo',
  localLlm: 'ai',
}

export const childrenOf = (id: ServiceId): ServiceId[] =>
  (Object.keys(SERVICE_PARENT) as ServiceId[]).filter(child => SERVICE_PARENT[child] === id)

// Accent color of each top-level service; subpages use their parent's color.
const ACCENTS: Partial<Record<ServiceId, string>> = {
  mentoring: '#82F9A1',
  qa: '#7FD8FF',
  ai: '#FFD36E',
  business: '#FF9F7F',
  web3: '#C3A6FF',
  seo: '#FF8FCF',
}

export const serviceAccent = (id: ServiceId): string =>
  ACCENTS[SERVICE_PARENT[id] ?? id] ?? '#82F9A1'
