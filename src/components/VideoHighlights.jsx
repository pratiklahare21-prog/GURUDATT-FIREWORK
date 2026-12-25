import { business } from '../config/business'
import { useRef } from 'react'
import { useLanguage } from '../config/LanguageContext'

const eventVideos = business.videos.eventWork.map((src, index) => ({
  src,
  title: `Fireworks at an event ${index + 1}`,
}))

export default function VideoHighlights() {
  const { t } = useLanguage()
  const videos = useRef([])
  const playPreview = (index) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    videos.current[index]?.play().catch(() => {})
  }
  const stopPreview = (index) => {
    const video = videos.current[index]
    if (!video) return
    video.pause()
    video.currentTime = 0
  }
  return (
    <section className="mt-20 border-t border-plum/15 pt-14 sm:mt-24 sm:pt-16" aria-labelledby="video-highlights-title">
      <div className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-plum-soft sm:text-sm">{t('videoEyebrow')}</p>
        <h2 id="video-highlights-title" className="mt-3 font-display text-4xl font-bold leading-tight text-plum sm:text-5xl">
          {t('videoTitle')}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-plum/80 sm:text-lg">
          {t('videoIntro')}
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
            aria-label={t('crowdVideo')}
          />
          <h3 className="px-2 pb-1 pt-4 font-display text-2xl font-bold text-gold">{t('crowdVideo')}</h3>
        </article>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {eventVideos.map(({ src }, index) => {
          const title = `${t('eventVideo')} ${index + 1}`
          return (
          <article key={src} className="overflow-hidden rounded-2xl bg-plum p-2.5 shadow-[0_12px_32px_-18px_rgba(23,23,29,0.8)] transition-shadow hover:shadow-[0_18px_40px_-18px_rgba(23,23,29,0.9)]">
            <video
              ref={(node) => { videos.current[index] = node }}
              className="aspect-video w-full rounded-xl bg-night object-cover"
              src={src}
              controls
              playsInline
              preload="none"
              muted
              aria-label={title}
              onMouseEnter={() => playPreview(index)}
              onMouseLeave={() => stopPreview(index)}
              onFocus={() => playPreview(index)}
              onBlur={() => stopPreview(index)}
            />
            <h3 className="px-2 pb-1 pt-3 font-display text-lg font-bold text-gold">{title}</h3>
          </article>
          )
        })}
      </div>
    </section>
  )
}
