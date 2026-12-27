import React from 'react'
import { Wrapper } from '../../styles'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Legend, Headline, Description, Cursor, Links } from './styles'
import usePrintText from '../../Hooks/usePrintText'
import { useTranslation } from '../../i18n/useTranslation'
import Contact from '../../Components/Contact'
import type { Locale, ServiceId } from '../../i18n/types'
import { SERVICE_PATHS } from '../../serviceTree'
import { articlePath, articlesIn } from '../../articles'

// Top-level sections, in the order of the services catalog.
const SERVICES: ServiceId[] = ['mentoring', 'qa', 'ai', 'web3', 'business', 'seo']

interface Props {
    introIndex?: number
}

function Main({ introIndex }: Props) {
    const { main, ui, services, articles } = useTranslation()
    const { locale } = useRouter()
    const latest = articlesIn((locale ?? 'en') as Locale).slice(0, 3)
    const intro = introIndex === undefined ? undefined : main.intro[introIndex]
    const { text: legend, phase } = usePrintText(70, main.greeting, intro)
    return (
        <Wrapper>
            <Legend>
              {legend}<Cursor $phase={phase} />
            </Legend>
            <Description>
                <Headline>{main.headline}</Headline>
                {main.description}
            </Description>
            <Links>
                <div>
                    <h2><Link href="/services">{ui.nav.services}</Link></h2>
                    <ul>
                        {SERVICES.map(id => (
                            <li key={id}><Link href={SERVICE_PATHS[id]}>{services[id].name}</Link></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2>{ui.articlesLabel}</h2>
                    <ul>
                        {latest.map(id => (
                            <li key={id}><Link href={articlePath(id)}>{articles[id]?.h1}</Link></li>
                        ))}
                    </ul>
                </div>
            </Links>
            <Contact floating />
        </Wrapper>
    )
}

export default Main
