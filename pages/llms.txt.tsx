import type { GetServerSideProps } from 'next'
import { PRICE, SAME_AS, baseUrlFromRequest, localePath } from '../src/seo'
import { PROFI_RATING } from '../src/reviews'
import { SERVICE_PATHS } from '../src/serviceTree'
import { ARTICLE_IDS, articleLocales, articlePath } from '../src/articles'
import { dictionaries } from '../src/i18n'
import type { Locale, ServiceId } from '../src/i18n/types'

// Keep in sync with i18n in next.config.js.
const defaultLocale = 'en'

// llms.txt (https://llmstxt.org): a plain-text summary of the site for AI assistants.
export default function LlmsTxt() {
    return null
}

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
    const base = baseUrlFromRequest(req)
    const url = (path: string, locale: Locale) => `${base}${localePath(path, locale, defaultLocale)}`
    const serviceIds = Object.keys(SERVICE_PATHS) as ServiceId[]
    const services = (locale: Locale) => serviceIds
        .map(id => `- [${dictionaries[locale].services[id].name}](${url(SERVICE_PATHS[id], locale)}): ${dictionaries[locale].services[id].summary}`)
        .join('\n')
    const articles = ARTICLE_IDS
        .flatMap(id => articleLocales(id).map(locale => `- [${dictionaries[locale].articles[id]!.h1}](${url(articlePath(id), locale)})`))
        .join('\n')

    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.write(`# Sergey Suntsev (Сергей Сунцев)

> Senior full-stack developer and 1:1 mentor since 2020: Claude Code & vibe coding, frontend (React/TypeScript), mock interviews, QA automation (Playwright). Lessons in English ($${PRICE.en.amount}/hour) and Russian (${PRICE.ru.amount.toLocaleString('ru').replace(/\s/g, ' ')} ₽/hour), paid after each session, no prepayment. Rated ${PROFI_RATING.value.toFixed(1)} from ${PROFI_RATING.count} student reviews on Profi.ru.

## Services (English)

${services('en')}

## Услуги (русский)

${services('ru')}

## Articles

${articles}

## Profiles

${SAME_AS.map(link => `- ${link}`).join('\n')}
`)
    res.end()
    return { props: {} }
}
