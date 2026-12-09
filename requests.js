import { Router } from "express";
import Request from "../models/Request.js";
import Resource from "../models/Resource.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth);

router.post("/", async (req, res) => {
  const { resourceId, message = "" } = req.body;
  const resource = await Resource.findById(resourceId);
  if (!resource) return res.status(404).json({ message: "Resource not found." });
  if (String(resource.owner) === String(req.user._id)) return res.status(400).json({ message: "You cannot request your own listing." });
  if (resource.status !== "Available") return res.status(400).json({ message: "This resource is no longer available." });
  try {
    const request = await Request.create({ resource: resource._id, requester: req.user._id, message });
    res.status(201).json({ request });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: "You have already requested this resource." });
    throw error;
  }
});

router.get("/", async (req, res) => {
  const owned = await Resource.find({ owner: req.user._id }).distinct("_id");
  const requests = await Request.find({
    $or: [{ requester: req.user._id }, { resource: { $in: owned } }]
  }).populate("resource").populate("requester", "name email").sort({ createdAt: -1 });
  res.json({ requests });
});

router.patch("/:id/status", async (req, res) => {
  const { status } = req.body;
  if (!["Approved", "Declined", "Completed"].includes(status)) return res.status(400).json({ message: "Invalid request status." });
  const request = await Request.findById(req.params.id).populate("resource");
  if (!request) return res.status(404).json({ message: "Request not found." });
  if (String(request.resource.owner) !== String(req.user._id)) return res.status(403).json({ message: "Only the resource owner can update this request." });
  request.status = status;
  await request.save();
  if (status === "Approved") {
    request.resource.status = "Claimed";
    await request.resource.save();
  }
  res.json({ request });
});

export default router;
