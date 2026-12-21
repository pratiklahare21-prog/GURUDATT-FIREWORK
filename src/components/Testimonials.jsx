import { business } from '../config/business'

const testimonials = (business.testimonials || []).filter((item) => item.quote?.trim())

export default function Testimonials() {
  if (testimonials.length === 0) return null

  return (
    <section className="bg-night py-16 sm:py-20" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 id="testimonials-title" className="text-center font-display text-4xl font-bold text-mist sm:text-5xl">
          What people say
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {testimonials.map((item, index) => (
            <li key={`${item.author || 'quote'}-${index}`} className="rounded-2xl border border-gold/20 bg-plum/50 p-6">
              <blockquote>
                <p className="leading-relaxed text-mist">“{item.quote}”</p>
                {item.author?.trim() && <footer className="mt-4 text-sm font-semibold text-gold">{item.author}</footer>}
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
