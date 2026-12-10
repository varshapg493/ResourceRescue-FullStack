import React from "react";
import { useNavigate } from "react-router-dom";

const RESOURCE_IMAGES = {
  vegetables: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=700",
  fruits: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700",
  clothing: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=700",
  jeans: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700",
  books: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700",
  furniture: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700",
  electronics: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700",
  fallback: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700"
};

function getResourceImage(resource) {
  // Keep a user-provided image when one exists.
  if (resource.image && resource.image.trim()) return resource.image;

  const text = [
    resource.title,
    resource.category,
    resource.description
  ].filter(Boolean).join(" ").toLowerCase();

  // Specific item names take priority over the broad category.
  if (/\b(book|books|textbook|novel|notebook)\b/.test(text)) {
    return RESOURCE_IMAGES.books;
  }

  if (/\b(jean|jeans|denim)\b/.test(text)) {
    return RESOURCE_IMAGES.jeans;
  }

  if (/\b(fruit|fruits|apple|banana|mango|orange)\b/.test(text)) {
    return RESOURCE_IMAGES.fruits;
  }

  if (/\b(vegetable|vegetables|veggie|veggies|tomato|potato|onion|carrot|spinach)\b/.test(text)) {
    return RESOURCE_IMAGES.vegetables;
  }

  // Fall back to the four categories already offered by the Add Resource form.
  switch (resource.category) {
    case "Food & Agriculture":
      return RESOURCE_IMAGES.vegetables;
    case "Clothing":
      return RESOURCE_IMAGES.clothing;
    case "Furniture":
      return RESOURCE_IMAGES.furniture;
    case "Electronics":
      return RESOURCE_IMAGES.electronics;
    default:
      return RESOURCE_IMAGES.fallback;
  }
}

export default function ResourceCard({ resource }) {
  const navigate = useNavigate();
  const status = resource.status || "Available";

  return (
    <div className="resource-card">
      <img
        src={getResourceImage(resource)}
        alt={resource.title || "Shared resource"}
        className="card-image"
        loading="lazy"
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = RESOURCE_IMAGES.fallback;
        }}
      />
      <div className="card-content">
        <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>
        <h3>{resource.title}</h3>
        <p className="category">{resource.category}</p>
        <p className="details"><strong>Quantity:</strong> {resource.quantity}</p>
        <p className="details"><strong>Location:</strong> {resource.location}</p>
        <button
          onClick={() => navigate(`/resource/${resource.id || resource._id}`)}
          className="btn-primary"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
