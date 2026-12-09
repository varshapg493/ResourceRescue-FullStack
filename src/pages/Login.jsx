import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageTitle from "../components/PageTitle";
import { api, saveSession } from "../lib/api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      const data = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
      saveSession(data); navigate("/dashboard");
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <div className="page-container">
    <PageTitle title="Welcome Back" subtitle="Log in to access your account" />
    <form className="form-card small-form" onSubmit={handleSubmit}>
      <label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="user@gmail.com" required />
      <label>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
      {error && <p role="alert">{error}</p>}
      <button type="submit" className="btn-primary" disabled={busy}>{busy ? "Logging in..." : "Login"}</button>
      <p>Don't have an account? <Link to="/register">Register</Link></p>
    </form>
  </div>;
}
