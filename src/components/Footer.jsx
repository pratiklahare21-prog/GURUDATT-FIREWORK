import { MapPin } from 'lucide-react'
import { business } from '../config/business'
import { activeContacts, whatsappLink, displayPhone } from '../lib/links'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import { useLanguage } from '../config/LanguageContext'

export default function Footer() {
  const contacts = activeContacts()
  const { t } = useLanguage()
  return (
    <footer className="border-t border-gold/20 bg-[#050507] pb-8 pt-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-3">
        <div className="flex items-center gap-4">
          <img src={business.logo} alt={`${business.name} logo`} width="64" height="64" loading="lazy" className="h-16 w-16 rounded-full ring-1 ring-gold/50" />
          <div>
            <p className="font-display text-2xl font-bold tracking-wide text-mist">
              {business.brandFirst}<span className="text-coral">{business.brandSecond}</span>
            </p>
            <p className="text-xs tracking-[0.4em] text-gold">{business.descriptor}</p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{t('contactLabel')}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {contacts.map((c) => (
              <li key={c.name}>
                <a href={whatsappLink(c)} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2.5 text-mist/80 transition-colors hover:text-gold">
                  <WhatsAppIcon size={18} className="shrink-0 text-[#25D366]" />
                  <span>{c.name} <span className="text-mist/50">· {displayPhone(c)}</span></span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">{t('followFind')}</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2.5 break-all text-mist/80 transition-colors hover:text-gold">
                <InstagramIcon size={18} className="shrink-0 text-coral" /> @{business.instagram.handle}
              </a>
            </li>
            <li>
              <a href={business.map.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2.5 text-mist/80 transition-colors hover:text-gold">
                <MapPin size={18} className="shrink-0 text-gold" /> {t('mapSubtitle')}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-gold/10 px-5 pt-6 text-center text-xs text-mist/50 sm:px-8">
        <p>© {business.copyrightYear} {business.name}. All rights reserved.</p>
        <p className="mt-1">{t('footerLine')}</p>
      </div>
    </footer>
  )
}
