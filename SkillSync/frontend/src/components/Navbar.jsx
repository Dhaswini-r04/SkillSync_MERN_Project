import { Link, NavLink, useNavigate } from "react-router-dom";
import { GraduationCap, LogOut, PlusCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import React from "react";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  return (
    <header className="topbar">
      <Link to="/" className="brand"><span className="brand-icon"><GraduationCap size={21}/></span> Skill<span>Sync</span></Link>
      <nav>
        <NavLink to="/projects">Explore projects</NavLink>
        {user && <NavLink to="/dashboard">Dashboard</NavLink>}
      </nav>
      <div className="nav-actions">
        {user ? <>
          <span className="nav-user">Hi, {user.name.split(" ")[0]}</span>
          <button className="button button-ghost button-small" onClick={() => { signOut(); navigate("/"); }}><LogOut size={16}/> Sign out</button>
        </> : <>
          <Link className="nav-login" to="/login">Log in</Link>
          <Link className="button button-small" to="/register">Get started</Link>
        </>}
      </div>
    </header>
  );
}
