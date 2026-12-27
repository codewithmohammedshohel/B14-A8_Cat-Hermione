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

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione.git
cd B14-A8_Cat-Hermione
```

### 2. Run the server

```bash
cd server
npm install
npm run dev
```

### 3. Run the client

```bash
cd ../client
npm install
npm run dev
```

- Client: `http://localhost:3000`
- Server: `http://localhost:5000`

## Deployment

- **Client (Vercel):** https://client-mohammedshohelinfo-1737.vercel.app
- **Server:** Deploy the `server/` folder to Render (or similar Node hosting) and configure environment variables.
- After server deployment, update `NEXT_PUBLIC_API_URL` in Vercel to the deployed server URL and redeploy the client.
- For production, use MongoDB Atlas and set secure secrets for `BETTER_AUTH_SECRET` and `JWT_SECRET`.
