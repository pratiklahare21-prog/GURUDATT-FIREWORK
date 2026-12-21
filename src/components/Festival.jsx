import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { DiyaScene, HeartScene, LanternScene, SparklerScene } from './Illustrations'
import VideoHighlights from './VideoHighlights'

const moments = [
  { Scene: DiyaScene, title: 'Festival Nights', text: 'Rows of glowing diyas, the sound of laughter, and a sky that lights up with the whole neighbourhood looking up.' },
  { Scene: HeartScene, title: 'Weddings & Joy', text: 'A grand celebration deserves a grand moment, shared with the people who matter most.' },
  { Scene: LanternScene, title: 'Family Evenings', text: 'Lanterns, sweets and stories. The simplest gatherings often become the brightest memories.' },
  { Scene: SparklerScene, title: 'Little Sparkles', text: 'The glow of a sparkler in the hands of a grown-up holding it with care. That is where festive magic starts.' },
]

export default function Festival() {
  return (
    <section id="festival" className="relative overflow-hidden bg-mist py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-coral/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="The Festival Experience"
          title="Moments worth lighting up"
          intro="Celebrations are about people, light and memories. Here is the feeling we love to be part of."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {moments.map(({ Scene, title, text }, i) => (
            <Reveal key={title} delay={i * 100} className="group overflow-hidden rounded-3xl bg-plum shadow-[0_20px_50px_-25px_rgba(23,23,29,0.7)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(23,23,29,0.85)]">
              <div className="aspect-[6/5] overflow-hidden">
                <div className="h-full w-full transition-transform duration-700 group-hover:scale-105">
                  <Scene />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-gold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist/75">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <VideoHighlights />
      </div>
    </section>
  )
}
