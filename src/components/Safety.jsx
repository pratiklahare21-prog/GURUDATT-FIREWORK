import { Users, Ruler, Droplets, Shirt, Ban, Eye, Wind, Scale, Phone, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { useLanguage } from '../config/LanguageContext'

const tips = [
  { icon: Users, title: 'tip1Title', text: 'tip1Text' }, { icon: Ruler, title: 'tip2Title', text: 'tip2Text' },
  { icon: Wind, title: 'tip3Title', text: 'tip3Text' }, { icon: Droplets, title: 'tip4Title', text: 'tip4Text' },
  { icon: Ban, title: 'tip5Title', text: 'tip5Text' }, { icon: Shirt, title: 'tip6Title', text: 'tip6Text' },
  { icon: Eye, title: 'tip7Title', text: 'tip7Text' }, { icon: ShieldCheck, title: 'tip8Title', text: 'tip8Text' },
]

export default function Safety() {
  const { t } = useLanguage()
  return (
    <section id="safety" className="relative bg-plum py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,162,75,0.1),transparent_60%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t('safetyEyebrow')}
          title={t('safetyTitle')}
          intro={t('safetyIntro')}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tips.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 4) * 90} className="rounded-2xl border border-gold/20 bg-night/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-night/60">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/12 text-gold ring-1 ring-gold/30">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-mist">{t(title)}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mist/70">{t(text)}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal className="rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/15 to-transparent p-6 sm:p-8">
            <div className="flex items-center gap-3 text-gold">
              <Scale size={26} aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold">{t('legalTitle')}</h3>
            </div>
            {/* BUSINESS OWNER: verify the local-law, permitted-day/time/place, restrictions,
                and location statements below against current local rules and licence requirements before publishing. */}
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-mist/80 sm:text-base">
              <li>{t('law1')}</li><li>{t('law2')}</li><li>{t('law3')}</li><li>{t('law4')}</li>
            </ul>
          </Reveal>

          <Reveal delay={120} className="rounded-2xl border border-coral/40 bg-gradient-to-br from-coral/15 to-transparent p-6 sm:p-8">
            <div className="flex items-center gap-3 text-coral">
              <Phone size={26} aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold">{t('emergencyTitle')}</h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-mist/80 sm:text-base">
              <li>{t('firstAid')}</li><li>{t('seriousInjury')}</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="tel:112" className="btn btn-ghost !min-h-11 !py-2 text-sm">{t('emergency112')}</a>
              <a href="tel:101" className="btn btn-ghost !min-h-11 !py-2 text-sm">{t('fire101')}</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
