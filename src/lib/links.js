import { business } from '../config/business'

const digits = (v) => String(v || '').replace(/\D/g, '')

function normalizedNumber(value) {
  const num = digits(value)
  if (num.length === 10) return `${business.countryCode}${num}`
  if (num.length === 12 && num.startsWith(business.countryCode)) return num
  return ''
}

/** Contacts that actually have a phone number. */
export const activeContacts = () =>
  business.contacts.filter((c) => normalizedNumber(c.phone))

/** WhatsApp deep link (wa.me) for a contact. */
export function whatsappLink(contact, message = business.whatsappMessage) {
  const full = normalizedNumber(contact?.phone)
  if (!full) return null
  return `https://wa.me/${full}?text=${encodeURIComponent(message)}`
}

export const displayPhone = (contact) => {
  const full = normalizedNumber(contact?.phone)
  return full ? `+${business.countryCode} ${full.slice(business.countryCode.length)}` : ''
}
