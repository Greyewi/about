import { useEffect } from 'react'
import { useRouter } from 'next/router'
import Script from 'next/script'
import { useConsent } from '../../consent'

// GA4 measurement ID from NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX), inlined at build time.
// The counter loads only in production builds, only with a valid-looking ID,
// and only after the visitor accepts cookies (see CookieConsent).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim()
const gaEnabled = process.env.NODE_ENV === 'production' && !!GA_ID && /^G-[A-Z0-9]+$/.test(GA_ID)

// Yandex Metrica counter number from NEXT_PUBLIC_YM_ID, same rules as GA.
const YM_RAW = process.env.NEXT_PUBLIC_YM_ID?.trim()
// null when the counter is off (not a production build, or no valid number).
const YM_ID = process.env.NODE_ENV === 'production' && YM_RAW && /^\d+$/.test(YM_RAW) ? Number(YM_RAW) : null

export const analyticsEnabled = gaEnabled || YM_ID !== null

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void
        ym?: (...args: unknown[]) => void
    }
}

// Sends an event to GA4 and the same-named goal to Metrica. Does nothing for a counter
// that is not loaded (development build, no ID, or cookies not accepted).
export function trackEvent(name: 'contact_open' | 'contact_click', params?: { method: 'whatsapp' | 'telegram' | 'email' }): void {
    if (typeof window === 'undefined') return
    if (typeof window.gtag === 'function') window.gtag('event', name, params)
    if (YM_ID !== null && typeof window.ym === 'function') window.ym(YM_ID, 'reachGoal', name, params)
}

// GA4 sends page views on client-side navigation itself ("Page changes based on browser
// history events" in Enhanced measurement, on by default). Metrica does not, so each
// completed route change is sent as a hit with the full page address.
export default function Analytics() {
    const consent = useConsent()
    const router = useRouter()
    const granted = consent === 'granted'

    useEffect(() => {
        if (YM_ID === null || !granted) return
        const onRoute = () => {
            if (typeof window.ym === 'function') window.ym(YM_ID, 'hit', window.location.href)
        }
        router.events.on('routeChangeComplete', onRoute)
        return () => router.events.off('routeChangeComplete', onRoute)
    }, [granted, router.events])

    if (!analyticsEnabled || !granted) return null
    return (
        <>
            {gaEnabled && (
                <>
                    <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
                    <Script id="ga4-init" strategy="afterInteractive">
                        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
                    </Script>
                </>
            )}
            {YM_ID !== null && (
                <>
                    <Script id="ym-init" strategy="afterInteractive">
                        {`window.ym = window.ym || function(){(window.ym.a = window.ym.a || []).push(arguments)};
window.ym.l = 1 * new Date();
ym(${YM_ID}, 'init', {clickmap: true, trackLinks: true, accurateTrackBounce: true});`}
                    </Script>
                    <Script src="https://mc.yandex.ru/metrika/tag.js" strategy="afterInteractive" />
                </>
            )}
        </>
    )
}
