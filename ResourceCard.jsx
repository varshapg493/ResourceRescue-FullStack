import React from "react";
import { useNavigate } from "react-router-dom";

export default function ResourceCard({ resource }) {
  const navigate = useNavigate();
  const status = resource.status || "Available";
  return <div className="resource-card">
    <img src={resource.image || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500"} alt={resource.title} className="card-image" />
    <div className="card-content">
      <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>
      <h3>{resource.title}</h3>
      <p className="category">{resource.category}</p>
      <p className="details"><strong>Quantity:</strong> {resource.quantity}</p>
      <p className="details"><strong>Location:</strong> {resource.location}</p>
      <button onClick={() => navigate(`/resource/${resource.id || resource._id}`)} className="btn-primary">View Details</button>
    </div>
  </div>;
}
