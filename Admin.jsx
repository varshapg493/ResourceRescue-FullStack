import React, { useEffect, useState } from "react";
import PageTitle from "../components/PageTitle";
import { api } from "../lib/api";

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("Log in with an admin account to view platform totals.");
  useEffect(() => { api("/admin/summary").then(data => { setStats(data); setError(""); }).catch(err => setError(err.message)); }, []);
  return <div className="page-container">
    <PageTitle title="Admin Control Panel" subtitle="Platform overview" />
    {error && <p role="alert">{error}</p>}
    <div className="stats-row">
      <div className="stat-card"><h4>Total Users</h4><p>{stats?.users ?? "—"}</p></div>
      <div className="stat-card"><h4>Resources</h4><p>{stats?.resources ?? "—"}</p></div>
      <div className="stat-card"><h4>Requests</h4><p>{stats?.requests ?? "—"}</p></div>
    </div>
  </div>;
}
