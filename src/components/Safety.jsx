import { Users, Ruler, Droplets, Shirt, Ban, Eye, Wind, Scale, Phone, ShieldCheck } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const tips = [
  { icon: Users, title: 'Adults in charge', text: 'Only responsible adults should light fireworks. Children should watch from a safe distance.' },
  { icon: Ruler, title: 'Keep your distance', text: 'Light one at a time, at arm’s length, then step back quickly and stay well away.' },
  { icon: Wind, title: 'Open, clear spaces', text: 'Use open ground away from buildings, vehicles, dry grass and crowds. Avoid windy conditions.' },
  { icon: Droplets, title: 'Water close by', text: 'Keep a bucket of water or a hose ready. Soak used fireworks before throwing them away.' },
  { icon: Ban, title: 'Never relight a dud', text: 'If one does not go off, do not go back to it. Wait, then soak it in water.' },
  { icon: Shirt, title: 'Dress sensibly', text: 'Wear snug cotton clothes. Avoid loose, flowing or synthetic fabrics near flames.' },
  { icon: Eye, title: 'Protect eyes & ears', text: 'Never lean over a firework. Keep pets indoors and away from loud noise.' },
  { icon: ShieldCheck, title: 'Store carefully', text: 'Keep fireworks dry, cool and away from heat, flames and children until use.' },
]

export default function Safety() {
  return (
    <section id="safety" className="relative bg-plum py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,162,75,0.1),transparent_60%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Safety First"
          title="Celebrate brightly. Celebrate safely."
          intro="A great celebration ends with everyone safe and smiling. Please keep these simple rules in mind."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tips.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 4) * 90} className="rounded-2xl border border-gold/20 bg-night/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-night/60">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold/12 text-gold ring-1 ring-gold/30">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-mist">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mist/70">{text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal className="rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/15 to-transparent p-6 sm:p-8">
            <div className="flex items-center gap-3 text-gold">
              <Scale size={26} aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold">Know &amp; follow the law</h3>
            </div>
            {/* BUSINESS OWNER: verify the local-law, permitted-day/time/place, restrictions,
                and location statements below against current local rules and licence requirements before publishing. */}
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-mist/80 sm:text-base">
              <li>Follow all local laws and orders from your city or district administration.</li>
              <li>Use fireworks only on permitted days, at permitted times and in permitted places.</li>
              <li>Respect any restrictions on the type of fireworks and noise limits in your area.</li>
              <li>Never use fireworks near hospitals, schools, petrol pumps or places of worship.</li>
            </ul>
          </Reveal>

          <Reveal delay={120} className="rounded-2xl border border-coral/40 bg-gradient-to-br from-coral/15 to-transparent p-6 sm:p-8">
            <div className="flex items-center gap-3 text-coral">
              <Phone size={26} aria-hidden="true" />
              <h3 className="font-display text-2xl font-bold">If something goes wrong</h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-mist/80 sm:text-base">
              <li>For a burn, cool it under clean running water for several minutes. Do not apply ointments or burst blisters.</li>
              <li>For serious injuries or any fire, call emergency services straight away.</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="tel:112" className="btn btn-ghost !min-h-11 !py-2 text-sm">Emergency 112</a>
              <a href="tel:101" className="btn btn-ghost !min-h-11 !py-2 text-sm">Fire 101</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
