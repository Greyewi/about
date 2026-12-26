import React from 'react'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Card, CardBar, CardBody } from '../../Pages/Service/styles'
import { useTranslation } from '../../i18n/useTranslation'
import type { ServiceId } from '../../i18n/types'
import { SERVICE_PATHS, serviceAccent } from '../../serviceTree'
import PixelIcon from '../PixelIcon'

interface Props {
    id: ServiceId
}

// Service card styled as a small terminal window: path bar with the service icon, then "$ name".
function ServiceCard({ id }: Props) {
    const { services, ui } = useTranslation()
    const accent = serviceAccent(id)
    const path = '~' + SERVICE_PATHS[id].replace(/^\/services/, '')
    return (
        <Card as={Link} href={SERVICE_PATHS[id]} style={{ '--accent': accent } as CSSProperties}>
            <CardBar aria-hidden="true">
                <i /><i /><i />
                <code>{path}</code>
                <PixelIcon id={id} size={12} color={accent} />
            </CardBar>
            <CardBody>
                <h3><b aria-hidden="true">$ </b>{services[id].name}</h3>
                <p>{services[id].summary}</p>
                <span><span aria-hidden="true">&gt; </span>{ui.service.more.toLowerCase()}<em aria-hidden="true">_</em></span>
            </CardBody>
        </Card>
    )
}

export default ServiceCard
