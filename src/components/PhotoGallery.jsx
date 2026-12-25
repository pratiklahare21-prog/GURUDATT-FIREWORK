import { business } from '../config/business'
import { useLanguage } from '../config/LanguageContext'

const photos = (business.photos?.gallery || [])
  .filter((photo) => photo.src && photo.alt && photo.width > 0 && photo.height > 0)
  .slice(0, 8)

export default function PhotoGallery() {
  const { t } = useLanguage()
  if (photos.length < 4) return null

  return (
    <section className="mt-16" aria-labelledby="photo-gallery-title">
      <h2 id="photo-gallery-title" className="mb-7 text-center font-display text-3xl font-bold text-plum sm:text-4xl">
        {t('galleryTitle')}
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {photos.map((photo) => (
          <li key={photo.src} className="overflow-hidden rounded-2xl bg-plum shadow-[0_16px_40px_-24px_rgba(23,23,29,0.7)]">
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
