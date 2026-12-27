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

## Documentation

- Full client documentation, setup, deployment guide, and requirements checklist: [client/README.md](./client/README.md)
- Server API/setup/deployment guide: [server/README.md](./server/README.md)

**Better Auth is required** for this project (configured with BetterAuth + MongoDB adapter). Auth endpoint: `https://client-mohammedshohelinfo-1737.vercel.app/api/auth`.