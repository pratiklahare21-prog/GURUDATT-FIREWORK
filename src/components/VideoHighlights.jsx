import { business } from '../config/business'

const eventVideos = business.videos.eventWork.map((src, index) => ({
  src,
  title: `Fireworks at an event ${index + 1}`,
}))

export default function VideoHighlights() {
  return (
    <section className="mt-20 border-t border-plum/15 pt-14 sm:mt-24 sm:pt-16" aria-labelledby="video-highlights-title">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-plum-soft sm:text-sm">This year and events</p>
        <h2 id="video-highlights-title" className="mt-3 font-display text-4xl font-bold leading-tight text-plum sm:text-5xl">
          See the celebrations
        </h2>
        <p className="mt-4 text-base leading-relaxed text-plum/80 sm:text-lg">
          A look at this year's crowd and fireworks at events.
        </p>
      </div>

      <div className="mx-auto max-w-4xl">
        <article className="overflow-hidden rounded-3xl bg-plum p-3 shadow-[0_20px_50px_-25px_rgba(23,23,29,0.7)] sm:p-5">
          <video
            className="aspect-video w-full rounded-2xl bg-night object-cover"
            src={business.videos.sellingCrowd}
            controls
            playsInline
            preload="none"
            aria-label="Video of this year's selling crowd"
          />
          <h3 className="px-2 pb-1 pt-4 font-display text-2xl font-bold text-gold">This year's selling crowd</h3>
        </article>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {eventVideos.map(({ src, title }) => (
          <article key={src} className="overflow-hidden rounded-3xl bg-plum p-3 shadow-[0_20px_50px_-25px_rgba(23,23,29,0.7)] sm:p-4">
            <video
              className="aspect-video w-full rounded-2xl bg-night object-cover"
              src={src}
              controls
              playsInline
              preload="none"
              aria-label={title}
            />
            <h3 className="px-2 pb-1 pt-4 font-display text-xl font-bold text-gold">{title}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}
