import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import { api, getToken } from "../lib/api";

export default function Transactions() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!getToken()) { navigate("/login"); return; }
    api("/transactions").then(data => setTransactions(data.transactions)).catch(err => setError(err.message));
  }, []);
  return <div className="page-container">
    <PageTitle title="Transaction History" subtitle="Track approved and completed resource requests" />
    {error && <p role="alert">{error}</p>}
    <table className="data-table">
      <thead><tr><th>TX ID</th><th>Resource</th><th>Donor</th><th>Recipient</th><th>Date</th><th>Status</th></tr></thead>
      <tbody>
        {transactions.map(tx => <tr key={tx._id}>
          <td>{String(tx._id).slice(-8).toUpperCase()}</td>
          <td>{tx.resource?.title || "Resource"}</td>
          <td>{tx.resource?.owner?.name || "Donor"}</td>
          <td>{tx.requester?.name || "Recipient"}</td>
          <td>{new Date(tx.updatedAt).toLocaleDateString()}</td>
          <td><span className="status-badge completed">{tx.status}</span></td>
        </tr>)}
        {transactions.length === 0 && <tr><td colSpan="6">No approved transactions yet.</td></tr>}
      </tbody>
    </table>
  </div>;
}
