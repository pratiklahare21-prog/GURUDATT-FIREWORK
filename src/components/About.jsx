import { Sparkles, ShieldCheck, MessageCircleHeart } from 'lucide-react'
import { business } from '../config/business'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { GrandFinale } from './Illustrations'

const pillars = [
  { icon: Sparkles, title: 'Made for celebrations', text: 'Festivals, weddings, family nights. The moments you remember.' },
  { icon: ShieldCheck, title: 'Safety, always', text: 'A good night ends with everyone safe and smiling.' },
  { icon: MessageCircleHeart, title: 'Just a message away', text: 'Say hello on WhatsApp and talk to us directly.' },
]

export default function About() {
  return (
    <section id="about" className="relative bg-night py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Picture panel */}
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-3 rounded-[2rem] border border-gold/25" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-3xl shadow-[0_30px_80px_-20px_rgba(201,162,75,0.28)]">
            <GrandFinale />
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
          <SectionHeading center={false} eyebrow="About Us" title={<>Where every celebration <span className="text-gold-gradient">begins to glow</span></>} />
          <Reveal delay={100}>
            <p className="text-base leading-relaxed text-mist/80 sm:text-lg">
              We’re {business.name}. Our favourite part of any festival is the moment everyone stops, looks up, and smiles together.
              That feeling is what we love to be part of.
            </p>
            <p className="mt-4 text-base leading-relaxed text-mist/80 sm:text-lg">
              Not sure where to start? Just message us on WhatsApp. We’re happy to talk it through, and we’ll always put safety first.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {pillars.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={150 + i * 100} className="rounded-2xl border border-gold/15 bg-plum/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:bg-plum/70">
                <Icon className="text-gold" size={26} aria-hidden="true" />
                <h3 className="mt-3 font-display text-xl font-bold text-mist">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-mist/65">{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
