# HelpingHands Server (Express + MongoDB)

Backend API for the HelpingHands community social development events platform.

## Links

- **Live Client:** https://client-mohammedshohelinfo-1737.vercel.app
- **Main Repository:** https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione
- **Server Folder:** https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione/tree/main/server

## Tech Stack

- Node.js
- Express.js
- MongoDB
- JWT (`jsonwebtoken`)
- CORS
- dotenv

## API Endpoints

### Public
- `GET /` — Health check
- `GET /events` — Upcoming events (supports `type`, `search`, `limit`)
- `GET /events/upcoming?limit=6` — Recent upcoming events
- `GET /events/:id` — Single event details

### Protected (JWT Bearer token)
- `POST /jwt` — Issue JWT for client-authenticated user
- `POST /events` — Create event
- `GET /events/manage/mine?email=` — Get events created by logged-in user
- `PATCH /events/:id` — Update own event
- `DELETE /events/:id` — Delete own event
- `POST /events/:id/join` — Join event
- `GET /events/:id/joined?email=` — Check joined status
- `GET /joined?email=` — Get joined events (sorted by date)

## Local Development Setup

### 1. Install dependencies

```bash
cd server
npm install
```

### 2. Create `.env`

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/helpinghands
JWT_SECRET=your_long_random_jwt_secret
CLIENT_URL=http://localhost:3000
```

### 3. Start server

```bash
npm run dev
```

Server runs at `http://localhost:5000`.

## Deployment Guide (Render)

1. Push the repository to GitHub.
2. Create a new **Web Service** in Render.
3. Connect repo: `https://github.com/codewithmohammedshohel/B14-A8_Cat-Hermione`
4. Configure:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add environment variables:
   - `MONGODB_URI` = MongoDB Atlas URI
   - `JWT_SECRET` = secure random secret
   - `CLIENT_URL` = deployed Vercel client URL
   - `PORT` = `5000` (optional; Render also provides a port)
6. Deploy and test:
   - `GET /` should return API status
   - Client should point to this server via `NEXT_PUBLIC_API_URL`

## Notes

- Use MongoDB Atlas for production.
- Keep `JWT_SECRET` private.
- Make sure `CLIENT_URL` matches the deployed client domain to avoid CORS issues.
