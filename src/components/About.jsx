import { Sparkles, ShieldCheck, MessageCircleHeart } from 'lucide-react'
import { business } from '../config/business'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { useLanguage } from '../config/LanguageContext'
import InlineVideo from './InlineVideo'

const pillars = [
  { icon: Sparkles, title: 'pillar1Title', text: 'pillar1Text' },
  { icon: ShieldCheck, title: 'pillar2Title', text: 'pillar2Text' },
  { icon: MessageCircleHeart, title: 'pillar3Title', text: 'pillar3Text' },
]

export default function About() {
  const team = (business.team || []).filter((person) => person.name?.trim())
  const location = business.town || business.city
  const { t } = useLanguage()

  return (
    <section id="about" className="relative bg-night py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Picture panel */}
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-3 rounded-[2rem] border border-gold/25" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-3xl shadow-[0_30px_80px_-20px_rgba(201,162,75,0.28)]">
            {business.photos?.about?.src && business.photos.about.alt && business.photos.about.width > 0 && business.photos.about.height > 0 ? (
              <img
                src={business.photos.about.src}
                alt={business.photos.about.alt || ''}
                width={business.photos.about.width}
                height={business.photos.about.height}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="grid h-full grid-cols-2 gap-1.5 bg-night p-1.5">
                {business.videos.eventWork.slice(0, 4).map((src, index) => (
                  <InlineVideo
                    key={src}
                    src={src}
                    title={`${t('eventVideo')} ${index + 1}`}
                    className="h-full min-h-0 w-full rounded-xl bg-night object-cover"
                  />
                ))}
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night/70 to-transparent" />
          </div>
          <img
            src={business.logo}
            alt=""
            width="96"
            height="96"
            loading="lazy"
            className="anim-drift absolute -bottom-6 -right-2 h-24 w-24 rounded-full ring-2 ring-gold/70 shadow-xl sm:-right-6 sm:h-28 sm:w-28"
          />
        </Reveal>

        {/* Text */}
        <div>
          <SectionHeading center={false} eyebrow={t('aboutEyebrow')} title={t('aboutTitle')} />
          <Reveal delay={100}>
            <p className="text-base leading-relaxed text-mist/80 sm:text-lg">
              {t('aboutFirst')} {business.name}{location ? `, ${location}` : ''}. {t('aboutSecond')}
            </p>
            <p className="mt-4 text-base leading-relaxed text-mist/80 sm:text-lg">
              {t('aboutQuestion')}
            </p>
          </Reveal>

          {team.length > 0 && (
            <section className="mt-8" aria-labelledby="team-title">
              <h3 id="team-title" className="font-display text-2xl font-bold text-mist">{t('teamTitle')}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {team.map((person) => (
                  <li key={person.name} className="flex items-center gap-4 rounded-2xl border border-gold/15 bg-plum/40 p-4">
                    {person.photo ? (
                      <img
                        src={person.photo}
                        alt={person.photoAlt || `Photo of ${person.name}`}
                        width="64"
                        height="64"
                        loading="lazy"
                        className="h-16 w-16 shrink-0 rounded-full object-cover ring-1 ring-gold/40"
                      />
                    ) : (
                      <span aria-hidden="true" className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gold/12 font-display text-xl font-bold text-gold ring-1 ring-gold/30">
                        {person.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('')}
                      </span>
                    )}
                    <div>
                      <p className="font-semibold text-mist">{person.name}</p>
                      {person.role?.trim() && <p className="text-sm text-mist/80">{person.role}</p>}
                      {person.note && <p className="mt-1 text-sm leading-relaxed text-mist/80">{person.note}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <ul className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={150 + i * 100} className="rounded-2xl border border-gold/15 bg-plum/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:bg-plum/70">
                <Icon className="text-gold" size={26} aria-hidden="true" />
                <h3 className="mt-3 font-display text-xl font-bold text-mist">{t(title)}</h3>
                <p className="mt-1 text-sm leading-relaxed text-mist/65">{t(text)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
