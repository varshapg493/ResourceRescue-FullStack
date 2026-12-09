import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import { api, getToken } from "../lib/api";

export default function AddResource() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: "", category: "Food & Agriculture", quantity: "", location: "", description: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const update = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault(); setError("");
    if (!getToken()) { navigate("/login"); return; }
    setBusy(true);
    try {
      await api("/resources", { method: "POST", body: JSON.stringify(formData) });
      navigate("/search");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <div className="page-container">
    <PageTitle title="List a New Resource" subtitle="Share surplus items with those in need" />
    <form className="form-card" onSubmit={handleSubmit}>
      <label>Resource Title</label><input name="title" value={formData.title} onChange={update} required />
      <label>Category</label><select name="category" value={formData.category} onChange={update}>
        <option>Food & Agriculture</option><option>Furniture</option><option>Electronics</option><option>Clothing</option>
      </select>
      <label>Quantity / Amount</label><input name="quantity" value={formData.quantity} onChange={update} required />
      <label>Pickup Location</label><input name="location" value={formData.location} onChange={update} required />
      <label>Description</label><textarea name="description" rows="4" value={formData.description} onChange={update} />
      {error && <p role="alert">{error}</p>}
      <button type="submit" className="btn-primary" disabled={busy}>{busy ? "Saving..." : "Post Listing"}</button>
    </form>
  </div>;
}
