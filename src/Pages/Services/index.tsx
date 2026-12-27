import React from 'react'
import { tightColons } from '../Service/tightColons'
import { Wrapper } from '../../styles'
import { Article, Title, Lead, SectionTitle, List, Cards, Anchor } from '../Service/styles'
import { useTranslation } from '../../i18n/useTranslation'
import type { ServiceId } from '../../i18n/types'
import Contact from '../../Components/Contact'
import PriceBlock from '../Service/PriceBlock'
import ServiceCard from '../../Components/ServiceCard'

// Services grouped by audience: people learning or growing in tech, and businesses.
const GROUPS: { title: 'groupPeople' | 'groupBusiness'; ids: ServiceId[] }[] = [
    { title: 'groupPeople', ids: ['mentoring', 'qa', 'ai', 'web3'] },
    { title: 'groupBusiness', ids: ['business', 'seo'] },
]

function Services() {
    const { ui } = useTranslation()
    return (
        <Wrapper>
            <Article>
                <Title>{tightColons(ui.service.hubTitle)}</Title>
                <Lead>{ui.service.hubLead}</Lead>
                {GROUPS.map(group => (
                    <React.Fragment key={group.title}>
                        <SectionTitle>{ui.service[group.title]}</SectionTitle>
                        <Cards>
                            {group.ids.map(id => <ServiceCard key={id} id={id} />)}
                        </Cards>
                    </React.Fragment>
                ))}
                <Anchor id="format">
                    <SectionTitle>{ui.service.hubHowTitle}</SectionTitle>
                    <List>
                        {ui.service.hubHow.map(item => <li key={item}>{item}</li>)}
                    </List>
                </Anchor>
                <PriceBlock />
                <Contact />
            </Article>
        </Wrapper>
    )
}

export default Services
