/**
 * CENTRAL BUSINESS CONFIGURATION
 * ------------------------------------------------------------
 * Every business detail on the website comes from this file.
 * Edit here and the whole site (navbar, hero, contact, footer,
 * links) updates automatically.
 */
import logo from '../assets/logo.webp'

export const business = {
  name: 'Gurudatt Fireworks',
  town: '',
  city: '',
  address: '',
  openingHours: '',
  yearsInBusiness: '',
  licenceNumber: '',
  siteUrl: '',
  brandFirst: 'GURU',
  brandSecond: 'DATT',
  descriptor: 'FIREWORKS',
  logo,

  /**
   * HERO BACKGROUND VIDEO
   * Put your video file in the /public folder as hero.mp4 (keep it short, under ~8 MB,
   * landscape or square, no sound needed). If the file is missing, the site falls back
   * to the animated fireworks sky automatically. Optional: add hero-poster.jpg.
   */
  heroVideo: './hero.mp4',
  heroPoster: './hero-poster.jpg',

  // Used for every WhatsApp link (India = 91)
  countryCode: '91',
  whatsappMessage: 'Hello Gurudatt Fireworks, I would like to know more.',

  /**
   * People to contact. Each number opens WhatsApp when tapped.
   * A contact with an empty `phone` is hidden automatically.
   * Use digits only, WITHOUT +91 (a mobile number has 10 digits).
   */
  contacts: [
    { name: 'Sunny Bhadange', role: 'Owner', phone: '8380815936' },
    { name: 'Siddhesh Dhatrak', role: 'Owner', phone: '9922663778' },
  ],

  // People and videos supplied by the business for the upcoming content update.
  team: [
    { name: 'Sunny Bhadange', role: 'Owner', photo: '', photoAlt: '', note: '' },
    { name: 'Siddhesh Dhatrak', role: '', photo: '', photoAlt: '', note: '' },
  ],

  videos: {
    sellingCrowd: '/videos/selling-crowd-this-year.mp4',
    eventWork: [
      '/videos/event-fireworks-01.mp4',
      '/videos/event-fireworks-02.mp4',
      '/videos/event-fireworks-03.mp4',
      '/videos/event-fireworks-04.mp4',
    ],
  },

  // Optional public photo paths. Add real files under public/photos and provide
  // their dimensions and descriptive alt text before they appear on the site.
  photos: {
    about: null,
    gallery: [],
  },

  // Add only real customer quotes. Attribution is optional; do not add sample text.
  testimonials: [],

  instagram: {
    handle: 'gurudatt_wholesale_fataka',
    url: 'https://www.instagram.com/gurudatt_wholesale_fataka',
  },

  map: {
    url: 'https://maps.app.goo.gl/PjEQ1Euf5ehHc9R57?g_st=aw',
  },

  seo: {
    title: 'Gurudatt Fireworks | Light Up Your Celebrations Safely',
    description:
      'Gurudatt Fireworks brings colour and sparkle to festivals, weddings and family celebrations. Chat on WhatsApp, follow us on Instagram or find us on Google Maps.',
  },

  copyrightYear: new Date().getFullYear(),
}
