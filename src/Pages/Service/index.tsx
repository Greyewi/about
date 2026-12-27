import React from 'react'
import { tightColons } from './tightColons'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Wrapper } from '../../styles'
import { Article, BackLink, Title, Lead, SectionTitle, List, MoreLink, Question, Answer, Cta, CardList, Reviews, Quote } from './styles'
import { useTranslation } from '../../i18n/useTranslation'
import type { Locale, ServiceId } from '../../i18n/types'
import Contact from '../../Components/Contact'
import PriceBlock from './PriceBlock'
import ServiceCard from '../../Components/ServiceCard'
import { SITE_URL, PROFI_URL, PRICE, jsonLd, localePath } from '../../seo'
import { PROFI_RATING, REVIEWS_BY_SERVICE, reviewMonth } from '../../reviews'
import { SERVICE_PATHS, SERVICE_PARENT, childrenOf } from '../../serviceTree'
import { articlePath, articlesFor } from '../../articles'
import { TextLinks } from '../Article/styles'

interface Props {
    id: ServiceId
}

function Service({ id }: Props) {
    const { services, articles, ui } = useTranslation()
    const { locale, defaultLocale } = useRouter()
    const page = services[id]
    const parent = SERVICE_PARENT[id]
    const subpages = childrenOf(id)
    const related = articlesFor(id, (locale ?? 'en') as Locale)
    const price = locale === 'ru' ? PRICE.ru : PRICE.en
    // Business-facing sections are billed hourly on the client's schedule.
    const isBusiness = [id, parent].some(s => s === 'business' || s === 'seo')
    const faq = [...page.faq, isBusiness ? ui.service.businessPaymentFaq : ui.service.paymentFaq]
    // Quotes are in Russian, so they are shown on RU pages only.
    const quotes = locale === 'ru' ? REVIEWS_BY_SERVICE[id] ?? [] : []

    const absoluteUrl = (path: string) => SITE_URL ? `${SITE_URL}${localePath(path, locale ?? 'en', defaultLocale ?? 'en')}` : undefined
    const pageUrl = absoluteUrl(SERVICE_PATHS[id])
    const crumbs = [
        { name: ui.service.hubTitle, path: '/services' },
        ...(parent ? [{ name: services[parent].name, path: SERVICE_PATHS[parent] }] : []),
        { name: page.name, path: SERVICE_PATHS[id] },
    ]
    const structuredData = [
        {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: page.name,
            description: page.lead,
            serviceType: page.name,
            areaServed: 'Worldwide',
            availableLanguage: locale === 'ru' ? ['ru', 'en'] : ['en'],
            ...(pageUrl && { url: pageUrl }),
            provider: { '@type': 'Person', name: ui.personName },
            offers: {
                '@type': 'Offer',
                priceSpecification: {
                    '@type': 'UnitPriceSpecification',
                    price: price.amount,
                    priceCurrency: price.currency,
                    unitCode: 'HUR',
                },
            },
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faq.map(({ q, a }) => ({
                '@type': 'Question',
                name: q,
                acceptedAnswer: { '@type': 'Answer', text: a },
            })),
        },
        // Breadcrumbs need absolute URLs, so they are only emitted when SITE_URL is set.
        ...(SITE_URL ? [{
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map((crumb, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: crumb.name,
                item: absoluteUrl(crumb.path),
            })),
        }] : []),
    ]

    return (
        <Wrapper>
            <Head>
                <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
            </Head>
            <Article>
                {parent
                    ? <BackLink as={Link} href={SERVICE_PATHS[parent]}>← {services[parent].name}</BackLink>
                    : <BackLink as={Link} href="/services">← {ui.service.back}</BackLink>}
                <Title>{tightColons(page.h1)}</Title>
                <Lead>{page.lead}</Lead>
                <Reviews>{(isBusiness ? ui.service.businessRating : ui.service.rating)(PROFI_RATING.value, PROFI_RATING.count)} Profi.ru.</Reviews>
                {page.sections.map(section => (
                    <section key={section.title}>
                        <SectionTitle>{section.title}</SectionTitle>
                        <List>
                            {section.items.map(item => <li key={item}>{item}</li>)}
                        </List>
                        {section.formatLink && <MoreLink as={Link} href="/services#format">{ui.service.formatLink}</MoreLink>}
                    </section>
                ))}
                {quotes.length > 0 && (
                    <section>
                        <SectionTitle>{ui.service.reviewsTitle}</SectionTitle>
                        {quotes.map(review => (
                            <Quote key={review.author + review.date}>
                                <p>{review.text}</p>
                                <footer>{`— ${review.author}, ${review.topic}, ${reviewMonth(review.date)}`}</footer>
                            </Quote>
                        ))}
                    </section>
                )}
                {subpages.length > 0 && (
                    <section>
                        <SectionTitle>{ui.service.subpagesTitle}</SectionTitle>
                        <CardList>
                            {subpages.map(child => <ServiceCard key={child} id={child} />)}
                        </CardList>
                    </section>
                )}
                <section>
                    <SectionTitle>{ui.service.faqTitle}</SectionTitle>
                    {faq.map(({ q, a }) => (
                        <div key={q}>
                            <Question>{q}</Question>
                            <Answer>{a}</Answer>
                        </div>
                    ))}
                </section>
                {related.length > 0 && (
                    <section>
                        <SectionTitle>{ui.service.articlesTitle}</SectionTitle>
                        <TextLinks>
                            {related.map(article => (
                                <li key={article}><Link href={articlePath(article)}>{articles[article]?.h1}</Link></li>
                            ))}
                        </TextLinks>
                    </section>
                )}
                <PriceBlock business={isBusiness} />
                <Cta>
                    <SectionTitle>{page.ctaTitle}</SectionTitle>
                    <div>{page.ctaText}</div>
                    <Contact />
                </Cta>
            </Article>
        </Wrapper>
    )
}

export default Service
