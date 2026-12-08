// Submits every URL from the live sitemap.xml to IndexNow (Bing, Yandex and others).
// Usage, after a deploy: node scripts/indexnow.mjs https://greyewi.dev
// The key is the name of the single public/<32 hex>.txt file, served at <base>/<key>.txt.
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const base = process.argv[2]?.replace(/\/+$/, '')
if (!base) {
    console.error('Usage: node scripts/indexnow.mjs <site base url>')
    process.exit(1)
}

const publicDir = fileURLToPath(new URL('../public/', import.meta.url))
const keys = readdirSync(publicDir).filter(name => /^[0-9a-f]{32}\.txt$/.test(name))
if (keys.length !== 1) {
    console.error(`Expected exactly one public/<32 hex>.txt key file, found ${keys.length}`)
    process.exit(1)
}
const key = keys[0].replace(/\.txt$/, '')

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])

const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(base).host, key, keyLocation: `${base}/${key}.txt`, urlList }),
})
console.log(`IndexNow: ${response.status} ${response.statusText}, ${urlList.length} URLs`)
