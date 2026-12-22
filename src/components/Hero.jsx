import { useEffect, useRef, useState } from 'react'
import { ChevronDown, MapPin } from 'lucide-react'
import { business } from '../config/business'
import { activeContacts, whatsappLink } from '../lib/links'
import { WhatsAppIcon } from './Icons'
import FireworksCanvas from './FireworksCanvas'
import Skyline from './Skyline'

const stars = Array.from({ length: 46 }, (_, i) => ({
  left: (i * 53) % 100,
  top: (i * 37 + (i % 5) * 11) % 72,
  size: i % 7 === 0 ? 3 : 2,
  t: 3 + (i % 5),
  dl: (i % 9) * 0.45,
}))

export default function Hero() {
  const primary = activeContacts()[0]
  const location = business.town || business.city
  const videoRef = useRef(null)
  const [videoOk, setVideoOk] = useState(Boolean(business.heroVideo))

  useEffect(() => {
    const v = videoRef.current
    if (v && window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.pause()
  }, [videoOk])

  return (
    <section id="home" className="relative isolate flex min-h-svh items-center justify-center overflow-hidden bg-night">
      {/* Background: your video if present, otherwise the animated night sky */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_35%,#22222b_0%,#17171d_35%,#0b0b0f_75%)]" />
      {videoOk ? (
        <>
          <video
            ref={videoRef}
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            src={business.heroVideo}
            poster={business.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onError={() => setVideoOk(false)}
          />
          <div className="absolute inset-0 -z-10 bg-night/55" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-night/70 via-transparent to-night" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 -z-10">
            {stars.map((s, i) => (
              <span
                key={i}
                className="star absolute rounded-full bg-mist"
                style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, '--t': `${s.t}s`, '--dl': `${s.dl}s` }}
              />
            ))}
          </div>
          <div className="absolute inset-0 -z-10"><FireworksCanvas /></div>
          <div className="absolute inset-x-0 bottom-0 -z-10 h-24 sm:h-32 md:h-40">
            <Skyline className="h-full w-full" />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-night/70 to-transparent" />
        </>
      )}

      {/* Content */}
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-5 pb-28 pt-24 text-center sm:pb-32">
        <div className="anim-rise" style={{ animationDelay: '0.1s' }}>
          <div className="anim-glow rounded-full">
            <img
              src={business.logo}
              alt={`${business.name} logo`}
              width="224"
              height="224"
              fetchPriority="high"
              className="h-36 w-36 rounded-full ring-2 ring-gold/60 sm:h-48 sm:w-48 md:h-56 md:w-56"
            />
          </div>
        </div>

        <p className="anim-rise mt-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm sm:tracking-[0.4em]" style={{ animationDelay: '0.3s' }}>
          {location ? `Here in ${location}, a little colour for the moments you share.` : 'A little colour for the moments you share.'}
        </p>

        <h1 className="anim-rise mt-3 font-display font-bold leading-[0.95]" style={{ animationDelay: '0.45s' }}>
          <span className="text-gold-gradient block text-[3.1rem] tracking-[0.06em] sm:text-7xl md:text-8xl">
            {business.brandFirst}
            <span className="text-coral" style={{ WebkitTextFillColor: 'var(--color-coral)' }}>{business.brandSecond}</span>
          </span>
          <span className="mt-2 block text-xl tracking-[0.55em] text-mist sm:text-3xl md:text-4xl">{business.descriptor}</span>
        </h1>

        <p className="anim-rise mt-7 max-w-xl text-balance text-base leading-relaxed text-mist/85 sm:text-lg" style={{ animationDelay: '0.6s' }}>
          {location
            ? `Celebrating here in ${location}? Tell us what you have in mind. We’d be glad to talk it through.`
            : 'Tell us what you have in mind. We’d be glad to talk it through with you.'}
        </p>

        <div className="anim-rise mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row" style={{ animationDelay: '0.75s' }}>
          {primary && (
            <a href={whatsappLink(primary)} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              <WhatsAppIcon size={20} /> Message us on WhatsApp
            </a>
          )}
          <a href={business.map.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <MapPin size={20} /> Find us on the map
          </a>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About" className="anim-drift absolute bottom-24 left-1/2 hidden -translate-x-1/2 text-gold/80 sm:block">
        <ChevronDown size={30} />
      </a>
    </section>
  )
}
