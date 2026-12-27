// Writes .lastmod.json: for every public route and locale, the date of the last git commit
// that touched the files holding that page's copy. The sitemap reads it for <lastmod>.
// Runs before `next build` (npm "prebuild"). Without git history it writes {} and the
// sitemap simply omits <lastmod> for those pages.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const routes = readFileSync('src/seo.ts', 'utf8').match(/PUBLIC_ROUTES = \[([^\]]+)\]/)[1].match(/'[^']+'/g).map(r => r.slice(1, -1))

// Files whose change means the page changed, per locale.
const sources = (route, locale) => {
    if (route === '/') return [`src/i18n/${locale}/main.tsx`, 'src/Pages/Main']
    if (route === '/cv') return [`src/i18n/${locale}/cv.tsx`, 'src/Components/CV']
    if (route === '/history') return [`src/i18n/${locale}/roadmap.tsx`, 'src/Pages/History']
    if (route === '/services') return [`src/i18n/${locale}/ui.ts`, `src/i18n/${locale}/services.ts`, 'src/Pages/Services']
    return [`src/i18n/${locale}/services.ts`]
}

const lastCommitDate = paths => {
    try {
        return execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    } catch {
        return ''
    }
}

const result = {}
for (const route of routes) {
    for (const locale of ['en', 'ru']) {
        const date = lastCommitDate(sources(route, locale))
        if (/^\d{4}-\d{2}-\d{2}$/.test(date)) (result[route] ??= {})[locale] = date
    }
}
writeFileSync('.lastmod.json', JSON.stringify(result, null, 2) + '\n')
console.log(`lastmod: ${Object.keys(result).length}/${routes.length} routes dated`)
