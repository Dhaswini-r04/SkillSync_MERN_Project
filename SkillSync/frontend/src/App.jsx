import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import { useAuth } from "./context/AuthContext";


function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading SkillSync...</div>;
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return <><Navbar/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/projects" element={<Projects/>}/>
    <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes><footer className="footer"><span className="brand">Skill<span>Sync</span></span><span>Learn together. Build together. Grow together.</span><span>© {new Date().getFullYear()} SkillSync</span></footer></>;
}
