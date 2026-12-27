import React from 'react'
import { SectionTitle, List, PriceValue } from './styles'
import { useTranslation } from '../../i18n/useTranslation'

interface Props {
    // Business pages are paid on the client's schedule, not after each session.
    business?: boolean
}

// The rate and its terms, shown once per page right above the contact box.
function PriceBlock({ business }: Props) {
    const { ui } = useTranslation()
    const items = ui.service.priceItems.map((item, i) => business && i === 1 ? ui.service.businessPricePay : item)
    return (
        <section>
            <SectionTitle>{ui.service.priceTitle}</SectionTitle>
            <PriceValue>{ui.service.price}</PriceValue>
            <List>
                {items.map(item => <li key={item}>{item}</li>)}
            </List>
        </section>
    )
}

export default PriceBlock
