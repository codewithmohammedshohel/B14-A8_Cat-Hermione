# HelpingHands Server

Express.js + MongoDB API for the HelpingHands community social development events platform.

## Live API
- Configure your deployed server URL after hosting (for example on Render).

## Endpoints

### Public
- `GET /` — Health check
- `GET /events` — List upcoming events (supports `type` and `search` query params)
- `GET /events/upcoming?limit=6` — Recent upcoming events
- `GET /events/:id` — Get single event details

### Protected (JWT Bearer Token)
- `POST /jwt` — Issue JWT token for authenticated user
- `POST /events` — Create a new event
- `GET /events/manage/mine?email=` — Get events created by the logged-in user
- `PATCH /events/:id` — Update an event (owner only)
- `DELETE /events/:id` — Delete an event (owner only)
- `POST /events/:id/join` — Join an event
- `GET /events/:id/joined?email=` — Check if user joined an event
- `GET /joined?email=` — Get joined events for a user (sorted by event date)

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:3000
```

## Run Locally

```bash
npm install
npm run dev
```
