import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { business } from '../config/business'
import { activeContacts, whatsappLink } from '../lib/links'
import { WhatsAppIcon } from './Icons'
import { useLanguage } from '../config/LanguageContext'

const links = [
  { href: '#home', key: 'home' },
  { href: '#about', key: 'aboutNav' },
  { href: '#festival', key: 'celebrateNav' },
  { href: '#safety', key: 'safetyNav' },
  { href: '#contact', key: 'contactNav' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { language, options, setLanguage, t } = useLanguage()
  const primary = activeContacts()[0]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-night/85 backdrop-blur-md border-b border-gold/15' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Main">
        <a href="#home" className="flex items-center gap-3" aria-label={`${business.name} home`}>
          <img src={business.logo} alt="" width="40" height="40" className="h-10 w-10 rounded-full ring-1 ring-gold/50" />
          <span className="font-display text-xl font-bold tracking-wide text-mist">
            {business.brandFirst}
            <span className="text-coral">{business.brandSecond}</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative py-2 text-sm font-medium tracking-wide text-mist/85 transition-colors hover:text-gold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100">
                {t(l.key)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="language-select">{t('language')}</label>
          <select
            id="language-select"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            className="min-h-12 rounded-full border border-gold/25 bg-night/80 px-3 text-sm text-mist focus-visible:outline"
          >
            {options.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
          </select>
          {primary && (
            <a href={whatsappLink(primary)} target="_blank" rel="noopener noreferrer" className="btn btn-gold hidden md:inline-flex !min-h-10 !py-2 !px-4 text-sm">
              <WhatsAppIcon size={16} /> WhatsApp
            </a>
          )}
          <button
            type="button"
            className="md:hidden grid h-12 w-12 place-items-center rounded-full text-gold"
            aria-label={open ? t('closeMenu') : t('openMenu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden bg-night/95 transition-[max-height,opacity] duration-400 ease-out ${open ? 'max-h-[28rem] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <ul className="px-4 pb-6 pt-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center border-b border-gold/10 font-display text-2xl font-bold text-mist active:text-gold"
              >
                {t(l.key)}
              </a>
            </li>
          ))}
          {primary && (
            <li className="pt-5">
              <a href={whatsappLink(primary)} tabIndex={open ? 0 : -1} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full">
                <WhatsAppIcon size={18} /> {t('whatsAppChat')}
              </a>
            </li>
          )}
        </ul>
      </div>
    </header>
  )
}
