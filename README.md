# Gurudatt Fireworks Website

React + Vite + Tailwind CSS + Lucide icons.

## Change business details
Edit **`src/config/business.js`** only (phone numbers, Instagram, Maps link, name, text).
- A contact with an empty `phone` is hidden automatically. Add Siddhesh Dhatrak's 10-digit number there.
- Numbers are written without +91. Every number opens WhatsApp.

## Hero background video
Save your video as **`public/hero.mp4`** (optional poster image: `public/hero-poster.jpg`).
Keep it short (5-10 s loop), under about 8 MB, no sound needed. If the file is missing the site
shows the animated fireworks sky instead. File names are set in `src/config/business.js`.

## Colours
Black & champagne theme, defined in `src/index.css` under `@theme`:
night `#0B0B0F`, panel `#17171D`, champagne gold `#C9A24B`, ivory `#F4EFE6`. Change them there to re-theme.

## Run locally
```
npm install
npm run dev
```

## Deploy
Run `npm run build`, then upload the **`dist`** folder.
- **Netlify:** drag-and-drop `dist` at app.netlify.com/drop (or connect the repo: build `npm run build`, publish `dist`).
- **Vercel:** import the repo, framework "Vite", defaults work.
- **GitHub Pages / any web host:** upload the contents of `dist` (paths are relative, so sub-folders work).
