import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  category: { type: String, required: true, enum: ["Food & Agriculture", "Furniture", "Electronics", "Clothing"] },
  quantity: { type: String, required: true, trim: true, maxlength: 80 },
  location: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, trim: true, maxlength: 1500, default: "" },
  image: { type: String, default: "" },
  status: { type: String, enum: ["Available", "Claimed"], default: "Available" },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export default mongoose.model("Resource", resourceSchema);
