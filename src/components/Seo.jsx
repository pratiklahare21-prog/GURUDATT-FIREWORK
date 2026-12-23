import { useEffect } from 'react'
import { business } from '../config/business'

function upsertMeta(attribute, key, content) {
  if (!content) return
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function absoluteUrl(base, path) {
  try {
    return new URL(path, `${base.replace(/\/$/, '')}/`).href
  } catch {
    return ''
  }
}

export default function Seo() {
  useEffect(() => {
    const location = business.town || business.city
    const title = location
      ? `${business.name} in ${location} | Celebrate Safely`
      : business.seo.title
    const description = location
      ? `${business.name} in ${location}. Get in touch to talk about your celebration and keep safety in mind.`
      : business.seo.description
    document.title = title
    upsertMeta('name', 'description', description)

    let siteUrl = ''
    try {
      const parsed = new URL(business.siteUrl)
      if (parsed.protocol === 'https:') siteUrl = parsed.origin
    } catch {
      // URL-dependent metadata stays absent until a valid HTTPS siteUrl is configured.
    }

    if (siteUrl) {
      const canonical = document.head.querySelector('link[rel="canonical"]') || document.createElement('link')
      canonical.rel = 'canonical'
      canonical.href = siteUrl
      document.head.appendChild(canonical)
      const image = absoluteUrl(siteUrl, '/og-image.jpg')
      upsertMeta('property', 'og:type', 'website')
      upsertMeta('property', 'og:title', title)
      upsertMeta('property', 'og:description', description)
      upsertMeta('property', 'og:url', siteUrl)
      upsertMeta('property', 'og:image', image)
      upsertMeta('name', 'twitter:card', 'summary_large_image')
      upsertMeta('name', 'twitter:title', title)
      upsertMeta('name', 'twitter:description', description)
      upsertMeta('name', 'twitter:image', image)
    }

    const data = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: business.name,
      ...(siteUrl ? { url: siteUrl, image: absoluteUrl(siteUrl, '/og-image.jpg') } : {}),
      ...(business.map.url ? { hasMap: business.map.url } : {}),
      ...(business.instagram.url ? { sameAs: [business.instagram.url] } : {}),
      ...(business.address ? { address: business.address } : {}),
      ...(location ? { address: { '@type': 'PostalAddress', addressLocality: location, ...(business.address ? { streetAddress: business.address } : {}) } } : {}),
      ...(business.openingHours ? { openingHours: business.openingHours } : {}),
    }
    let script = document.head.querySelector('script[data-business-schema]')
    if (!script) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.businessSchema = 'true'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(data)
  }, [])

  return null
}
