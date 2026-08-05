# Kenan's Digital Portfolio

A personal portfolio site built with **React + Vite**.

## Run it locally

```bash
npm install     # first time only
npm run dev     # starts the dev server (usually http://localhost:5173)
```

Open the URL it prints. The page hot-reloads as you edit files.

## Where to edit content (no React needed)

All the text and links live in plain data files:

| What | File |
|------|------|
| Your name, title, bio, photo, email, social links | `src/data/site.js` |
| Your projects (Main / Side, ⭐ featured, links) | `src/data/projects.js` |
| Your work experience | `src/data/experience.js` |

Change the text between the quotes, save, and the site updates instantly.

### Adding your photo
Put an image in the `public/` folder (e.g. `public/photo.jpg`), then set
`photo: '/photo.jpg'` in `src/data/site.js`.

## Build for hosting

```bash
npm run build   # outputs a static site to /dist
```

The `dist/` folder can be deployed to Vercel, Netlify, GitHub Pages, etc.

## Structure

```
src/
  data/          <- edit your content here
  components/    <- reusable UI (nav, cards, icons)
  pages/         <- Home, Experience, Projects, Contact
  index.css      <- all styling + color variables (top of file)
```
