import React from 'react'
import { Wrapper } from '../../styles'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Legend, Headline, About, Prompt, InlinePrompt, Waiting, Description, Cursor, Links } from './styles'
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
    const latest = articlesIn((locale ?? 'en') as Locale).slice(0, 4)
    const intro = introIndex === undefined ? undefined : main.intro[introIndex]
    const { text: legend, phase } = usePrintText(70, main.greeting, intro)
    return (
        <Wrapper>
            <Legend>
              {legend}<Cursor $phase={phase} />
            </Legend>
            <Description>
                <Prompt aria-hidden="true">$ whoami</Prompt>
                <Headline>{main.headline}</Headline>
                <Prompt aria-hidden="true">$ cat about.txt</Prompt>
                <About>{main.about}</About>
                <About>{main.description}</About>
            </Description>
            <Links>
                <div>
                    <h2><InlinePrompt aria-hidden="true">$ ls </InlinePrompt><Link href="/services">{ui.nav.services.toLowerCase()}/</Link></h2>
                    <ul>
                        {SERVICES.map(id => (
                            <li key={id}><Link href={SERVICE_PATHS[id]}>{services[id].name}</Link></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2><InlinePrompt aria-hidden="true">$ ls </InlinePrompt>{ui.articlesLabel.toLowerCase()}/</h2>
                    <ul>
                        {latest.map(id => (
                            <li key={id}><Link href={articlePath(id)}>{articles[id]?.h1}</Link></li>
                        ))}
                    </ul>
                </div>
            </Links>
            <Waiting aria-hidden="true" $visible={phase === 'done'}>$<i /></Waiting>
            <Contact floating />
        </Wrapper>
    )
}

export default Main
