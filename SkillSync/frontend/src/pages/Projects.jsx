import React, { useEffect, useState } from "react";
import { Search, Plus, Users, Code2, X, FolderKanban } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Projects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", technologies: "", lookingFor: "" });

  async function loadProjects() {
    try { const { data } = await api.get("/projects"); setProjects(data.projects); }
    catch { setError("Could not load projects. Check that the backend and database are running."); }
  }
  useEffect(() => { loadProjects(); }, []);

  async function createProject(e) {
    e.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      await api.post("/projects", {
        title: form.title, description: form.description,
        technologies: form.technologies.split(",").map(x => x.trim()).filter(Boolean),
        lookingFor: form.lookingFor.split(",").map(x => x.trim()).filter(Boolean)
      });
      setForm({ title: "", description: "", technologies: "", lookingFor: "" });
      setShowForm(false); setMessage("Your project has been published."); await loadProjects();
    } catch (err) { setError(err.response?.data?.message || "Could not create project."); }
    finally { setBusy(false); }
  }

  async function joinProject(id) {
    setError(""); setMessage("");
    try { const { data } = await api.post(`/projects/${id}/join`); setMessage(data.message); }
    catch (err) { setError(err.response?.data?.message || "Could not send request."); }
  }

  return <main className="page-container">
    <div className="page-title-row"><div><span className="eyebrow">THE PROJECT HUB</span><h1>Ideas are better together.</h1><p className="muted">Find a project to join or share an idea of your own.</p></div>{user && <button className="button" onClick={() => setShowForm(!showForm)}>{showForm ? <X size={17}/> : <Plus size={17}/>} {showForm ? "Close" : "Create project"}</button>}</div>
    {!user && <div className="notice">Log in to publish a project or request to join a team.</div>}
    {error && <div className="alert">{error}</div>}{message && <div className="success">{message}</div>}
    {showForm && <form className="project-form" onSubmit={createProject}><h2>Share your project idea</h2>
      <label>Project title<input required maxLength="100" value={form.title} onChange={e => setForm({...form,title:e.target.value})} placeholder="e.g. Campus sustainability app"/></label>
      <label>Description<textarea required maxLength="1200" rows="4" value={form.description} onChange={e => setForm({...form,description:e.target.value})} placeholder="What are you building and why?"/></label>
      <label>Technologies <span className="muted inline-hint">(comma-separated)</span><input value={form.technologies} onChange={e => setForm({...form,technologies:e.target.value})} placeholder="React, Node.js, MongoDB"/></label>
      <label>Looking for <span className="muted inline-hint">(comma-separated roles or skills)</span><input value={form.lookingFor} onChange={e => setForm({...form,lookingFor:e.target.value})} placeholder="UI design, frontend developer"/></label>
      <button className="button" disabled={busy}>{busy ? "Publishing..." : "Publish project"}</button>
    </form>}
    <div className="project-grid">{projects.map(project => {
      const isOwner = user && project.owner?._id === user.id;
      const isMember = user && project.members?.some(member => member._id === user.id);
      return <article className="project-card" key={project._id}>
        <div className="project-card-head"><span className="project-mark"><Code2 size={20}/></span><span className="project-date">{new Date(project.createdAt).toLocaleDateString()}</span></div>
        <h2>{project.title}</h2><p>{project.description}</p>
        <div className="tag-row">{project.technologies?.map(tag => <span key={tag}>{tag}</span>)}</div>
        {project.lookingFor?.length > 0 && <div className="looking-for"><b>Looking for:</b> {project.lookingFor.join(" · ")}</div>}
        <div className="project-footer"><span><Users size={15}/> {project.members?.length || 1} member(s)</span><span>By {project.owner?.name || "Student"}</span></div>
        {user && !isOwner && !isMember && <button className="button button-outline full-button" onClick={() => joinProject(project._id)}>Request to join</button>}
        {isOwner && <div className="member-label">Your project</div>}
        {isMember && !isOwner && <div className="member-label">You're a member</div>}
      </article>;
    })}</div>
    {!projects.length && !error && <div className="empty-state"><FolderKanban size={36}/><h2>No projects yet</h2><p>Be the first to share an idea with the community.</p></div>}
  </main>;
}
