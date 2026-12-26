# Notes: how to edit this site

My working notes for updating content and changing the site. For an overview of the project, see [README.md](README.md).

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
| `npm run typecheck` | Check the TypeScript without building         |

## Add your content

You should not need to touch any component to fill the site in. Placeholder text is
written in `[brackets]`; the live content has none left.

| What                               | Where                      |
| ---------------------------------- | -------------------------- |
| Name, intro, email, socials, about, resume link | `src/data/site.ts`         |
| Projects                           | `src/data/projects.ts`     |
| Certificates                       | `src/data/certificates.ts` |
| Skills                             | `src/data/skills.ts`       |
| Education and experience           | `src/data/experience.ts`   |
| Images, videos, PDFs               | `public/media/`            |

### Adding images and videos

1. Put the file in `public/media/`, for example `public/media/my-app/shot-1.png`.
2. Point to it from the data file with a path starting at `/media/`:

```ts
media: [
  { type: 'image', src: '/media/my-app/poster.png', label: 'Poster', orientation: 'portrait', alt: 'Event poster for My App' },
  { type: 'video', src: '/media/my-app/demo.mp4', label: 'Demo video', poster: '/media/my-app/demo-still.png' },
  { type: 'video', src: 'https://youtu.be/VIDEO_ID', label: 'Demo on YouTube' },
  { type: 'image', src: '/media/my-app/shot-1.png', label: 'Dashboard', alt: 'Dashboard showing weekly stats' },
],
```

- An item with an empty `src` shows a labelled placeholder slot, so you can plan the gallery first and add files later.
- `orientation` is `'landscape'` (default) or `'portrait'`. It sets the thumbnail shape. The large view never crops, so both shapes always fit.
- Write a short `alt` for each image so screen-reader users know what it shows.
- **YouTube videos** play in an embedded player: set `src` to the YouTube link (watch, `youtu.be`, embed or shorts). The thumbnail is taken from YouTube automatically. The video must be **Public or Unlisted**; a Private video will not play.
- Keep self-hosted videos short and compressed (MP4/H.264, ideally under 5 MB). Put longer ones on YouTube (Unlisted) so they do not use the host's storage or bandwidth.
- Compress screenshots too (WebP or optimised JPG, about 1600px wide). GitHub rejects single files over 100 MB, and free hosts limit total size and bandwidth.
- A project's `cover` is the single image shown on its card on the home page.

### Adding a project or certificate

Copy an existing object in the data file, give it a unique `slug`, and fill it in.
The card, the detail page (`/projects/<slug>`) and the previous/next links are created automatically.
Project filter buttons come from the `category` values.

To hide a project without losing it, comment it out. `bree-mobile` is kept commented out in `src/data/projects.ts` this way. The `placeholderDetails()` helper at the top of that file only exists for new, unfinished projects.

Certificates are shown as a plain, non-clickable list. The `/certificates/<slug>` page still exists but nothing links to it.

### Resume button

`resumeUrl` in `src/data/site.ts` is a link to the resume (currently a Google Drive viewer link, opened in a new tab). Leave it empty and the button becomes "Get in touch". To update the resume without changing the link, use **Manage versions** > **Upload new version** on the file in Google Drive, and keep sharing set to "Anyone with the link can view".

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
public/media/            images, videos and PDFs, one sub-folder per project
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
- **GitHub Pages:** already set up. Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/`. In the repo settings, **Pages > Build and deployment > Source** must be set to **GitHub Actions** (not "Deploy from a branch"). The base path is not hard-coded: the workflow asks GitHub for it (`actions/configure-pages`) and passes it to the build as `BASE_PATH`, so the same code works on `<user>.github.io/<repo>/` and on a custom domain, and survives a repo rename or domain change. It also copies `index.html` to `404.html` so links such as `/projects/evenite` work after a refresh.
