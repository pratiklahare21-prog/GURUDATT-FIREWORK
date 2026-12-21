import { MapPin, ArrowUpRight } from 'lucide-react'
import { business } from '../config/business'
import { activeContacts, whatsappLink, displayPhone } from '../lib/links'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { WhatsAppIcon, InstagramIcon } from './Icons'

function Card({ href, icon, title, subtitle, cta, accent, delay, label }) {
  return (
    <Reveal delay={delay}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="group flex h-full min-h-44 flex-col justify-between rounded-3xl border border-gold/20 bg-plum/50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:bg-plum hover:shadow-[0_24px_60px_-24px_rgba(201,162,75,0.45)] sm:p-7"
      >
        <div className="flex items-start justify-between">
          <span className={`grid h-14 w-14 place-items-center rounded-2xl ${accent}`}>{icon}</span>
          <ArrowUpRight className="text-gold/60 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold" size={22} aria-hidden="true" />
        </div>
        <div className="mt-6">
          <h3 className="font-display text-2xl font-bold text-mist">{title}</h3>
          {subtitle && <p className="mt-0.5 break-all text-sm text-mist/65 sm:break-normal">{subtitle}</p>}
          <p className="mt-3 text-sm font-semibold tracking-wide text-gold">{cta}</p>
        </div>
      </a>
    </Reveal>
  )
}

export default function Contact() {
  const contacts = activeContacts()

  return (
    <section id="contact" className="relative bg-night py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Contact & Social" title="Let’s light up your celebration" intro="Tap a card below. WhatsApp chats, Instagram and Google Maps all open directly." />

        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map((c, i) => (
            <Card
              key={c.name}
              href={whatsappLink(c)}
              icon={<span className="font-display text-2xl font-bold text-gold">{c.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>}
              accent="bg-gold/12 ring-1 ring-gold/40"
              title={c.name}
              subtitle={[c.role, displayPhone(c)].filter(Boolean).join(' · ')}
              cta="Message on WhatsApp"
              label={`Chat with ${c.name} on WhatsApp`}
              delay={i * 90}
            />
          ))}
          <Card
            href={business.instagram.url}
            icon={<InstagramIcon size={28} className="text-coral" />}
            accent="bg-coral/12 ring-1 ring-coral/30"
            title="Instagram"
            subtitle={`@${business.instagram.handle}`}
            cta="Follow on Instagram"
            label="Open our Instagram profile"
            delay={contacts.length * 90}
          />
          <Card
            href={business.map.url}
            icon={<MapPin size={28} className="text-gold" />}
            accent="bg-gold/12 ring-1 ring-gold/30"
            title="Visit Us"
            subtitle="Open our location in Google Maps"
            cta="Get Directions"
            label="Open our location in Google Maps"
            delay={(contacts.length + 1) * 90}
          />
        </div>
      </div>
    </section>
  )
}
