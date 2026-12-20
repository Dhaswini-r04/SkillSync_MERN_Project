import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { const { data } = await api.post("/auth/login", form); signIn(data); navigate("/dashboard"); }
    catch (err) { setError(err.response?.data?.message || "Could not connect to the server. Is the backend running?"); }
    finally { setBusy(false); }
  }
  return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}><span className="eyebrow">WELCOME BACK</span><h1>Log in to SkillSync</h1><p className="muted">Pick up where your next big idea begins.</p>
    {error && <div className="alert">{error}</div>}
    <label>Email address<input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} placeholder="you@example.com"/></label>
    <label>Password<input name="password" type="password" autoComplete="current-password" required value={form.password} onChange={update} placeholder="Your password"/></label>
    <button className="button full-button" disabled={busy}>{busy ? "Signing in..." : "Log in"}</button>
    <p className="auth-switch">New to SkillSync? <Link to="/register">Create an account</Link></p>
  </form></main>;
}
