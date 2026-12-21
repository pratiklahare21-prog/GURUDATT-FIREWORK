import { business } from '../config/business'

const digits = (v) => String(v || '').replace(/\D/g, '')

/** Contacts that actually have a phone number. */
export const activeContacts = () =>
  business.contacts.filter((c) => digits(c.phone).length > 0)

/** WhatsApp deep link (wa.me) for a contact. */
export function whatsappLink(contact, message = business.whatsappMessage) {
  const num = digits(contact?.phone)
  if (!num) return null
  const full = num.startsWith(business.countryCode) && num.length > 10 ? num : business.countryCode + num
  return `https://wa.me/${full}?text=${encodeURIComponent(message)}`
}

export const displayPhone = (contact) => `+${business.countryCode} ${digits(contact.phone)}`
