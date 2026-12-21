import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, intro, light = false, center = true }) {
  return (
    <Reveal className={`mb-12 md:mb-16 ${center ? 'text-center mx-auto' : ''} max-w-2xl`}>
      <p className={`text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] ${light ? 'text-plum-soft' : 'text-gold'}`}>
        {eyebrow}
      </p>
      <h2 className={`font-display font-bold text-4xl sm:text-5xl md:text-6xl mt-3 leading-[1.05] ${light ? 'text-plum' : 'text-mist'}`}>
        {title}
      </h2>
      <span className={`block h-px w-24 mt-6 bg-gradient-to-r from-transparent via-gold to-transparent ${center ? 'mx-auto' : ''}`} />
      {intro && <p className={`mt-6 text-base md:text-lg leading-relaxed ${light ? 'text-plum/80' : 'text-mist/75'}`}>{intro}</p>}
    </Reveal>
  )
}
