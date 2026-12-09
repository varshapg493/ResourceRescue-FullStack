import React, { useEffect, useState } from "react";
import PageTitle from "../components/PageTitle";
import { api, getToken } from "../lib/api";
import { useNavigate } from "react-router-dom";

export default function Requests() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");

  async function load() {
    try { const data = await api("/requests"); setRequests(data.requests); }
    catch (err) { setError(err.message); }
  }
  useEffect(() => { if (!getToken()) navigate("/login"); else load(); }, []);

  async function updateStatus(id, status) {
    try { await api(`/requests/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }); await load(); }
    catch (err) { setError(err.message); }
  }

  return <div className="page-container">
    <PageTitle title="Resource Requests" subtitle="Requests you made and requests for your listings" />
    {error && <p role="alert">{error}</p>}
    <table className="data-table">
      <thead><tr><th>Resource</th><th>Requested By</th><th>Date</th><th>Notes</th><th>Status</th><th>Action</th></tr></thead>
      <tbody>
        {requests.map(req => <tr key={req._id}>
          <td>{req.resource?.title || "Removed resource"}</td>
          <td>{req.requester?.name || "User"}</td>
          <td>{new Date(req.createdAt).toLocaleDateString()}</td>
          <td>{req.message || "—"}</td>
          <td><span className={`status-badge ${req.status.toLowerCase()}`}>{req.status}</span></td>
          <td>
            {req.status === "Pending" && req.resource && <><button className="btn-sm" onClick={() => updateStatus(req._id, "Approved")}>Approve</button>{" "}<button className="btn-sm danger" onClick={() => updateStatus(req._id, "Declined")}>Decline</button></>}
            {req.status === "Approved" && req.resource && <button className="btn-sm" onClick={() => updateStatus(req._id, "Completed")}>Mark completed</button>}
          </td>
        </tr>)}
        {requests.length === 0 && <tr><td colSpan="6">No requests yet.</td></tr>}
      </tbody>
    </table>
  </div>;
}
