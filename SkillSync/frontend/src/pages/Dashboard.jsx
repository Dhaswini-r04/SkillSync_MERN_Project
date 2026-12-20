import { Link } from "react-router-dom";
import { ArrowUpRight, FolderKanban, Users, Compass } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import React from "react";

export default function Dashboard() {
  const { user } = useAuth();
  return <main className="page-container">
    <div className="page-title-row"><div><span className="eyebrow">YOUR WORKSPACE</span><h1>Welcome, {user?.name?.split(" ")[0]}.</h1><p className="muted">A little progress today can become a great project tomorrow.</p></div><Link className="button" to="/projects">Explore projects <ArrowUpRight size={17}/></Link></div>
    <div className="dashboard-grid">
      <article className="stat-card"><span className="stat-icon purple"><FolderKanban/></span><div><strong>Project hub</strong><p>Discover ideas and create your own project.</p></div><Link to="/projects">Explore <ArrowUpRight size={16}/></Link></article>
      <article className="stat-card"><span className="stat-icon green"><Users/></span><div><strong>Build your network</strong><p>Find students who are excited to collaborate.</p></div><Link to="/projects">Find teammates <ArrowUpRight size={16}/></Link></article>
      <article className="stat-card"><span className="stat-icon orange"><Compass/></span><div><strong>Keep exploring</strong><p>Browse projects across different technologies.</p></div><Link to="/projects">Browse now <ArrowUpRight size={16}/></Link></article>
    </div>
    <section className="welcome-panel"><div><span className="eyebrow">YOUR SKILLS, YOUR NEXT STEP</span><h2>Every great portfolio starts with a project.</h2><p>Create a project listing, describe the skills you need, and invite other students to build alongside you.</p><Link className="button" to="/projects">Go to project hub</Link></div><div className="welcome-art"><FolderKanban size={76}/></div></section>
  </main>;
}
