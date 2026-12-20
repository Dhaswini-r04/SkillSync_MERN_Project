import { ArrowRight, Users, FolderKanban, Rocket, Search, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import React from "react";

export default function Home() {
  return <main>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={15}/> YOUR CAMPUS. YOUR COMMUNITY.</div>
        <h1>Great things happen when <span>students build together.</span></h1>
        <p className="hero-text">Find teammates, discover student-led projects and turn the skills you're learning into something real.</p>
        <div className="hero-actions"><Link className="button" to="/register">Join the community <ArrowRight size={17}/></Link><Link className="button button-light" to="/projects">Explore projects</Link></div>
        <div className="hero-proof"><div className="avatar-stack"><i> S </i><i> A </i><i> K </i><i> + </i></div><span>A place to learn, share and create.</span></div>
      </div>
      <div className="hero-visual">
        <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
        <div className="visual-card main-visual-card"><div className="visual-card-top"><span className="dot-live"></span> PROJECT SPOTLIGHT</div><div className="visual-symbol"><FolderKanban size={34}/></div><h3>Campus sustainability app</h3><p>Building a smarter, greener campus — together.</p><div className="tag-row"><span>React</span><span>Node.js</span><span>Open team</span></div><div className="visual-members"><i>R</i><i>M</i><i>A</i><small>+ 2 teammates</small></div></div>
        <div className="float-note note-top"><Users size={17}/><span><b>Find your people</b><small>Skills make a team</small></span></div>
        <div className="float-note note-bottom"><Rocket size={18}/><span><b>Make it real</b><small>Build your next project</small></span></div>
      </div>
    </section>
    <section className="feature-section">
      <div className="section-heading"><span className="eyebrow">MADE FOR STUDENT BUILDERS</span><h2>Your next opportunity starts here.</h2><p>Everything you need to move from learning on your own to creating with others.</p></div>
      <div className="feature-grid">
        <article className="feature-card"><div className="feature-icon purple"><Search/></div><h3>Discover projects</h3><p>Explore ideas from other students and find a project that matches your interests.</p></article>
        <article className="feature-card"><div className="feature-icon green"><Users/></div><h3>Find teammates</h3><p>Meet people with complementary skills and build something as a team.</p></article>
        <article className="feature-card"><div className="feature-icon orange"><Rocket/></div><h3>Grow your portfolio</h3><p>Turn your learning into practical experience you can share with confidence.</p></article>
      </div>
    </section>
    <section className="cta-panel"><div><span className="eyebrow">START SMALL. BUILD BIG.</span><h2>Your next project could start with one conversation.</h2></div><Link className="button button-white" to="/register">Create your free account <ArrowRight size={17}/></Link></section>
  </main>;
}
