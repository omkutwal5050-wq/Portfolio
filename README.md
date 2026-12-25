# OmVerse Portfolio

A cinematic, responsive single-page portfolio for Om Kutwal, built with React, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, and Lenis. The site is a static frontend: public portfolio content is stored in `frontend/src/data.js`, and no backend or database is required to build or deploy it.

## Run locally

From the repository root:

```powershell
npm run install:all
npm run dev
```

Open `http://localhost:5173`. To create and preview a production build:

```powershell
npm run build
npm run preview
```

The static build is written to `frontend/dist`.

## Deploy as a static site

Configure your hosting provider to use the `frontend` directory as the project root, run `npm run build`, and publish the `dist` directory. No web service, MongoDB connection, or server environment variables are needed. The existing Vercel configuration in `frontend/vercel.json` supports client-side route fallback.

You can also configure a host at the repository root: use `npm run install:all` as the install command, `npm run build` as the build command, and `frontend/dist` as the publish directory.

Optional public contact and social details can be set using the variables in `.env.example`. These values are included in the browser bundle, so do not put secrets in them.

## Editing portfolio content

Edit `frontend/src/data.js` to update the profile, projects, statistics, services, skills, and toolkit. Project titles, descriptions, counts, skill levels, and external links are marked as placeholders until replaced with verified details. Add your cut-out portrait as `frontend/public/me.png` and set `profile.photo` to `/me.png`.

The contact form opens a prefilled email draft in the visitor's email app; it does not send or store messages. The backend source folder is not used by the static portfolio or its build.
