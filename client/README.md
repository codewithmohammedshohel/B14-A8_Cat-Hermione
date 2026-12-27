# HelpingHands — Community Social Development Events Platform

**Live Site:** https://client-mohammedshohelinfo-1737.vercel.app

HelpingHands is a community-driven social development event management platform where people can create, discover, join, and manage local initiatives such as cleanups, donation drives, tree plantations, and more.

## Features

- **Community Event Discovery:** Browse upcoming social development events in a clean grid layout with search and event-type filtering, so it’s easy to find causes that matter near you.
- **Secure Authentication:** Email/password registration and login with password validation, plus Google social login powered by BetterAuth and MongoDB adapter.
- **Create & Manage Events:** Logged-in users can create future-dated community events, update their own event details, and delete events they no longer need.
- **Join & Track Participation:** Users can view event details and join upcoming initiatives, then track all joined events in a dedicated page sorted by event date.
- **Protected & Personalized Experience:** Private routes for creating, managing, and joined events, JWT-protected API actions, user profile dropdown navigation, and a light/dark theme toggle across the full interface.

## Pages & Routes

- `/` — Home page with banner, features, upcoming events, gallery, and newsletter
- `/events` — Public upcoming events listing (search + filter)
- `/events/:id` — Public event details with join action
- `/create-event` — Private route to create a new event
- `/manage-events` — Private route to update/delete your created events
- `/joined-events` — Private route to view events you have joined
- `/login` — Login page (email/password + Google)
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
- JWT (jsonwebtoken)
- CORS + dotenv

## Environment Variables

Create a `.env.local` file in the `client` folder using `client/.env.example` as a reference:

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

Create a `.env` file in the `server` folder using `server/.env.example` as a reference:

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

### 2. Start the server

```bash
cd server
npm install
npm run dev
```

### 3. Start the client

```bash
cd client
npm install
npm run dev
```

Client runs on `http://localhost:3000` and server runs on `http://localhost:5000`.

## Deployment Notes

- Deploy the **client** to Vercel.
- Deploy the **server** to Render (or a similar Node hosting platform).
- Set all environment variables in both deployments.
- Update `NEXT_PUBLIC_API_URL` to the deployed server URL and `CLIENT_URL` to the deployed client URL.
- Ensure MongoDB Atlas is used for production.
