# Min Thant Ko: Portfolio

Personal portfolio of Min Thant Ko, a Software Engineering student at Chiang Mai University focused on backend development (Spring Boot, NestJS). It presents my projects, skills, experience and certificates in one responsive site.

Built with **Vue 3**, **TypeScript**, **Vite** and **Tailwind CSS 4**. All content lives in data files, so updating the site means editing text, not components.

## Projects shown

| Project | What it is | Main tech |
| --- | --- | --- |
| **Evenite** | A centralized event platform for universities: AI-assisted event creation, registration and QR check-in, chat and analytics | Vue, NestJS, PostgreSQL, Docker |
| **Food Recipe Search & Recommendation** | Search, recommend and bookmark recipes from a 522k recipe dataset, with spelling correction | Flask, BM25, LDA, Vue |
| **Redhair: Community-based Anti-Fake News** | A community platform where users post news and vote on whether it is fake | Spring Boot, MySQL, Vue |
| **Bookstore Web Application** | An online bookstore with a customer storefront and admin back office (team project) | Node.js, Express, EJS, MySQL |
| **Asteroid Game** | A JavaFX arcade shooter with two ships, several enemy types and a boss | Java, JavaFX |
| **Image Edge Detection and Cropping** | A JavaFX app that detects edges and crops images in batches using a thread pool | Java, JavaFX, concurrency |

Each project has its own page with an overview, features, tech stack, challenges, results, screenshots and videos.

## Site features

- Light and dark themes, following the system setting and remembering the visitor's choice
- Responsive layout, keyboard accessible, with reduced-motion support
- Project cards with category filters, and a detail page for every project
- Media gallery with a fullscreen viewer, swipe support, and embedded YouTube videos
- Skills, education and experience timeline, certificates list, and a contact section
- Resume link in the hero section

## Run it locally

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install
npm run dev
```

Then open the address it prints, normally <http://localhost:5173>.

| Command             | What it does                             |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Development server with hot reload       |
| `npm run build`     | Type-check and build into `dist/`        |
| `npm run preview`   | Serve the production build locally       |
| `npm run typecheck` | Check the TypeScript without building    |

## Project structure

```
src/
  data/          all site content (projects, skills, experience, certificates, profile)
  views/         pages: Home, Project, Certificate, NotFound
  components/    layout, home sections, media gallery, shared UI
  composables/   reusable logic (theme, scroll, active section)
  router/        routes and scroll behaviour
public/media/    images and other files, one folder per project
```
