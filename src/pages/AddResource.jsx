import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import { api, getToken } from "../lib/api";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export default function AddResource() {
  const navigate = useNavigate();
  const galleryInput = useRef(null);
  const cameraInput = useRef(null);
  const [formData, setFormData] = useState({ title: "", category: "Food & Agriculture", quantity: "", location: "", description: "", image: "" });
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [busy, setBusy] = useState(false);

  const update = e => setFormData(current => ({ ...current, [e.target.name]: e.target.value }));

  async function handleImage(file) {
    setError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setError("Please choose an image smaller than 8 MB.");
      return;
    }
    if (!CLOUD_NAME || !UPLOAD_PRESET) {
      setError("Image upload is not configured yet. Please try again later.");
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);
    setUploading(true);
    setFormData(current => ({ ...current, image: "" }));

    try {
      const body = new FormData();
      body.append("file", file);
      body.append("upload_preset", UPLOAD_PRESET);
      const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: "POST",
        body
      });
      const result = await response.json();
      if (!response.ok || !result.secure_url) {
        throw new Error(result.error?.message || "Could not upload the image. Please try another image.");
      }
      setFormData(current => ({ ...current, image: result.secure_url }));
      setPreview(result.secure_url);
    } catch (err) {
      setPreview("");
      setError(err.message || "Image upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  function removeImage() {
    setPreview("");
    setFormData(current => ({ ...current, image: "" }));
    if (galleryInput.current) galleryInput.current.value = "";
    if (cameraInput.current) cameraInput.current.value = "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!getToken()) { navigate("/login"); return; }
    if (uploading) {
      setError("Please wait until the image finishes uploading.");
      return;
    }
    setBusy(true);
    try {
      await api("/resources", { method: "POST", body: JSON.stringify(formData) });
      navigate("/search");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return <div className="page-container">
    <PageTitle title="List a New Resource" subtitle="Share surplus items with those in need" />
    <form className="form-card" onSubmit={handleSubmit}>
      <label>Resource Title</label>
      <input name="title" value={formData.title} onChange={update} required />

      <label>Category</label>
      <select name="category" value={formData.category} onChange={update}>
        <option>Food & Agriculture</option><option>Furniture</option><option>Electronics</option><option>Clothing</option>
      </select>

      <label>Quantity / Amount</label>
      <input name="quantity" value={formData.quantity} onChange={update} required />

      <label>Pickup Location</label>
      <input name="location" value={formData.location} onChange={update} required />

      <label>Description</label>
      <textarea name="description" rows="4" value={formData.description} onChange={update} />

      <label>Resource Photo (optional)</label>
      <div className="photo-upload-actions">
        <button type="button" className="btn-secondary" onClick={() => galleryInput.current?.click()} disabled={uploading}>
          Choose from Gallery
        </button>
        <button type="button" className="btn-secondary" onClick={() => cameraInput.current?.click()} disabled={uploading}>
          Take Photo
        </button>
      </div>
      <input ref={galleryInput} className="photo-file-input" type="file" accept="image/*" onChange={e => handleImage(e.target.files?.[0])} />
      <input ref={cameraInput} className="photo-file-input" type="file" accept="image/*" capture="environment" onChange={e => handleImage(e.target.files?.[0])} />
      {uploading && <p className="photo-upload-status">Uploading photo...</p>}
      {preview && <div className="photo-preview">
        <img src={preview} alt="Selected resource preview" />
        <button type="button" className="btn-secondary" onClick={removeImage} disabled={uploading}>Remove Photo</button>
      </div>}

      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="btn-primary" disabled={busy || uploading}>
        {uploading ? "Uploading Photo..." : busy ? "Saving..." : "Post Listing"}
      </button>
    </form>
  </div>;
}
