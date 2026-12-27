// Writes .lastmod.json: for every public route and locale, the date of the last git commit
// that touched the files holding that page's copy. The sitemap reads it for <lastmod>.
// Runs before `next build` (npm "prebuild").
//
// Only copy counts, not styles or page templates: a date that moves without a visible change
// teaches search engines to ignore it. Known limits: all services of one locale share one file,
// so they get one date; copy shared by many pages (price, FAQ about payment) moves no date.
//
// This must never break the build: on any problem (no git, no history, routes not found)
// it writes what it has, and the sitemap omits <lastmod> for the rest.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const LOCALES = ['en', 'ru']

const sources = (route, locale) => {
    if (route === '/') return [`src/i18n/${locale}/main.tsx`]
    if (route === '/cv') return [`src/i18n/${locale}/cv.tsx`]
    if (route === '/history') return [`src/i18n/${locale}/roadmap.tsx`]
    // The catalog shows the intro from ui.ts and card texts from services.ts.
    if (route === '/services') return [`src/i18n/${locale}/ui.ts`, `src/i18n/${locale}/services.ts`]
    return [`src/i18n/${locale}/services.ts`]
}

const lastCommitDate = paths => {
    const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null
}

const result = {}
let routes = []
try {
    const list = readFileSync('src/seo.ts', 'utf8').match(/PUBLIC_ROUTES = \[([^\]]+)\]/)
    if (!list) throw new Error('PUBLIC_ROUTES not found in src/seo.ts')
    routes = list[1].match(/'[^']+'/g).map(r => r.slice(1, -1))
    for (const route of routes) {
        for (const locale of LOCALES) {
            const date = lastCommitDate(sources(route, locale))
            if (date) (result[route] ??= {})[locale] = date
        }
    }
} catch (error) {
    console.warn(`lastmod: skipped (${error.message.split('\n')[0]})`)
}
writeFileSync('.lastmod.json', JSON.stringify(result, null, 2) + '\n')
console.log(`lastmod: ${Object.keys(result).length}/${routes.length} routes dated`)
