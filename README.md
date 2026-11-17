# Portfolio site

Personal portfolio built with **Vue 3**, **Vite** and **Tailwind CSS 4**.
Light and dark themes, responsive, keyboard accessible.

## Run it locally

You need [Node.js](https://nodejs.org) 20.19 or newer (22 LTS recommended). Check with `node -v`.

```bash
# 1. open the project folder
cd portfolio-site

# 2. install dependencies (first time only)
npm install

# 3. start the dev server
npm run dev
```

Open the address it prints, normally <http://localhost:5173>. Edits reload instantly.

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Development server with hot reload             |
| `npm run build`   | Production build into `dist/`                  |
| `npm run preview` | Serve the production build locally to check it |

## Add your content

You should not need to touch any component to fill the site in. Everything in
`[brackets]` is a placeholder.

| What                               | Where                      |
| ---------------------------------- | -------------------------- |
| Name, intro, email, socials, about | `src/data/site.ts`         |
| Projects                           | `src/data/projects.ts`     |
| Certificates                       | `src/data/certificates.ts` |
| Skills                             | `src/data/skills.ts`       |
| Education and experience           | `src/data/experience.ts`   |
| Images, videos, PDFs               | `public/media/`            |

### Adding images and videos

1. Put the file in `public/media/`, for example `public/media/my-app/shot-1.png`.
2. Point to it from the data file with a path starting at `/media/`:

```js
media: [
  { type: 'image', src: '/media/my-app/poster.png', label: 'Poster', orientation: 'portrait', alt: 'Event poster for My App' },
  { type: 'video', src: '/media/my-app/demo.mp4', label: 'Demo video', poster: '/media/my-app/demo-still.png' },
  { type: 'image', src: '/media/my-app/shot-1.png', label: 'Dashboard', alt: 'Dashboard showing weekly stats' },
],
```

- An item with an empty `src` shows a labelled placeholder slot, so you can plan the gallery first and add files later.
- `orientation` is `'landscape'` (default) or `'portrait'`. It sets the thumbnail shape. The large view never crops, so both shapes always fit.
- Write a short `alt` for each image so screen-reader users know what it shows.
- Keep videos short and compressed (MP4/H.264, ideally under 20 MB), or link to YouTube from the project's `links`.

### Adding a project or certificate

Copy an existing object in the data file, give it a unique `slug`, and fill it in.
The card, the detail page (`/projects/<slug>`) and the previous/next links are created automatically.
Project filter buttons come from the `category` values.

## Project structure

```
src/
  assets/main.css        design tokens (colours, fonts), shared classes, animations
  data/                  ALL site content lives here
  router/index.ts        pages and scroll behaviour
  views/                 one file per page (Home, Project, Certificate, NotFound)
  components/
    layout/              header, footer, scroll progress bar, back-to-top button
    home/                one component per home-page section
    media/               gallery, fullscreen viewer, single media frame
    detail/              pieces shared by the project and certificate pages
    ui/                  icons, theme toggle, section heading
  composables/           reusable logic: useScroll, useTheme, useActiveSection, usePageTitle
  directives/reveal.ts   v-reveal scroll animation
  utils/                 small helpers
  types/                 shared TypeScript types (Project, Certificate, ...)
```

## Common changes

- **Colours:** edit the variables at the top of `src/assets/main.css` (`:root` for light, `.dark` for dark). Every component follows.
- **Fonts:** change the Google Fonts link in `index.html` and the `--font-*` values in `main.css`.
- **Reorder or remove home sections:** edit `src/views/HomeView.vue`, then update `navigation` in `src/data/site.ts`.
- **New home section:** add a component in `src/components/home/`, give its `<section>` an `id`, include it in `HomeView.vue`, and add a `navigation` entry.
- **New page:** add a view in `src/views/` and a route in `src/router/index.ts`.
- **New icon:** add a path to `src/components/ui/icons.ts`, then use `<AppIcon name="..." />`.
- **Animate something on scroll:** add `v-reveal` (or `v-reveal="150"` for a delay in ms).

## Built-in behaviour

- Header hides on scroll down and returns on scroll up; it stays visible for keyboard users.
- Scroll progress bar at the top, back-to-top button after 500px.
- Active section is highlighted in the header.
- Theme follows the system setting on first visit, then remembers the visitor's choice.
- Gallery: arrow buttons, arrow keys, swipe on touch, fullscreen viewer (Esc closes).
- Skip-to-content link, visible focus rings, focus moves to new content on page change.
- All motion is switched off for visitors who set "reduce motion" in their system.

## Deploying

`npm run build` creates a static site in `dist/` that works on Vercel, Netlify,
Cloudflare Pages or GitHub Pages.

The site uses clean URLs (`/projects/my-app`), so the host must serve
`index.html` for unknown paths:

- **Vercel / Netlify / Cloudflare Pages:** choose the Vite preset; on Netlify add a `public/_redirects` file containing `/* /index.html 200`.
- **GitHub Pages:** set `base: '/your-repo/'` in `vite.config.ts` and copy `dist/index.html` to `dist/404.html` after building.
