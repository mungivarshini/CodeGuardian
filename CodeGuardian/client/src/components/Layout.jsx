import { NavLink, useNavigate } from "react-router-dom";
import { ShieldCheck, LayoutDashboard, History, LogOut, Code2 } from "lucide-react";

export default function Layout({ children, user, onLogout }) {
  const navigate = useNavigate();
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><ShieldCheck size={21}/></span><span>Code<span className="brand-accent">Guardian</span><small>CODE QUALITY STUDIO</small></span></div>
      <div className="nav-label">WORKSPACE</div>
      <NavLink to="/" end className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}><LayoutDashboard size={18}/> Overview</NavLink>
      <NavLink to="/history" className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}><History size={18}/> Review history</NavLink>
      <div className="sidebar-bottom">
        <div className="user-chip"><div className="avatar">{user?.name?.[0]?.toUpperCase() || "U"}</div><div className="user-meta"><strong>{user?.name}</strong><span>{user?.email}</span></div></div>
        <button className="nav-link logout" onClick={() => { onLogout(); navigate("/login"); }}><LogOut size={17}/> Sign out</button>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb"><Code2 size={16}/> Developer workspace <span>/</span> <b>Code review</b></div><div className="online"><i/> Analyzer ready</div></header>
      <div className="page-content">{children}</div>
      <footer className="footer">CodeGuardian <span>•</span> Static analysis workspace <span className="footer-right">Built with MERN stack</span></footer>
    </main>
  </div>;
}
