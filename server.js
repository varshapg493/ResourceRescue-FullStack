import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.js";
import resourceRoutes from "./routes/resources.js";
import requestRoutes from "./routes/requests.js";
import { requireAuth } from "./middleware/auth.js";
import Resource from "./models/Resource.js";
import Request from "./models/Request.js";
import User from "./models/User.js";

const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
  console.error("Missing MONGODB_URI or JWT_SECRET in .env");
  process.exit(1);
}

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "1mb" }));
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 }));
app.use("/api/auth", authRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/requests", requestRoutes);

app.get("/api/health", (_req, res) => res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" }));

app.get("/api/dashboard", requireAuth, async (req, res) => {
  const [listings, receivedRequests, madeRequests] = await Promise.all([
    Resource.countDocuments({ owner: req.user._id }),
    Request.countDocuments({ resource: { $in: await Resource.find({ owner: req.user._id }).distinct("_id") } }),
    Request.countDocuments({ requester: req.user._id })
  ]);
  res.json({ listings, receivedRequests, madeRequests });
});

app.get("/api/transactions", requireAuth, async (req, res) => {
  const owned = await Resource.find({ owner: req.user._id }).distinct("_id");
  const requests = await Request.find({
    status: { $in: ["Approved", "Completed"] },
    $or: [{ requester: req.user._id }, { resource: { $in: owned } }]
  }).populate("resource").populate("requester", "name").sort({ updatedAt: -1 });
  res.json({ transactions: requests });
});

app.get("/api/impact", async (_req, res) => {
  const [resources, users, completed] = await Promise.all([
    Resource.countDocuments(), User.countDocuments(), Request.countDocuments({ status: "Completed" })
  ]);
  res.json({ resources, users, completed });
});

app.get("/api/admin/summary", requireAuth, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Admin access required." });
  const [users, resources, requests] = await Promise.all([
    User.countDocuments(), Resource.countDocuments(), Request.countDocuments()
  ]);
  res.json({ users, resources, requests });
});

app.use("/api", (_req, res) => res.status(404).json({ message: "API route not found." }));

app.use(express.static(path.join(projectRoot, "dist")));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api/")) return next();
  res.sendFile(path.join(projectRoot, "dist", "index.html"));
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "Unexpected server error." });
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`ResourceRescue running on port ${PORT}`));
  })
  .catch(error => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
