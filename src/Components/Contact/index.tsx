import React, { useEffect, useState } from 'react'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import TelegramIcon from '@mui/icons-material/Telegram'
import CloseIcon from '@mui/icons-material/Close'
import EmailIcon from '@mui/icons-material/Email'
import { OpenButton, Overlay, Dialog, Title, CloseButton, Messenger, Note } from './styles'
import { useTranslation } from '../../i18n/useTranslation'
import { cvStructure } from '../../i18n/structure'
import { trackEvent } from '../Analytics'

interface Props {
    // Pinned to the bottom-right corner instead of sitting in the page flow.
    floating?: boolean
    // Hidden on phones, where the pinned button would cover the text.
    desktopOnly?: boolean
}

function Contact({ floating, desktopOnly }: Props) {
    const { ui } = useTranslation()
    const [open, setOpen] = useState(false)
    const { person } = cvStructure

    useEffect(() => {
        if (!open) return
        const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
    }, [open])

    return (
        <>
            <OpenButton type="button" $floating={floating} $desktopOnly={desktopOnly} onClick={() => { setOpen(true); trackEvent('contact_open') }}>
                {ui.contact.cta}
            </OpenButton>
            {open && (
                <Overlay onClick={() => setOpen(false)}>
                    <Dialog role="dialog" aria-modal="true" aria-labelledby="contact-title" onClick={e => e.stopPropagation()}>
                        <CloseButton type="button" aria-label={ui.contact.close} onClick={() => setOpen(false)}>
                            <CloseIcon />
                        </CloseButton>
                        <Title id="contact-title">{ui.contact.title}</Title>
                        <Messenger href={'https://wa.me/' + person.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('contact_click', { method: 'whatsapp' })}>
                            <WhatsAppIcon /> WhatsApp
                        </Messenger>
                        <Messenger href={`https://t.me/${person.tg}`} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('contact_click', { method: 'telegram' })}>
                            <TelegramIcon /> Telegram
                        </Messenger>
                        <Messenger href={`mailto:${person.email}`} onClick={() => trackEvent('contact_click', { method: 'email' })}>
                            <EmailIcon /> {person.email}
                        </Messenger>
                        <Note>{ui.contact.note}</Note>
                    </Dialog>
                </Overlay>
            )}
        </>
    )
}

export default Contact
