const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 5000;

const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:3000",
  "https://helpinghands-community.vercel.app",
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, true); // allow deployed previews; tighten in production if needed
      }
    },
    credentials: true,
  })
);
app.use(express.json());

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: false,
    deprecationErrors: true,
  },
});

function verifyJWT(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).send({ message: "Unauthorized access" });
  }
  const token = authHeader.split(" ")[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).send({ message: "Unauthorized access" });
    }
    req.decoded = decoded;
    next();
  });
}

function isFutureOrToday(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const eventDate = new Date(dateStr);
  return eventDate >= today;
}

async function run() {
  try {
    // await client.connect();
    const db = client.db("helpinghands");
    const eventsCollection = db.collection("events");
    const joinedCollection = db.collection("joinedEvents");

    // JWT issue endpoint
    app.post("/jwt", (req, res) => {
      const user = req.body;
      if (!user?.email) {
        return res.status(400).send({ message: "Email is required" });
      }
      const token = jwt.sign(
        { email: user.email, name: user.name || "" },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );
      res.send({ token });
    });

    // Health
    app.get("/", (req, res) => {
      res.send({ status: "ok", message: "HelpingHands API is running" });
    });

    // Create event (protected)
    app.post("/events", verifyJWT, async (req, res) => {
      const event = req.body;
      const required = [
        "title",
        "description",
        "eventType",
        "thumbnail",
        "location",
        "eventDate",
        "creatorEmail",
      ];
      for (const field of required) {
        if (!event[field] || String(event[field]).trim() === "") {
          return res.status(400).send({ message: `${field} is required` });
        }
      }

      if (req.decoded.email !== event.creatorEmail) {
        return res.status(403).send({ message: "Forbidden access" });
      }

      if (!isFutureOrToday(event.eventDate)) {
        return res
          .status(400)
          .send({ message: "Event date must be today or a future date" });
      }

      const doc = {
        title: event.title.trim(),
        description: event.description.trim(),
        eventType: event.eventType.trim(),
        thumbnail: event.thumbnail.trim(),
        location: event.location.trim(),
        eventDate: event.eventDate,
        creatorEmail: event.creatorEmail.toLowerCase(),
        creatorName: event.creatorName || "",
        creatorPhoto: event.creatorPhoto || "",
        createdAt: new Date().toISOString(),
      };

      const result = await eventsCollection.insertOne(doc);
      res.status(201).send(result);
    });

    // Upcoming events (public) - only future/today, sorted by date asc
    app.get("/events/upcoming", async (req, res) => {
      const limit = Math.max(0, parseInt(req.query.limit) || 0);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayStr = today.toISOString().slice(0, 10);

      let cursor = eventsCollection
        .find({ eventDate: { $gte: todayStr } })
        .sort({ eventDate: 1 });
      if (limit > 0) cursor = cursor.limit(limit);

      const result = await cursor.toArray();
      res.send(result);
    });

    // Upcoming events listing (public) - supports type and search filters
    app.get("/events", async (req, res) => {
      const type = req.query.type;
      const search = req.query.search;
      const limit = Math.max(0, parseInt(req.query.limit) || 0);

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayStr = today.toISOString().slice(0, 10);

      const query = { eventDate: { $gte: todayStr } };
      if (type && type !== "all") {
        query.eventType = type;
      }
      if (search) {
        query.title = { $regex: search, $options: "i" };
      }

      let cursor = eventsCollection.find(query).sort({ eventDate: 1, createdAt: -1 });
      if (limit > 0) cursor = cursor.limit(limit);

      const result = await cursor.toArray();
      res.send(result);
    });

    // Events created by current user (protected)
    app.get("/events/manage/mine", verifyJWT, async (req, res) => {
      const email = req.query.email;
      if (!email) {
        return res.status(400).send({ message: "Email query is required" });
      }
      if (req.decoded.email !== email.toLowerCase()) {
        return res.status(403).send({ message: "Forbidden access" });
      }
      const result = await eventsCollection
        .find({ creatorEmail: email.toLowerCase() })
        .sort({ eventDate: 1 })
        .toArray();
      res.send(result);
    });

    // Single event (public)
    app.get("/events/:id", async (req, res) => {
      const { id } = req.params;
      if (!ObjectId.isValid(id)) {
        return res.status(400).send({ message: "Invalid event id" });
      }
      const event = await eventsCollection.findOne({ _id: new ObjectId(id) });
      if (!event) {
        return res.status(404).send({ message: "Event not found" });
      }
      res.send(event);
    });

    // Update event (protected, owner only)
    app.patch("/events/:id", verifyJWT, async (req, res) => {
      const { id } = req.params;
      if (!ObjectId.isValid(id)) {
        return res.status(400).send({ message: "Invalid event id" });
      }
      const existing = await eventsCollection.findOne({ _id: new ObjectId(id) });
      if (!existing) {
        return res.status(404).send({ message: "Event not found" });
      }
      if (existing.creatorEmail !== req.decoded.email) {
        return res.status(403).send({ message: "Forbidden access" });
      }

      const update = req.body;
      const allowed = [
        "title",
        "description",
        "eventType",
        "thumbnail",
        "location",
        "eventDate",
      ];
      const doc = {};
      for (const key of allowed) {
        if (update[key] !== undefined) {
          if (String(update[key]).trim() === "") {
            return res.status(400).send({ message: `${key} cannot be empty` });
          }
          doc[key] = typeof update[key] === "string" ? update[key].trim() : update[key];
        }
      }

      if (doc.eventDate && !isFutureOrToday(doc.eventDate)) {
        return res
          .status(400)
          .send({ message: "Event date must be today or a future date" });
      }

      const result = await eventsCollection.updateOne(
        { _id: new ObjectId(id) },
        { $set: doc }
      );
      res.send(result);
    });

    // Delete event (protected, owner only)
    app.delete("/events/:id", verifyJWT, async (req, res) => {
      const { id } = req.params;
      if (!ObjectId.isValid(id)) {
        return res.status(400).send({ message: "Invalid event id" });
      }
      const existing = await eventsCollection.findOne({ _id: new ObjectId(id) });
      if (!existing) {
        return res.status(404).send({ message: "Event not found" });
      }
      if (existing.creatorEmail !== req.decoded.email) {
        return res.status(403).send({ message: "Forbidden access" });
      }
      const result = await eventsCollection.deleteOne({ _id: new ObjectId(id) });
      // Also clean up joined records for this event
      await joinedCollection.deleteMany({ eventId: id });
      res.send(result);
    });

    // Join event (protected)
    app.post("/events/:id/join", verifyJWT, async (req, res) => {
      const { id } = req.params;
      if (!ObjectId.isValid(id)) {
        return res.status(400).send({ message: "Invalid event id" });
      }
      const event = await eventsCollection.findOne({ _id: new ObjectId(id) });
      if (!event) {
        return res.status(404).send({ message: "Event not found" });
      }

      const { userEmail, userName, userPhoto } = req.body;
      if (!userEmail) {
        return res.status(400).send({ message: "User email is required" });
      }
      if (req.decoded.email !== userEmail.toLowerCase()) {
        return res.status(403).send({ message: "Forbidden access" });
      }

      const alreadyJoined = await joinedCollection.findOne({
        eventId: id,
        userEmail: userEmail.toLowerCase(),
      });
      if (alreadyJoined) {
        return res.status(409).send({ message: "You have already joined this event" });
      }

      const doc = {
        eventId: id,
        userEmail: userEmail.toLowerCase(),
        userName: userName || "",
        userPhoto: userPhoto || "",
        eventTitle: event.title,
        eventType: event.eventType,
        eventLocation: event.location,
        eventDate: event.eventDate,
        eventThumbnail: event.thumbnail,
        joinedAt: new Date().toISOString(),
      };

      const result = await joinedCollection.insertOne(doc);
      res.status(201).send({ insertedId: result.insertedId, message: "Joined successfully" });
    });

    // Check if user joined an event (protected)
    app.get("/events/:id/joined", verifyJWT, async (req, res) => {
      const { id } = req.params;
      const email = req.query.email;
      if (!email) return res.status(400).send({ message: "Email is required" });
      if (req.decoded.email !== email.toLowerCase()) {
        return res.status(403).send({ message: "Forbidden access" });
      }
      const found = await joinedCollection.findOne({
        eventId: id,
        userEmail: email.toLowerCase(),
      });
      res.send({ joined: !!found });
    });

    // Joined events for a user (protected), sorted by event date
    app.get("/joined", verifyJWT, async (req, res) => {
      const email = req.query.email;
      if (!email) {
        return res.status(400).send({ message: "Email query is required" });
      }
      if (req.decoded.email !== email.toLowerCase()) {
        return res.status(403).send({ message: "Forbidden access" });
      }
      const result = await joinedCollection
        .find({ userEmail: email.toLowerCase() })
        .sort({ eventDate: 1 })
        .toArray();
      res.send(result);
    });

    console.log("Connected to MongoDB and routes are ready.");
  } finally {
    // do not close client
  }
}

run().catch(console.dir);

// 404 handler
app.use((req, res) => {
  res.status(404).send({ message: "Route not found" });
});

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`HelpingHands server listening on port ${port}`);
  });
}

module.exports = app;
