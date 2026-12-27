# HelpingHands — Social Development Events Platform (B14-A8_Cat-Hermione)

HelpingHands is a community-driven social development event management platform built for the Programming Hero Assignment-8 (Category: Cat Hermione). The platform helps people discover, create, join, and manage local social service events in their area so community initiatives can be organized more easily and reach more volunteers.

The project is designed around real-world community activities such as road cleaning drives, tree plantation programs, donation campaigns, blood donation events, and other social support initiatives. Users can browse upcoming events publicly, view event details, and register/login to participate. Logged-in users can create their own events, manage events they created, track events they joined, and update their profile information.

## Project Description

This full-stack application solves a common local problem: social initiatives often happen, but people do not have one simple place to find them, join them, or organize them. HelpingHands provides that place.

- **Public users** can explore upcoming events, search/filter events, and view event details.
- **Authenticated users** can create new social development events with date, location, type, and image.
- **Organizers** can manage only their own events (update/delete).
- **Participants** can join events and later see their joined events sorted by date.
- **The system** uses protected APIs (JWT) and session-aware private routes so user-specific actions remain secure.

## Links

- **Live Site (Vercel):** https://client-mohammedshohelinfo-1737.vercel.app
- **Live Deployment (Vercel):** https://client-5xwym1hn4-mohammedshohelinfo-1737.vercel.app
- **Live Server API (Vercel):** https://helpinghands-api.vercel.app
- **GitHub Repository:** https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione
- **Client (Next.js):** https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione/tree/main/client
- **Server (Express API):** https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione/tree/main/server
- **Client README (full docs):** [client/README.md](./client/README.md)
- **Server README:** [server/README.md](./server/README.md)

## Core Features

- Community event browsing with upcoming-event filtering
- Event creation with future-date validation
- Event details page with join functionality
- Joined events tracking (sorted by event date)
- Manage events dashboard (update/delete own events)
- Email/password + Google authentication (BetterAuth)
- JWT-protected backend API actions
- Light/dark theme toggle and responsive UI
- Loading skeletons/spinners and profile update page

## Tech Stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS + DaisyUI
- **Authentication:** BetterAuth, MongoDB Adapter, JWT
- **Backend:** Express.js, MongoDB
- **Deployment:** Vercel (client), Render (server)

## Project Structure

- `/client` — Next.js frontend application
- `/server` — Express.js backend API

## Local Development Guide

### Prerequisites
- Node.js 18+
- npm
- MongoDB (local) or MongoDB Atlas

### 1. Clone the repository
```bash
git clone https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione.git
cd B14-A8_Cat-Hermione
```

### 2. Run Server (Express)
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

Start server:
```bash
npm run dev
```
Server URL: `http://localhost:5000`

### 3. Run Client (Next.js)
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

Start client:
```bash
npm run dev
```
Client URL: `http://localhost:3000`

## Live Deployment Guide

### A. Deploy Server on Render
1. Create a Render **Web Service** from this GitHub repo.
2. Set:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Add server env vars:
   - `MONGODB_URI` = MongoDB Atlas URI
   - `JWT_SECRET` = secure random secret
   - `CLIENT_URL` = `https://client-mohammedshohelinfo-1737.vercel.app`
4. Deploy and confirm API health at `https://<your-server>.onrender.com/`.

### B. Deploy Client on Vercel
1. Import the same GitHub repo into Vercel.
2. Set:
   - **Root Directory:** `client`
   - **Framework:** Next.js
3. Add client env vars:
   - `NEXT_PUBLIC_APP_URL=https://client-mohammedshohelinfo-1737.vercel.app`
   - `NEXT_PUBLIC_API_URL=https://<your-server>.onrender.com`
   - `MONGODB_URI=<MongoDB Atlas URI>`
   - `MONGODB_DB=helpinghands`
   - `BETTER_AUTH_SECRET=<secure random secret>`
   - `BETTER_AUTH_URL=https://client-mohammedshohelinfo-1737.vercel.app`
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (optional, for Google login)
   - `BETTER_AUTH_API_KEY` (for Better Auth Infra)
4. Deploy/redeploy after env vars are saved.

### C. Post-Deploy Checklist
- `NEXT_PUBLIC_API_URL` points to live server
- `CLIENT_URL` on server points to live Vercel domain
- Better Auth endpoint works: `https://client-mohammedshohelinfo-1737.vercel.app/api/auth`
- Test register/login, create event, join event, manage event, and private-route reload

## Documentation

- Full client documentation, setup, deployment guide, and requirements checklist: [client/README.md](./client/README.md)
- Server API/setup/deployment guide: [server/README.md](./server/README.md)