# OmVerse Portfolio

A cinematic, responsive single-page portfolio for Om Kutwal, built with React, Vite, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, and Lenis. The portfolio's editable public content lives in `frontend/src/data.js`; the Express and MongoDB API remains available for backend integrations.

## One root `.env` file

The backend and Vite frontend both load the repository-root `.env`. Keep credentials there and do not commit it. The backend reads `PORT`, `MONGO_URI`, `NODE_ENV`, and `CLIENT_ORIGIN`, and explicitly selects the `Portfolio` database in MongoDB—it does not connect to the separate `test` database. The API snapshot still combines `profiles` with the existing `Contacts` collection; the current static portfolio UI reads its editable public content from `frontend/src/data.js` rather than fetching that snapshot. Vite exposes only `VITE_*` variables to browser code; never put secrets in those variables.

Required local values:

```dotenv
PORT=5000
MONGO_URI=your-mongodb-connection-string
CLIENT_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
VITE_API_URL=http://localhost:5000/api/v1
VITE_SITE_URL=http://localhost:5173
```

`.env.example` contains placeholders only. Do not copy it over an existing `.env`.

## Run locally

Install all dependencies from the repository root:

```powershell
npm run install:all
```

Start the portfolio frontend:

```powershell
npm run dev --prefix frontend
```

Open `http://localhost:5173`.

To run the optional API alongside the frontend, configure the root `.env`, then use `npm run dev`. The API connects to MongoDB before it starts listening; connection failures are reported without printing the connection string. Press Ctrl+C to stop both services.

Root scripts: `npm run dev` starts both services, `npm run build` builds the frontend, `npm test` runs backend tests, and `npm run seed` seeds starter records. For production, run `npm run build` from the root and start the backend with `npm start --prefix backend`.

## Editing portfolio content

Edit `frontend/src/data.js` to update the profile, projects, statistics, services, skills, and toolkit. Set `linkedin_URL`, `Github_URL`, `Instagram_URL`, and `Gmail` in the root `.env` to populate the contact links; these public URLs and email are exposed in the browser bundle. Project titles, descriptions, counts, proficiency levels, and external links are marked as placeholders until you replace them with verified details. The projects carousel keeps its automatic rotation and also supports dragging, horizontal trackpad scrolling, and arrow keys. Add your cut-out portrait as `frontend/public/me.png` and set `profile.photo` to `/me.png`. The contact form opens a prefilled email draft; it does not send or store messages.

## Backend API

Base path: `/api/v1`.

- `GET /health`, `/profile`, `/projects`, `/projects/:slug`, `/skills`, `/skills/:slug`, `/timeline`, `/search?q=...`, `/snapshot`
- `POST /contact` stores contact messages in MongoDB with a five-per-hour rate limit and 180-day TTL.

The API uses Mongoose models, Zod request validation, CORS origin allow-listing, Helmet, JSON body limits, and consistent JSON error responses. The seed script is idempotent and only inserts the documented starter profile and skills; it never deletes or overwrites existing records.

## Current scope and follow-up

Confirmed project details, counts, skill levels, project images, and social URLs were not provided, so the frontend keeps those fields clearly marked as placeholders rather than inventing them.

Authenticated Admin CRUD, Google Sheets sync, image uploads, contact email delivery, and GitHub metadata are not implemented yet. Do not expose the database directly to the browser; those features need protected backend routes and the additional configuration described in `docx/`.
