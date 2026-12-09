import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import { api, getToken } from "../lib/api";

export default function ResourceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api(`/resources/${id}`).then(data => setResource(data.resource)).catch(err => setError(err.message));
  }, [id]);

  async function requestResource() {
    if (!getToken()) return navigate("/login");
    setMessage(""); setError("");
    try {
      await api("/requests", { method: "POST", body: JSON.stringify({ resourceId: id }) });
      setMessage("Your request has been submitted.");
    } catch (err) { setError(err.message); }
  }

  if (error && !resource) return <div className="page-container"><p>{error}</p></div>;
  if (!resource) return <div className="page-container"><p>Loading resource...</p></div>;

  return <div className="page-container">
    <PageTitle title={resource.title} subtitle={`Category: ${resource.category}`} />
    <div className="details-wrapper">
      <img src={resource.image || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500"} alt={resource.title} className="details-image" />
      <div className="details-info">
        <p><strong>Quantity:</strong> {resource.quantity}</p>
        <p><strong>Location:</strong> {resource.location}</p>
        <p><strong>Donated By:</strong> {resource.owner?.name || "Community member"}</p>
        <p><strong>Status:</strong> {resource.status}</p>
        <p className="description">{resource.description}</p>
        {message && <p role="status">{message}</p>}
        {error && <p role="alert">{error}</p>}
        {resource.status === "Available" && <button className="btn-primary" onClick={requestResource}>Request Resource</button>}
        <button className="btn-secondary" onClick={() => navigate(-1)} style={{ marginLeft: "10px" }}>Back</button>
      </div>
    </div>
  </div>;
}
