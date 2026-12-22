import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { DiyaScene, HeartScene, LanternScene, SparklerScene } from './Illustrations'
import VideoHighlights from './VideoHighlights'
import PhotoGallery from './PhotoGallery'

const moments = [
  { Scene: DiyaScene, title: 'Festival nights', text: 'Light the diyas, gather everyone close and enjoy the evening together.' },
  { Scene: HeartScene, title: 'Weddings', text: 'Make room for a bright moment with the people you love.' },
  { Scene: LanternScene, title: 'Family evenings', text: 'Spend time together, share a few stories and enjoy the night.' },
  { Scene: SparklerScene, title: 'A little sparkle', text: 'Keep children at a safe distance and have an adult handle sparklers.' },
]

export default function Festival() {
  return (
    <section id="festival" className="relative overflow-hidden bg-mist py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-coral/15 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          light
          eyebrow="Celebrations"
          title="Make room for a celebration"
          intro="Every gathering is different. These are a few ways people spend the evening together."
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
        <PhotoGallery />
      </div>
    </section>
  )
}
