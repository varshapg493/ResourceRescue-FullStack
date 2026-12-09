import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  resource: { type: mongoose.Schema.Types.ObjectId, ref: "Resource", required: true },
  requester: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  message: { type: String, trim: true, maxlength: 1000, default: "" },
  status: { type: String, enum: ["Pending", "Approved", "Declined", "Completed"], default: "Pending" }
}, { timestamps: true });

requestSchema.index({ resource: 1, requester: 1 }, { unique: true });
export default mongoose.model("Request", requestSchema);
