import { Router } from "express";
import Resource from "../models/Resource.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.category && req.query.category !== "All") filter.category = req.query.category;
  if (req.query.q) filter.$or = [
    { title: { $regex: String(req.query.q), $options: "i" } },
    { description: { $regex: String(req.query.q), $options: "i" } },
    { location: { $regex: String(req.query.q), $options: "i" } }
  ];
  const resources = await Resource.find(filter).populate("owner", "name").sort({ createdAt: -1 });
  res.json({ resources });
});

router.get("/:id", async (req, res) => {
  const resource = await Resource.findById(req.params.id).populate("owner", "name");
  if (!resource) return res.status(404).json({ message: "Resource not found." });
  res.json({ resource });
});

router.post("/", requireAuth, async (req, res) => {
  const { title, category, quantity, location, description, image } = req.body;
  if (!title?.trim() || !category || !quantity?.trim() || !location?.trim()) {
    return res.status(400).json({ message: "Title, category, quantity and location are required." });
  }
  const resource = await Resource.create({
    title: title.trim(), category, quantity: quantity.trim(), location: location.trim(),
    description: description || "", image: image || "", owner: req.user._id
  });
  res.status(201).json({ resource });
});

export default router;
