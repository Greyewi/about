import type { ReactNode } from 'react'
import type { RoadmapId, SkillId, JobId } from './structure'

export type Locale = 'en' | 'ru'

export interface SeoText {
  title: string
  description: string
  cvTitle: string
  cvDescription: string
  historyTitle: string
  historyDescription: string
  servicesTitle: string
  servicesDescription: string
  mentoringTitle: string
  mentoringDescription: string
  qaTitle: string
  qaDescription: string
  aiTitle: string
  aiDescription: string
  businessTitle: string
  businessDescription: string
  claudeCodeTitle: string
  claudeCodeDescription: string
  mockInterviewTitle: string
  mockInterviewDescription: string
  frontendMentoringTitle: string
  frontendMentoringDescription: string
  backendMentoringTitle: string
  backendMentoringDescription: string
  web3Title: string
  web3Description: string
  solanaTitle: string
  solanaDescription: string
  seoTitle: string
  seoDescription: string
  localLlmTitle: string
  localLlmDescription: string
  geoTitle: string
  geoDescription: string
}

export interface UiText {
  nav: { main: string; story: string; cv: string; services: string }
  // Heading of the latest-articles links on the home page.
  articlesLabel: string
  // aria-labels of the mobile burger button.
  menu: { open: string; close: string }
  // Visually hidden H1 of the History page (the timeline has no visible heading).
  historyHeading: string
  personName: string
  jobTitle: string
  cookies: {
    label: string
    text: string
    accept: string
    decline: string
  }
  contact: {
    cta: string
    title: string
    note: string
    close: string
  }
  service: {
    faqTitle: string
    hubTitle: string
    hubLead: string
    // Label of the link from a service page to the block below.
    formatLink: string
    // /services, below the cards: how the sessions run, as a list.
    hubHowTitle: string
    hubHow: string[]
    // Section headings on /services, one per audience.
    groupPeople: string
    groupBusiness: string
    more: string
    back: string
    subpagesTitle: string
    // Price block above the contact box: heading, the rate in large type, then points.
    priceTitle: string
    price: string
    priceItems: string[]
    // Shared FAQ entry about payment, appended to every service page's FAQ.
    paymentFaq: { q: string; a: string }
    // Business pages: hourly work, paid on the client's own schedule.
    // Replaces the payment point of priceItems (index 1) on business pages.
    businessPricePay: string
    businessPaymentFaq: { q: string; a: string }
    // Rating line; followed by a link to Profi.ru.
    rating: (value: number, count: number) => string
    // Same rating on business pages, worded for clients rather than students.
    businessRating: (value: number, count: number) => string
    // Heading of the student quotes block (RU pages only).
    reviewsTitle: string
    // Heading of the plain list of related articles on a service page.
    articlesTitle: string
  }
  article: {
    // Shown after the author's name in the byline; also the author's jobTitle in Article JSON-LD.
    authorRole: string
    // "Updated" label in the byline, followed by the date.
    updated: string
    // Heading above the card of the service the article leads to.
    relatedService: string
  }
  cv: {
    personalInfo: string
    skills: string
    education: string
    experience: string
    phone: string
    email: string
    telegram: string
    linkedin: string
  }
  seo: SeoText
}

export interface MainText {
  intro: string[]
  greeting: string
  // The page's h1: one plain sentence above the description, styled as body text.
  headline: string
  // A short paragraph about who I am, between the headline and the social links.
  about: string
  description: ReactNode
}

export interface GoalItem {
  name: string
  note?: string
}

export interface RoadmapText {
  plot: ReactNode
  goalsLabel: string
  goals: GoalItem[]
  plotPosition?: string
  goalsPosition?: string
}

export interface CvText {
  about: string
  education: { name: string; description: string; gradeLevel: string }
  // Optional per-locale override for cvStructure.educationHeight, mirroring
  // RoadmapText's plotPosition/goalsPosition escape hatch: the education
  // block's institution name and degree line run measurably longer in
  // Russian, so the shared (English-tuned) height can be overridden here
  // without touching the locale-invariant default in structure.tsx.
  educationHeight?: number
  skills: Record<SkillId, { name: string; description: string }>
  experience: Record<JobId, {
    jobName: string
    companyName: string
    description: ReactNode
  }>
}

export type ServiceId = 'mentoring' | 'qa' | 'ai' | 'business' | 'claudeCode' | 'mockInterview' | 'frontendMentoring' | 'backendMentoring' | 'web3' | 'solana' | 'seo' | 'localLlm' | 'geo'

export interface ServiceSection {
  title: string
  items: string[]
  // Ends the section with a link to the shared "how the sessions work" block on /services.
  formatLink?: true
}

export interface ServicePageText {
  // Short name of the service, used in Service JSON-LD.
  name: string
  // One or two sentences for the card on /services.
  summary: string
  h1: string
  lead: string
  sections: ServiceSection[]
  faq: { q: string; a: string }[]
  ctaTitle: string
  ctaText: string
}

export type ArticleId =
  | 'claudeCodeBeginners'
  | 'mockInterviewGuide'
  | 'claudeCodeVsCodex'
  | 'cursorGrokBuild'
  | 'claudeCodeWindowsErrors'
  | 'claudeCodePricing'
  | 'claudeCodeRussia'
  | 'frontendInterviewQuestions'
  | 'manualToAutomationQa'
  | 'firstSmartContract'

// One block of article body. Strings may wrap inline code in backticks and contain [text](url) links.
export type ArticleBlock =
  | { p: string }
  | { list: string[] }
  | { steps: string[] }
  | { code: string }
  | { table: { head: string[]; rows: string[][] } }

export interface ArticleText {
  // <title> and meta description.
  title: string
  description: string
  h1: string
  // Direct answer to the query in two or three sentences; also the Article JSON-LD description.
  lead: string
  sections: { title: string; blocks: ArticleBlock[] }[]
  faq: { q: string; a: string }[]
  ctaTitle: string
  ctaText: string
}

export interface Dictionary {
  ui: UiText
  main: MainText
  roadmap: Record<RoadmapId, RoadmapText>
  cv: CvText
  services: Record<ServiceId, ServicePageText>
  // An article may exist in one locale only; a missing entry means no page in that locale.
  articles: Partial<Record<ArticleId, ArticleText>>
}
