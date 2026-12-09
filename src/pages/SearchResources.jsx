import React, { useEffect, useState } from "react";
import ResourceCard from "../components/ResourceCard";
import PageTitle from "../components/PageTitle";
import { api } from "../lib/api";

export default function SearchResources() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [resources, setResources] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set("q", searchTerm);
    if (category !== "All") params.set("category", category);
    api(`/resources?${params.toString()}`).then(data => setResources(data.resources)).catch(err => setError(err.message));
  }, [searchTerm, category]);

  return <div className="page-container">
    <PageTitle title="Find Surplus Resources" subtitle="Discover items available near you" />
    <div className="filter-bar">
      <input type="text" placeholder="Search by keywords..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="All">All Categories</option><option>Food & Agriculture</option><option>Furniture</option><option>Electronics</option><option>Clothing</option>
      </select>
    </div>
    {error && <p role="alert">{error}</p>}
    <div className="resource-grid">
      {resources.map(res => <ResourceCard key={res._id} resource={{ ...res, id: res._id, donor: res.owner?.name || "Community member" }} />)}
      {!error && resources.length === 0 && <p>No resources found yet. Be the first to add one!</p>}
    </div>
  </div>;
}
