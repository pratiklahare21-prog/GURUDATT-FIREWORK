# Gurudatt Fireworks

React, Vite, Tailwind CSS v4 and Lucide icons. Business content and contact details are configured in `src/config/business.js`.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; Vite writes the deployable site to `dist/`. Preview that build locally with `npm run preview`.

## Business details

Edit `src/config/business.js` to update the brand, location, hours, contact numbers, social links, photos and videos. Leave unconfirmed fields empty. WhatsApp contacts display only when they contain a valid 10-digit Indian mobile number or a 12-digit number starting with `91`.

The optional `siteUrl` must be the final HTTPS domain. Until it is set, canonical and absolute social preview image URLs are omitted. Add only verified details and real customer quotes.

## Videos and photos

Event videos are in `public/videos/`; the festival cards use event 4 for festival nights, event 3 for weddings, event 2 for family evenings and event 1 for the sparkler card. The selling crowd video appears between the hero and About section. Clips use the Gurudatt logo as their poster and play muted while visible, unless reduced motion is enabled.

To replace videos, update the matching paths in `src/config/business.js` and `src/components/Festival.jsx`. Keep mobile file sizes low and provide web-optimized MP4 files. Add photos under `public/photos/` and supply their path, dimensions and descriptive alt text in the photo config before they render.

## Language

The navbar selector supports English, Hindi and Marathi. Translation strings are in `src/config/translations.js`; the selected language is saved in local storage.

## Theme

Brand colors and font tokens are defined in `src/index.css` under `@theme`.

## Deploy

Deploy the contents of `dist/` to a static host. Configure the final HTTPS domain in `siteUrl` before publishing canonical and social preview metadata. Verify the WhatsApp, Instagram, Maps and emergency links after deployment.
