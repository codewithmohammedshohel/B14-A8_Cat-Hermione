# HelpingHands — Community Social Development Events Platform

## Links

- **Live Site:** https://client-mohammedshohelinfo-1737.vercel.app
- **Live Deployment (Vercel):** https://client-5xwym1hn4-mohammedshohelinfo-1737.vercel.app
- **GitHub Repository (Main):** https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione
- **Client Repository:** https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione/tree/main/client
- **Server Repository:** https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione/tree/main/server

HelpingHands is a community-driven social development event management platform where people can create, discover, join, and manage local social service events such as cleanups, plantation drives, donation campaigns, and community support initiatives.

## Features

- **Community Event Discovery:** Browse upcoming social development events in a responsive grid with search and event-type filtering, making it easy to find local causes to support.
- **Secure Authentication:** Email/password registration and login with validation, plus Google social login using BetterAuth with MongoDB adapter.
- **Create & Manage Events:** Logged-in users can create future-dated events, update their own event details, and delete events they organized.
- **Join & Track Participation:** Users can view event details and join upcoming initiatives; joined events are saved in the database and shown in a dedicated page sorted by event date.
- **Personalized Protected Experience:** Private routes (Create Event, Manage Events, Joined Events, Profile) use session-aware route protection, JWT-protected API actions, profile dropdown navigation, and a light/dark theme toggle.
- **Profile & UX Enhancements:** Users can update their name and profile photo from the Profile page, and loading skeletons/spinners improve the experience while data is loading.

## Pages & Routes

- `/` — Home page (banner, features, recent upcoming events, gallery, newsletter)
- `/events` — Public upcoming events listing (search + filter)
- `/events/[id]` — Public event details page (Join Event requires login)
- `/create-event` — Private route to create a new event
- `/manage-events` — Private route to manage/update/delete your created events
- `/joined-events` — Private route to view joined events
- `/profile` — Private route to view/update profile
- `/login` — Login page
- `/register` — Registration page

## Tech Stack

### Client
- Next.js (App Router)
- React
- Tailwind CSS v4 + DaisyUI
- BetterAuth (MongoDB Adapter)
- React Hot Toast
- Lucide React Icons

### Server
- Node.js + Express.js
- MongoDB
- JWT (`jsonwebtoken`)
- CORS + dotenv

## Assignment Requirements Coverage

### Key Rules
- ✅ **Client commits:** 15+ notable commits on client side.
- ✅ **Server commits:** 8+ notable commits on server side.
- ✅ **README:** Meaningful README with website name, live site URL, and 5+ feature bullet points.
- ✅ **No lorem ipsum:** Real project content used.
- ✅ **No default alert:** Toast/custom modal used for success/error/confirm actions.
- ✅ **Hosting:** Client deployed on Vercel; server deploy guide provided for Render.
- ✅ **Reload/private route behavior:** Routes handled in SPA/Next routing; private routes use auth guard that waits for session loading (no redirect to login on reload for logged-in users).

### Layout & Page Structure
- ✅ **Navbar:** Logo/name, Upcoming Events, conditional Login/Logout, logged-in profile image + logout, hover shows user name, profile dropdown with Create Event / Manage Events / Joined Events (private).
- ✅ **Main section:** Route-based dynamic content.
- ✅ **Footer:** Relevant info, links, contact, categories, and new X logo.

### Authentication
- ✅ **Login:** Email + password, Google login, link to Register.
- ✅ **Register:** Name, email, photoURL, password, link to Login.
- ✅ **Password validation:** Uppercase + lowercase + minimum 6 characters.
- ✅ **Feedback:** Toast/SweetAlert-style toast messages for success/error.
- ✅ **No email verification / forgot password** implemented.

### Pages & Functionalities
- ✅ **Home (Public):** Banner, features, recent 6 upcoming events from DB (MongoDB `.limit()`), gallery, newsletter.
- ✅ **Create Event (Private):** Title, description, type dropdown (Cleanup/Plantation/Donation etc.), thumbnail URL, location, future date only, creator email stored, success toast + redirect to Upcoming Events.
- ✅ **Upcoming Events (Public):** Grid cards with thumbnail/title/location/type/date/View Event; only upcoming events shown.
- ✅ **Event Details (Public):** View details page + Join Event button; join requires login; joined data stored in DB.
- ✅ **Joined Events (Private):** Shows logged-in user's joined events sorted by event date.
- ✅ **Manage Events (Private):** Shows only user's created events; update and delete own events.

### UI/Design
- ✅ Consistent headings/buttons/cards, balanced spacing, uniform image/card sizes, grid layouts, responsive for mobile/tablet/desktop.
- ✅ New X logo used (not old Twitter bird).

### Challenge Requirements
- ✅ Validation in Create Event and Update Event forms.
- ✅ Validation in all authentication-related forms.
- ✅ Light/Dark theme toggle across the full interface.
- ✅ JWT validation implemented for protected APIs.

### Optional (Implemented)
- ✅ Loading skeletons/spinners in key areas.
- ✅ Profile view and update (name + photo URL).
- ✅ Extra feature: search and event-type filter on Upcoming Events page.

## Submission

- **Live Site Link:** https://client-mohammedshohelinfo-1737.vercel.app
- **GitHub Repository (client):** https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione/tree/main/client
- **GitHub Repository (server):** https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione/tree/main/server

## Authentication & Security

- **Better Auth is required** and configured for authentication in this project.
- BetterAuth handles email/password and Google authentication on the client.
- MongoDB adapter stores BetterAuth data in MongoDB.
- Better Auth Infra (`@better-auth/infra`) is integrated for dashboard connectivity.
- Production auth URL: `https://client-mohammedshohelinfo-1737.vercel.app/api/auth` (also served on deployment: `https://client-5xwym1hn4-mohammedshohelinfo-1737.vercel.app/api/auth`).
- Express API uses JWT verification for protected actions (create/update/delete/join/joined/manage endpoints).
- Private routes are protected on the client with an auth guard that waits for session loading before redirecting.

## Environment Variables

### Client (`client/.env.local`)

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
MONGODB_URI=mongodb://localhost:27017/helpinghands
MONGODB_DB=helpinghands
BETTER_AUTH_SECRET=your_long_random_secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

### Server (`server/.env`)

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/helpinghands
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:3000
```

## Local Development Setup

### Prerequisites
- Node.js 18+ (recommended)
- npm
- MongoDB (local) or MongoDB Atlas connection string
- Google OAuth credentials (only if you want Google login)

### 1. Clone the repository

```bash
git clone https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione.git
cd B14-A8_Cat-Hermione
```

### 2. Configure and run the server (Express)

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/helpinghands
JWT_SECRET=your_long_random_jwt_secret
CLIENT_URL=http://localhost:3000
```

Start the server:

```bash
npm run dev
```

Server runs at: `http://localhost:5000`

### 3. Configure and run the client (Next.js)

Open a new terminal:

```bash
cd client
npm install
```

Create `client/.env.local`:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
MONGODB_URI=mongodb://localhost:27017/helpinghands
MONGODB_DB=helpinghands
BETTER_AUTH_SECRET=your_long_random_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
BETTER_AUTH_API_KEY=your_better_auth_infra_api_key
```

Start the client:

```bash
npm run dev
```

Client runs at: `http://localhost:3000`

### 4. Local smoke test checklist
- Register a new user and login
- Create an event (future date)
- View event details and join event
- Open Joined Events / Manage Events
- Update/delete your own event
- Toggle light/dark theme

## Deployment Guide

### A. Deploy Server (Render)

1. Push this repository to GitHub (already done).
2. In Render, create a new **Web Service**.
3. Connect the GitHub repo: `B14-A8_Cat-Hermione`.
4. Set service settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables in Render:
   - `PORT=5000` (or use Render default port behavior)
   - `MONGODB_URI=<your MongoDB Atlas URI>`
   - `JWT_SECRET=<your long random secret>`
   - `CLIENT_URL=https://client-mohammedshohelinfo-1737.vercel.app` (your deployed client URL)
6. Deploy and copy the server URL (example: `https://your-server.onrender.com`).
7. Verify API health: open `https://your-server.onrender.com/` (should return API status JSON).

### B. Deploy Client (Vercel)

1. In Vercel, import the GitHub repo `B14-A8_Cat-Hermione`.
2. Set project settings:
   - **Root Directory:** `client`
   - **Framework Preset:** Next.js
3. Add environment variables in Vercel:
   - `NEXT_PUBLIC_APP_URL=https://client-mohammedshohelinfo-1737.vercel.app`
   - `NEXT_PUBLIC_API_URL=https://your-server.onrender.com`
   - `MONGODB_URI=<your MongoDB Atlas URI>`
   - `MONGODB_DB=helpinghands`
   - `BETTER_AUTH_SECRET=<your long random secret>`
   - `BETTER_AUTH_URL=https://client-mohammedshohelinfo-1737.vercel.app`
   - `GOOGLE_CLIENT_ID=<your Google OAuth client id>` (optional)
   - `GOOGLE_CLIENT_SECRET=<your Google OAuth client secret>` (optional)
   - `BETTER_AUTH_API_KEY=<your Better Auth Infra key>` (if using dash)
4. Deploy the project.
5. After server URL is final, make sure `NEXT_PUBLIC_API_URL` points to it and redeploy client if needed.

### C. Post-Deployment Checks

- Confirm `CLIENT_URL` (server) matches your real Vercel domain.
- Confirm `NEXT_PUBLIC_API_URL` (client) points to the deployed Render server.
- Confirm Better Auth works on: `https://client-mohammedshohelinfo-1737.vercel.app/api/auth`
- Test create/join/manage events on the live site (not just localhost).
- Use MongoDB Atlas in production (not local MongoDB).
