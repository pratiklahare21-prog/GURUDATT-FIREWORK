import { useEffect, useState } from 'react'
import { business } from '../config/business'
import { activeContacts, whatsappLink } from '../lib/links'
import { WhatsAppIcon } from './Icons'

export default function FloatingWhatsApp() {
  const [nearFooter, setNearFooter] = useState(false)
  const primary = activeContacts()[0]

  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(([entry]) => setNearFooter(entry.isIntersecting), {
      rootMargin: '0px 0px 120px 0px',
    })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  if (!primary || nearFooter) return null

  return (
    <a
      href={whatsappLink(primary)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Message ${business.name} on WhatsApp`}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-night md:hidden"
    >
      <WhatsAppIcon size={28} aria-hidden="true" />
    </a>
  )
}
