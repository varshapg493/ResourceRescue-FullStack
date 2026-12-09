import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import { api, saveSession } from "../lib/api";

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const data = await api("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });
      saveSession(data); navigate("/dashboard");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <div className="page-container">
    <PageTitle title="Join ResourceRescue" subtitle="Create an account to donate or claim items" />
    <form className="form-card small-form" onSubmit={handleSubmit}>
      <label>Full Name</label><input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" required />
      <label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="user@gmail.com" required />
      <label>Password (minimum 8 characters)</label><input type="password" minLength="8" value={password} onChange={e => setPassword(e.target.value)} required />
      {error && <p role="alert">{error}</p>}
      <button type="submit" className="btn-primary" disabled={busy}>{busy ? "Creating account..." : "Register"}</button>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </form>
  </div>;
}
