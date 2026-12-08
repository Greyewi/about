# Getting Started with Create React App
 
This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `yarn test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `yarn build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `yarn eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

## Environment variables

- `NEXT_PUBLIC_SITE_URL` — the site's public base URL (e.g. `https://example.com`, no
  trailing slash). Optional. When set, `pages/_app.tsx` emits absolute
  `<link rel="canonical">` and `<link rel="alternate" hrefLang="…">` tags. When unset, the
  canonical tag is still emitted as a relative URL (which is sufficient to mark `/en/*` as
  a duplicate of the unprefixed English pages) but hreflang tags are omitted, since search
  engines require fully-qualified URLs there. Also used for absolute URLs in `/sitemap.xml`,
  `/robots.txt`, Open Graph tags and JSON-LD (sitemap and robots fall back to the request
  host when unset). Production value (`https://greyewi.dev`) lives in `.env.production`,
  which `next build` reads; the value is inlined at build time, so changing it needs a rebuild.
- `NEXT_PUBLIC_GA_ID` — Google Analytics 4 measurement ID (`G-XXXXXXXXXX`), set in
  `.env.production`. The GA4 tag (`src/Components/Analytics`) loads only in production builds
  and only when this is a valid ID; empty means no counter. Also inlined at build time.

## Search engines and AI assistants

- `/llms.txt` (`pages/llms.txt.tsx`) — plain-text summary of services, prices, articles and
  profiles for AI assistants, built from the i18n dictionaries.
- IndexNow — after each deploy run `node scripts/indexnow.mjs https://greyewi.dev`. It sends
  every URL from the live `/sitemap.xml` to IndexNow (Bing, Yandex). The key is the single
  `public/<32 hex>.txt` file; keep exactly one.
- Bing Webmaster Tools — add the site by importing it from Google Search Console.
- Price (`PRICE` in `src/seo.ts`) and Profi.ru rating (`PROFI_RATING` in `src/reviews.ts`)
  are set by hand; update them when they change.
