import React, { useEffect, useState } from "react";
import PageTitle from "../components/PageTitle";
import { api } from "../lib/api";

export default function ImpactDashboard() {
  const [stats, setStats] = useState({ resources: 0, users: 0, completed: 0 });
  useEffect(() => { api("/impact").then(setStats).catch(() => {}); }, []);
  return <div className="page-container">
    <PageTitle title="Environmental Impact" subtitle="Community activity recorded on ResourceRescue" />
    <div className="stats-row">
      <div className="stat-card highlight"><h3>{stats.resources}</h3><p>Resources Listed</p></div>
      <div className="stat-card highlight"><h3>{stats.completed}</h3><p>Completed Requests</p></div>
      <div className="stat-card highlight"><h3>{stats.users}</h3><p>Registered Users</p></div>
    </div>
  </div>;
}
