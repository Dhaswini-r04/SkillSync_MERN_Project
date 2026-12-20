import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { const { data } = await api.post("/auth/register", form); signIn(data); navigate("/dashboard"); }
    catch (err) { setError(err.response?.data?.message || "Could not connect to the server. Is the backend running?"); }
    finally { setBusy(false); }
  }
  return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}><span className="eyebrow">JOIN THE COMMUNITY</span><h1>Create your account</h1><p className="muted">Meet collaborators and start building.</p>
    {error && <div className="alert">{error}</div>}
    <label>Full name<input name="name" required maxLength="60" value={form.name} onChange={update} placeholder="Your name"/></label>
    <label>Email address<input name="email" type="email" autoComplete="email" required value={form.email} onChange={update} placeholder="you@example.com"/></label>
    <label>Password<input name="password" type="password" autoComplete="new-password" minLength="8" required value={form.password} onChange={update} placeholder="At least 8 characters"/></label>
    <button className="button full-button" disabled={busy}>{busy ? "Creating account..." : "Create account"}</button>
    <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
  </form></main>;
}
