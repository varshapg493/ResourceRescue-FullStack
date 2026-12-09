import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clearSession, getSavedUser } from "../lib/api";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getSavedUser());
  useEffect(() => {
    const syncUser = () => setUser(getSavedUser());
    window.addEventListener("rr-session-change", syncUser);
    return () => window.removeEventListener("rr-session-change", syncUser);
  }, []);
  function logout() { clearSession(); navigate("/"); }
  return <nav className="navbar">
    <div className="nav-brand" onClick={() => navigate("/")}>🌱 ResourceRescue</div>
    <div className="nav-links">
      <Link to="/">Home</Link><Link to="/search">Search Resources</Link><Link to="/add-resource">Add Resource</Link>
      <Link to="/requests">Requests</Link><Link to="/dashboard">Dashboard</Link><Link to="/impact">Impact</Link>
      <Link to="/admin">Admin</Link>
      {user ? <><span>{user.name}</span><button className="btn-secondary" onClick={logout}>Logout</button></> :
        <><Link to="/login" className="btn-secondary">Login</Link><Link to="/register" className="btn-primary">Register</Link></>}
    </div>
  </nav>;
}
