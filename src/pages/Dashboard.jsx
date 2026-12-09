import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import PageTitle from "../components/PageTitle";
import { api, getToken } from "../lib/api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ listings: 0, receivedRequests: 0, madeRequests: 0 });
  const [error, setError] = useState("");
  useEffect(() => {
    if (!getToken()) { navigate("/login"); return; }
    api("/dashboard").then(setStats).catch(err => setError(err.message));
  }, []);
  return <div className="dashboard-layout">
    <Sidebar />
    <main className="dashboard-content">
      <PageTitle title="User Dashboard" subtitle="Overview of your activities and listings" />
      {error && <p role="alert">{error}</p>}
      <div className="stats-row">
        <div className="stat-card"><h4>Active Listings</h4><p>{stats.listings}</p></div>
        <div className="stat-card"><h4>Requests Received</h4><p>{stats.receivedRequests}</p></div>
        <div className="stat-card"><h4>Requests Made</h4><p>{stats.madeRequests}</p></div>
      </div>
    </main>
  </div>;
}
