# DevFest Luxembourg 2027: website source (React + Vite)

```bash
npm install
npm run dev      # local development
npm run build    # production files in dist/
```

Needs Node 22 or newer. Hosting: build command `npm run build`, output folder `dist`.

- `src/App.jsx`: page switching and the order of sections on the home page
- `src/components/`: one file per section (Nav, Hero, Speakers, Schedule, Tickets, AfterParty, Footer...)
- `src/pages/`: Partnership, BecomeSponsor, CodeOfConduct, SponsorDeck
- `src/data/text.js`: all texts in English and French
- `src/data/`: speakers, schedule, tickets, packages, partners, organizers, colours
- `src/images.js`: image paths used in the data
- `public/devfest-site-v10.css`: styles (compiled Tailwind plus custom rules at the end)
- `public/*.js`: small hover, light and gallery effects loaded by `index.html`
- `public/*.pdf`: sponsorship deck EN/FR and agenda

This source was recovered from the published build, which was originally exported from Figma Make.
Component, file and some variable names were chosen again, and the original comments are lost.
Tailwind itself is not set up: a NEW utility class works only if it already exists in the CSS file.
